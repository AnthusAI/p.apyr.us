// Executes features/staging-host.feature against the files that define the staging host.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const HOST = "staging.p.apyr.us";
const SECOND = "p-staging.apyr.us";

const template = read("infra/edge/p-apyr-us-edge.yaml");
const block = (name) => {
  const start = template.indexOf(`\n  ${name}:\n`);
  assert.ok(start >= 0, `${name} is in the edge template`);
  const rest = template.slice(start + 1);
  const end = rest.slice(1).search(/\n  [A-Za-z0-9]+:\n|\n[A-Za-z]+:/);
  return end < 0 ? rest : rest.slice(0, end + 1);
};

assert.match(block("StagingSiteHost"), new RegExp(`Default: ${HOST.replaceAll(".", "\\.")}\\n`));
assert.match(block("StagingHost"), new RegExp(`Default: ${SECOND.replaceAll(".", "\\.")}\\n`));
assert.match(block("HostedZoneId"), /Type: AWS::Route53::HostedZone::Id/);
assert.doesNotMatch(block("HostedZoneId"), /Default:/, "the zone id is never written in Git");

const certificate = block("StagingCertificate");
assert.match(certificate, /Type: AWS::CertificateManager::Certificate/);
assert.match(certificate, /DomainName: !Ref StagingSiteHost/);
assert.match(certificate, /SubjectAlternativeNames: \[!Ref StagingHost\]/);
assert.match(certificate, /ValidationMethod: DNS/);
assert.equal(certificate.match(/HostedZoneId: !Ref HostedZoneId/g)?.length, 2, "both names validate in the zone");

const staging = block("StagingDistribution");
assert.match(staging, /Aliases: \[!Ref StagingSiteHost, !Ref StagingHost\]/, "both hosts, one distribution: no redirect");
assert.match(staging, /AcmCertificateArn: !Ref StagingCertificate/);
assert.match(staging, /DomainName: !Sub 'staging\.\$\{AmplifyAppId\}\.amplifyapp\.com'/);
assert.doesNotMatch(staging, /statusCode: 30[127]/);

for (const [name, type] of [["StagingSiteAliasIPv4", "A"], ["StagingSiteAliasIPv6", "AAAA"]]) {
  const record = block(name);
  assert.match(record, /Type: AWS::Route53::RecordSet/);
  assert.match(record, new RegExp(`\\n      Type: ${type}\\n`));
  assert.match(record, /Name: !Sub '\$\{StagingSiteHost\}\.'/);
  assert.match(record, /DNSName: !GetAtt StagingDistribution\.DomainName/);
}

const site = JSON.parse(read("infra/site.json"));
assert.equal(site.cms.stagingSiteOrigin, `https://${HOST}`);

const config = read("papyrus.config.ts");
for (const url of [`https://${HOST}/`, `https://${HOST}/newsroom`, `https://${SECOND}/`]) {
  assert.ok(config.includes(`"${url}"`), `${url} is a sign-in redirect URL`);
}

const operator = JSON.parse(read("infra/edge/stacks.json"));
assert.equal(operator.stacks.length, 1);
const [edge] = operator.stacks;
assert.equal(edge.name, "papyrus-edge-p-apyr-us");
assert.equal(edge.template, "infra/edge/p-apyr-us-edge.yaml");
assert.equal(edge.callerCredentials, true);
assert.equal(edge.keepPrevious, true);
assert.deepEqual(edge.lookups, { HostedZoneId: { hostedZone: "apyr.us" } });

console.log("staging host ok");
