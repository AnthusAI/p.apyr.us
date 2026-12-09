import type { Metadata } from "next";
import "../../../components/marketing/marketing.css";

export const metadata: Metadata = {
  title: "Story spimes | Papyrus documentation",
  description: "Choose how much of a story’s development and publication history readers can see.",
  alternates: { canonical: "https://p.apyr.us/docs/spimes/" },
};

export default function SpimesGuide() {
  return (
    <main className="papyrus-marketing">
      <article className="pm-section">
        <div className="pm-container">
          <a href="/">Papyrus home</a>
          <h1 className="pm-heading">Story spimes</h1>
          <p className="pm-lede">A story spime is a public record of how a story took shape. Readers can follow retained drafts through publication and see what changed afterward.</p>
          <h2>Choose one history mode for your site</h2>
          <dl>
            <dt>Off</dt>
            <dd>Readers see the story without a history panel or an Updated date derived from that history. Staff can still use the private newsroom history.</dd>
            <dt>Published revisions</dt>
            <dd>Readers see the original publication date, later public revisions, and recorded corrections.</dd>
            <dt>Full story spime</dt>
            <dd>Readers also see retained development versions through the currently published version, including versions saved before Full mode was enabled.</dd>
          </dl>
          <h2>Try a full story spime</h2>
          <p>Open <a href="https://machines-on-machines.anth.us/articles/ai-is-coming-for-journalism/">Vibe Journalism on Machines on Machines</a>. At the end of the article, open <strong>Story history</strong>, then a <strong>Development revision</strong>. The timeline runs newest first. The original publication entry marks where the story first became public. Earlier entries record saved work that led to publication.</p>
          <p>Open a development entry with a comparison to see its before and after. Depending on the revision, a comparison can show changes to the text, public metadata, or pictures. Each entry can show when it happened, who made the change, and which AI product and model they used. An interactive AI edit can also show the operator’s approved public display name. The record can identify when a model version was unavailable or attribution was never recorded.</p>
          <h2>What publication makes visible</h2>
          <p>Full mode uses the retained story record through the currently published version. A draft ahead of that version stays private until it is part of a published version. Private newsroom notes, ratings, and prompts stay out of the reader timeline. A missing draft or picture can leave a gap in the comparisons.</p>
          <p>A recorded correction identifies the affected published version and the correction date. It can include the reason, public evidence, and recorded approval. Editors can keep the correction visible while suppressing earlier comparisons that would expose sensitive material. The history lets readers inspect the changes the newsroom recorded. Checking the evidence for a claim still takes reading and reporting.</p>
          <h2>Set up story history</h2>
          <p>On a Papyrus release that supports this setting, a site administrator chooses <code>off</code>, <code>published</code>, or <code>full</code> for the whole publication. Ordinary publication applies the policy automatically. Regenerate existing public pages and invalidate their cached copies when changing modes.</p>
          <pre><code>{"papyrus --site YOUR-SITE --auth iam system config set-spime-mode full\npapyrus --site YOUR-SITE --auth iam system pages rerender --all --dry-run\npapyrus --site YOUR-SITE --auth iam system pages rerender --all --run"}</code></pre>
          <p>In the detailed layout, the Full timeline starts collapsed and Published revisions starts expanded. Individual entries start collapsed. A story template places the history and can override the timeline’s initial state. This Markus include always starts it collapsed.</p>
          <pre><code>{'::include{kind="spime" mode="detailed" expanded="false"}'}</code></pre>
          <p>The <a href="https://github.com/AnthusAI/Papyrus/blob/main/docs/story-spimes.md">operator guide</a> covers compact timelines, Python hooks, page refreshes, and the commands for recording corrections and suppressing sensitive material.</p>
        </div>
      </article>
    </main>
  );
}
