import type { Metadata } from "next";
import "../../../components/marketing/marketing.css";

export const metadata: Metadata = {
  title: "Opportunities | Papyrus documentation",
  description: "How Papyrus is developing a newsroom inbox for sourced contributions to public conversations.",
  alternates: { canonical: "https://p.apyr.us/docs/opportunities/" },
};

export default function OpportunitiesGuide() {
  return (
    <main className="papyrus-marketing">
      <article className="pm-section">
        <div className="pm-container">
          <a href="/">Papyrus home</a>
          <p className="pm-kicker">Product guide · In development</p>
          <h1 className="pm-heading">Opportunities</h1>
          <p className="pm-lede">Find a public conversation where your newsroom has something to add.</p>
          <p>The inbox described below is in development. It is not generally available.</p>
          <h2>What an editor sees</h2>
          <p>Each suggestion pairs a public X thread with an approved Reference from your own newsroom. It shows the exact post, a source that supports the point, and a short editable reply. If nothing adds to the conversation, the inbox can be empty.</p>
          <p>Search sees only a slice of the conversation: an older opening post or a reply that already makes your point may be missing. Open the exact post, read the current replies, and check the supporting source before using a suggestion. Use the original source link unless your public Reference page adds context. Edit the reply in Papyrus, then copy it or open it in X’s reply composer. Check the target and the account you’re signed into, then post it yourself on X. If X does not prefill it, copy the text and paste it into the original post’s reply box. Papyrus never posts on your behalf.</p>
          <h2>Setup and search costs</h2>
          <p>The pilot requires an eligible dedicated site with an existing connected X account that can use Recent Search. An administrator enables search and sets an allowance separate from Announcements. An editor runs the search. No new token needs to be copied into the command line.</p>
          <p>The allowance reserves the most a search could cost before it starts. An estimate uses what X returned. Neither is an invoice. Actual charges come from X. Copying a reply or opening the composer does not use the paid API. If a search fails, the receipt shows the reserved amount when available. A reservation is not proof that X billed for a search.</p>
          <h2>Search history and privacy</h2>
          <p>In the newsroom version under development, editors can read the current page of public results without downloading a file. Search history keeps 30 days of receipts and distinguishes completed searches, no public results, refusals, failures, and interrupted searches. It does not save a copy of the X search feed. Private saves and dismissals in the ranked inbox are still in development. The design keeps your decision private to your site and does not need another X search to reopen it.</p>
          <p>The existing pilot is editor-operated. Access from the site’s signed-in CLI and MCP is planned, not available through the pilot.</p>
          <p><a href="https://github.com/AnthusAI/Papyrus/blob/main/docs/opportunities-pilot.md">Read the current pilot instructions</a></p>
        </div>
      </article>
    </main>
  );
}
