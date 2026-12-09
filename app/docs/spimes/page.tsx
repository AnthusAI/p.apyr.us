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
          <p className="pm-lede">Follow a story from its first retained draft through publication and later changes.</p>
          <h2>Choose one history mode for your site</h2>
          <dl>
            <dt>Off</dt>
            <dd>Readers see the story. Staff can still use the private newsroom history.</dd>
            <dt>Published revisions</dt>
            <dd>Readers see the original publication date, later public revisions, and recorded corrections.</dd>
            <dt>Full story spime</dt>
            <dd>Readers also see retained development versions through the currently published version, including versions saved before Full mode was enabled.</dd>
          </dl>
          <h2>What a reader can trace</h2>
          <p>Imagine a reporter saves a draft naming the source of a budget figure. An editor uses an AI tool to clarify the wording, then publishes the story. A later correction changes the figure. With Full mode, a reader can expand the earlier development entries and the correction to see the recorded times, attribution, and available comparisons of the copy and pictures.</p>
          <p>AI attribution includes the tool and model when recorded. Interactive AI work can also show the operator’s approved public display name. Missing versions, pictures, or attribution are identified where the surviving record permits.</p>
          <p>A draft saved after the current public version stays private until its development is part of a published version. Papyrus keeps private newsroom notes, ratings, and prompts out of the timeline. Publishers can still use the correction and sensitive-material suppression workflow.</p>
          <h2>Set up story history</h2>
          <p>On a Papyrus release that supports the mode setting, a site administrator chooses <code>off</code>, <code>published</code>, or <code>full</code> once. Ordinary story publication applies the setting. A story template controls the placement, format, and initial expansion. Full story spimes start collapsed. Detailed published revision histories start expanded. Readers can open or close the history in either mode.</p>
          <pre><code>{"papyrus --site YOUR-SITE --auth iam system config set-spime-mode full"}</code></pre>
          <p>Regenerate public pages and invalidate cached copies to apply a mode change to existing pages. The <a href="https://github.com/AnthusAI/Papyrus/blob/main/docs/story-spimes.md">operator guide</a> covers page regeneration, template examples, and corrections.</p>
        </div>
      </article>
    </main>
  );
}
