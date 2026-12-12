Feature: Papyrus marketing site at the root
  The root page of p.apyr.us explains Papyrus and offers four ways to adopt it.

  Scenario: The shared four-rung pricing ladder
    Given the marketing pricing tiers in one data file
    Then they are, in order, "Open source" at "Free", "Hosted" at "$20/mo" per publication, "Dedicated" at "$300/mo" with "$1,000 once" onboarding, and "Engagement" at "From $2,500/mo"
    And every tier records its product, rung, title, price, availability and call to action

  Scenario: Availability chips come from the data file
    Given the "Hosted" tier is marked early-access
    Then its card shows an "Early access" chip, a "Request access" call to action pointing at https://anth.us/engage/, and its price is qualified as planned
    And available tiers show no chip

  Scenario: The shared payment answers
    Given the pricing questions
    Then they explain who pays for what on each rung and what happens when you stop paying

  Scenario: Links
    Given the marketing page
    Then it links to the newspaper at "https://read.p.apyr.us" and to the source on GitHub

  Scenario: The waitlist is hidden
    Given the marketing page
    Then the waitlist form and every link to it are omitted until a real waitlist system exists

  Scenario: The marketing styles are scoped
    Given the marketing stylesheet
    Then every rule is under the "papyrus-marketing" wrapper and none targets body or html

  Scenario: The product site describes Opportunities without implying availability
    Given the Opportunities guide on the product site
    Then it distinguishes the available pilot from the planned newsroom inbox and agent access
    And it explains the search allowance and that editors post manually

  Scenario: The guide distinguishes the working search pilot from the ranked inbox
    Given the Opportunities guide on the product site
    Then the guide shows how to open the deployed editor search
    And the guide distinguishes search receipts from private ranked decisions

  Scenario: The product site explains scheduled publishing and automated announcements
    Given the scheduled publishing guide on the product site
    Then it explains choosing a time, suggested times and the schedule view
    And it explains that announcements post on the publisher's own X account, only for Stories that meet the publisher's bar, within a budget the publisher sets, with a pause switch
    And it names only commands the Papyrus command line has, under "papyrus announcements" and "papyrus stories"
    And the marketing navigation links to it
