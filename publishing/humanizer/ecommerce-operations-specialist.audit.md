# Blader Humanizer audit - ecommerce-operations-specialist

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Passes run: humanize -> audit -> final_fix on the complete revised draft (all 28 Markdown headings reviewed; none left unreviewed).

## Repair revision context
- The prior submission was flagged for live job counts, named employer listings and exact posted pay from volatile job boards. Those claims were cut from the article and the TypeScript module before this Humanizer pass.
- The examples section now labels all Atlanta and Los Angeles role examples as illustrative. It states that they show common listing types, not live counts or current openings, and it gives no employer names, counts or exact pay figures.
- The LinkedIn and Indeed job-board entries were removed from References because no claim now cites them. The Shopify, WooCommerce and O*NET sources remain unchanged.

## Pre-edit material
- Before copy: publishing/humanizer/ecommerce-operations-specialist.before.md (SHA256 823258f6316c113e3546429b35db797029850ebdb4d891ea4c9f42129def675c), the revised article before the Humanizer rewrite.
- Final reviewed Markdown: publishing/2026-12-29/ecommerce-operations-specialist.md (SHA256 f372019fac467c7aebd106b04f8a1fbef87f594000ca9f88090f11f6c1812602, after the short-desktop paragraph repair and the 2026-12-29 simplification pass below).

## Humanize pass
- Kept the intro sentence about shopper notes as one combined sentence: "They also send clear notes to shoppers and fix small slips before a buyer or boss sees them."
- Replaced the abstract phrase "Care with small details is key" with "They must care about small details."
- Replaced "A strong person can show real work" with "A good candidate can show real work."
- Replaced the metaphor "steady beat" with "steady pace."
- Varied the repeated "One illustrative ... might seek" openings in the Atlanta and Los Angeles examples and replaced "would lean on" with plainer verbs ("may ask for", "leans on", "focuses on").
- Replaced "spreadsheets" with "sheets" to keep the wording simple.
- Kept the owner keyword phrases in natural places: "ecommerce operations specialist" in the intro and H1, "order management", "product listing review", and "customer notification tracking" each in their section and body copy.

## Audit pass
- Checked for staged openers, not-X-but-Y contrasts, one-line closers, forced triads, em/en dashes, inflated words, bold labels and chatbot filler. None remain in the final copy.
- Confirmed the examples are clearly labeled illustrative: the section intro states "The examples below are illustrative", and both city subsections open with a "sample" role example and close with "(Sample roles.)". No live job counts, named employers or pay figures appear.
- Checked the retained factual claims against the cited first-party sources: Shopify Help orders, products and order status page; WooCommerce managing orders and CSV status values; O*NET Order Clerks tasks and education; and the live contact-us handoff link.

## Rendered short-desktop repair
- The rendered audit `short_desktop.paragraphs_max_three` flagged three four-sentence paragraphs: the intro, the Atlanta analyst/merchandising example, and the Los Angeles product-data example.
- Merged adjacent sentences inside those three paragraphs only. The intro now reads "They also send clear notes to shoppers and fix small slips before a buyer or boss sees them." The Atlanta example now starts "An eCommerce Analyst role is another common type that leans on sales reports, stock turns, and page data." The Los Angeles example now reads "A Product Data Ecommerce Specialist role focuses on item files and clean sheets, and pay varies by city, level, and task." Each paragraph now has three sentences.
- No fact, keyword, illustrative label, link target, heading or other article was changed.

## Final fix pass
- Tightened the remaining long or abstract wording and re-ran humanizer_gate.metrics on the final file: 1379 words, 146 sentences, average sentence 9.45 words, 0 sentences over 25 words.
- All 28 headings reviewed in order; retained facts, citations and link targets preserved, and the unverifiable job-board claims stay removed.

## Rollover to 2026-12-29
- The revised article and its Humanizer before/audit artifacts were resumed from the saved-cm23-2026-12-21 branch tip (commit 0a5d39b) for the 2026-12-29 publishing window; no prose was regenerated.
- Publication metadata changed: publishedAt 2026-12-29 and the thumbnail path under public/thumbnails/2026-12-29/.
- Gate check on the resumed Markdown measured estimated grade 3.95, above the 3.9 limit (1379 words, 146 sentences, average 9.45 words, 0 long sentences). One targeted plain-language pass fixed it without changing facts, links, keywords or headings: "An illustrative Atlanta ad" became "A sample Atlanta ad", "An illustrative Los Angeles listing" became "A sample Los Angeles listing", "sometimes list" became "may list", and the two closing labels "(Illustrative examples.)" became "(Sample roles.)". The section intro still states "The examples below are illustrative."
- Re-run metrics on the final file: 1379 words, 146 sentences, average sentence 9.45 words, estimated grade 3.84, 0 sentences over 25 words. Final SHA256 f372019fac467c7aebd106b04f8a1fbef87f594000ca9f88090f11f6c1812602; reviewed_sections and all 28 headings unchanged.
