Feature: Staging is served at https://staging.p.apyr.us
  Ryan chose https://staging.p.apyr.us as the staging host on 2026-12-11. The site has no Amplify domain: its own CloudFront edge
  (stack papyrus-edge-p-apyr-us, infra/edge/p-apyr-us-edge.yaml) serves every host. Checked by tests/test-staging-host.mjs.

  Scenario: The staging host comes from code
    Given the edge template
    Then it owns a DNS-validated certificate for staging.p.apyr.us that also names p-staging.apyr.us
    And the staging distribution answers staging.p.apyr.us and p-staging.apyr.us with that certificate
    And it writes the A and AAAA alias records for staging.p.apyr.us in the apyr.us zone

  Scenario: p-staging.apyr.us keeps serving the same staging site
    Given the staging distribution's aliases
    Then p-staging.apyr.us is a second alias of the same distribution, not a redirect
    And it can be dropped later by removing it from the aliases and the certificate

  Scenario: The staging site knows its own origin
    Given infra/site.json
    Then cms.stagingSiteOrigin is https://staging.p.apyr.us
    And the sign-in redirect URLs in papyrus.config.ts include https://staging.p.apyr.us/ and its /newsroom

  Scenario: Only a person applies the edge change
    Given infra/edge/stacks.json, the local operator config for the edge stack
    Then the stack runs with the operator's credentials (no service role) and the zone id is looked up by name, never written in Git
