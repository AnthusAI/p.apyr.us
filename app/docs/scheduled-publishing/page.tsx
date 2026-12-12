import type { Metadata } from "next";
import "../../../components/marketing/marketing.css";

export const metadata: Metadata = {
  title: "Scheduled publishing and announcements | Papyrus documentation",
  description: "How Papyrus publishes a Story at a time you choose and announces it on your publication's own X account, within a budget you set.",
  alternates: { canonical: "https://p.apyr.us/docs/scheduled-publishing/" },
};

export default function ScheduledPublishingGuide() {
  return (
    <main className="papyrus-marketing">
      <article className="pm-section">
        <div className="pm-container">
          <a href="/">Papyrus home</a>
          <p className="pm-kicker">Product guide · Newsroom</p>
          <h1 className="pm-heading">Scheduled publishing and announcements</h1>
          <p className="pm-lede">Write when it suits you, publish when it suits your readers, and let the publication say so on X.</p>
          <p>Everything on this page works on the newsroom console and on the command line, so a person or an agent acting for a signed-in person can do it. Announcements are off until a person turns them on.</p>

          <h2>Choose a time to publish</h2>
          <p>Open a Story in the newsroom, pick a time and the Story publishes by the normal publish path at that moment. The time picker reads in the publication’s own time zone. A time that does not exist there (the hour skipped when clocks go forward) is refused, and so is a time in the past. Scheduling pins the version you are looking at: if you save a newer version first, nothing publishes, and the schedule shows as blocked until you schedule again.</p>
          <p>If a scheduled time passes and the Story has not published, it shows as overdue, in words and an icon. Nothing publishes late behind your back: you decide whether to publish now or pick a new time.</p>
          <pre><code>papyrus stories schedule story-1 --version-id v-3 --at &quot;2026-12-09 09:00&quot;
papyrus stories clear-schedule story-1</code></pre>

          <h2>Suggested times</h2>
          <p>The picker can suggest the next time. The suggestion comes from your publication’s own history of first publications: the earliest hour after now, and after the last Story already scheduled plus your usual gap, in the hour your publication has used most. There is no fixed spacing built in, so a publication that posts hourly gets hourly suggestions. A publication with no history gets no suggestion, and the picker says so. You can always type your own time.</p>
          <pre><code>papyrus stories times suggest</code></pre>

          <h2>The schedule view</h2>
          <p>The newsroom’s Schedule page shows what is scheduled by day, week or month, with a plain list of the same items underneath for keyboard and screen-reader use. Each item says whether it is scheduled, overdue, blocked or published. On a narrow screen the week opens as a list.</p>
          <pre><code>papyrus stories scheduled list --states scheduled,overdue,blocked</code></pre>

          <h2>Announcements on your own X account</h2>
          <p>A publication can announce its Stories on its own X account. You bring your own X developer app and prepaid credits, so you pay X directly and Papyrus never holds your money. A paid X subscription does not include API access. The app’s secret is saved once and is not shown again. You connect the account in the newsroom under Administration → Announcements.</p>
          <p>Each Story gets one announcement, decided once and never repeated. A Story is announced only when it is published and meets a rule you wrote: which Story types (articles, posts), which sections, and a bar of three, four or five stars. Nothing under three stars is announced, References are never announced, and a new rule does not announce your back catalogue. The post is drafted from the Story’s title, dek and summary under your writing guidelines, then checked: its length as X counts it, no invented mention or link, and a fact check against the Story. A draft that fails a check is not sent. It is blocked, and a person is asked to look.</p>
          <pre><code>papyrus announcements settings show
papyrus announcements explain --story slow-water
papyrus announcements blocked list
papyrus announcements preview slow-water</code></pre>
          <p><code>explain</code> names the rule that matched or says why none did. <code>preview</code> builds the exact post and sends nothing.</p>

          <h2>Modes, review and the pause switch</h2>
          <p>The mode is off, dry run or on. A dry run builds and checks every post and shows it as “Dry run: not sent”, with no send and no cost. Only a person turns announcements on.</p>
          <p>How much human review a post gets is your choice, and you can set it differently for a channel or a kind of announcement. A hard review waits for a person to release the post. A soft review goes at its lock time unless a person stops it. No review is fully automatic. While a post is a draft, anyone with access can edit its words, and an edit by a person is kept.</p>
          <p>A pause switch stops every announcement at once, and the Announcements page says who paused and why. Resuming keeps that record too.</p>
          <pre><code>papyrus announcements review show --channel x
papyrus announcements set-review --approval soft --channel x --reason &quot;Review every post for now&quot;
papyrus announcements pause --reason &quot;Checking the drafts&quot;
papyrus announcements resume --reason &quot;Drafts look right&quot;</code></pre>

          <h2>Budget</h2>
          <p>You set a budget for each X billing cycle, and there is no default. You also enter X’s price list with its date. Announcements pause by themselves before the next post would pass the budget, and a pause that the budget caused ends by itself when there is room again, in a new cycle or with a bigger budget. A pause a person made never ends by itself. Actual charges come from X; the budget view shows what Papyrus counted.</p>
          <pre><code>papyrus announcements budget show
papyrus announcements set-budget --amount 10.00 --billing-cycle-day 1</code></pre>

          <h2>Choose the time of an announcement</h2>
          <p>Each announcement has a release time you can move. The answer names any other post of the same account that would land closer than your post spacing, and a post that would come too soon is held back to a later time.</p>
          <pre><code>papyrus announcements scheduled list --limit 10
papyrus announcements schedule delivery-9 --at &quot;2026-12-14 09:00&quot; --zone America/New_York</code></pre>

          <h2>Write an X thread by hand</h2>
          <p>For a Story that deserves more than one post, a person can write a multi-post X thread before the Story publishes and choose when it goes out. A thread is the Story’s one X announcement, so a thread and an automatic post never both go out, and the machine never drafts a thread. In the Story editor, the X announcement panel opens the thread editor: write the posts, attach the article’s illustrations with alt text, reorder, preview the thread with its cost, and set the time. On the command line:</p>
          <pre><code>papyrus announcements threads create slow-water
papyrus announcements threads show delivery-9
papyrus announcements threads save-revision delivery-9 --replaces 1 --body-file thread.yaml
papyrus announcements deliveries preview delivery-9
papyrus announcements schedule delivery-9 --at &quot;2026-12-14 09:00&quot; --zone America/New_York</code></pre>
          <p>An agent can do these steps for a signed-in person, and the change is recorded as that person acting through the agent. Only a person changes the settings, the budget or the review policy.</p>

          <h2>The record of every announcement</h2>
          <p>The Announcements page lists every announcement newest first, one row for each channel, with where it stands, when it goes or went, and how it is reviewed. What is overdue comes first. A Story’s drawer shows where it was announced, with a link to the post.</p>
          <pre><code>papyrus announcements history list --limit 10
papyrus announcements stories list slow-water</code></pre>
          <p>Every command has <code>--help</code>, and <code>papyrus guide announcements</code> prints the whole flow.</p>
        </div>
      </article>
    </main>
  );
}
