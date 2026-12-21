# Blader Humanizer audit - ecommerce-operations-specialist

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Passes run: humanize -> audit -> final_fix on the complete draft (all 28 Markdown headings reviewed; none left unreviewed).

## Pre-edit material
- Before copy: publishing/humanizer/ecommerce-operations-specialist.before.md (SHA256 4e9b7ee094bd5933c664c6df86525d9c9f4fd4080e8e351b52acdd2e7e148dd5), identical to the saved working draft.
- Final reviewed Markdown: publishing/2026-12-21/ecommerce-operations-specialist.md
- Working draft copy: /Users/teoadiputra/fleet/daily-runner/state/sheet-execution/2026-12-21/ecommercevirtualassistant.working-draft.md

## Humanize pass
- Rewrote dense or heavy sentences into short, direct statements a third grader can follow. Example: "Each day, they look for stuck orders, wrong address, or missing payments" became "Each day, they look for stuck orders, a wrong address, or a missed payment."
- Replaced formal or vague wording with familiar words: "handle returns" to "deal with returns", "route odd cases" to "send odd cases to the right person", "dupe listing" to "copy listing", "in a talk with a boss" to "in an interview", "cost sales" to "hurt sales", "makes the next batch faster" to "speeds up the next batch".
- Kept the owner keyword phrases in natural places: "ecommerce operations specialist" in the intro and H1, "order management", "product listing review", and "customer notification tracking" each in their section and body copy.
- Trimmed redundant wording to stay inside the 950-1450 sheet word range while keeping every fact, name, number, date, citation and link target.
- Split dense paragraphs at natural idea boundaries so each body paragraph holds 2-3 sentences with clear spacing, without padding labels, answers or CTA copy.
- Updated three Shopify reference targets to the URLs those pages redirect to now (managing-orders, order-status-page) and formatted the References list as normal Markdown links.

## Audit pass
- Checked for staged openers, not-X-but-Y contrasts, one-line closers, forced triads, em/en dashes, inflated words, bold labels and chatbot filler. None remain in the final copy.
- Checked factual claims against the sources already verified on 2026-12-21: Shopify Help orders/products/status page, WooCommerce managing orders and CSV status values (1 published, 0 private, -1 draft, 2 pending review), O*NET Order Clerks education (high school diploma or GED) and tasks, LinkedIn Atlanta count 771 on 2026-12-21 and saved 804 on 2026-12-08, Indeed Los Angeles count 200 and posted pay ranges, and the live contact-us handoff link.
- Confirmed the two job-pay figures are labeled as posted rates, not a market mean, and the weekly report fields are labeled as a start, not measured results.

## Final fix pass
- Simplified remaining long sentences: the notification paragraph now reads "Stores send notes when an order is placed, packed, shipped, or sent. They use customer notification tracking to send each note on time." The education sample reads "A clean page fix or weekly report makes a good sample." The weekly report note reads "Those fields are just a start."
- Re-ran humanizer_gate.metrics on the final file: 1395 words, 153 sentences, average sentence 9.12 words, estimated grade 3.89, 0 sentences over 25 words.
- All 28 headings reviewed in order; facts, names, numbers, dates, citations and link targets preserved.
