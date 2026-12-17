# Blader Humanizer audit - operations-of-ecommerce

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Passes run: humanize -> audit -> final_fix on the complete draft.

## Pre-edit material
- Before copy: publishing/humanizer/operations-of-ecommerce.before.md (SHA256 8cb1b0ba574644859d8fe03f0c799c49739b1321eda374ec5f821c2285fc0db6)
- Final reviewed Markdown: publishing/2026-12-17/operations-of-ecommerce.md (SHA256 1a4a4252f9a61ca81d5e7653cd2e769578980b866f6639400a6b3636cc2d63f7)

## Tells marked and edits made
1. Long formal wording and stacked clauses were simplified into short third-grade sentences. "Fulfillment" and "ecommerce ops" are explained in plain words at first use. No fact, link target, heading or required FAQ answer was dropped.
2. Paragraph shape was repaired. The ShipBob sentence split the introduction into two short paragraphs, and the one-line tool table sentence was joined to the two sentences before it so every body paragraph has 2-3 sentences.
3. Headings follow the exact brief outline, so the sheet's title-case H2s were kept. Subheadings use plain wording and no decorative punctuation.
4. Staged or filler lines were rewritten. "There is no single best tool for every store" became "There is no best tool for each store", and "It does not replace clear rules or a careful check" became a direct statement about auto tools.
5. Claims were checked against first-party docs before the final fix. Shopify staff-permission wording and the WooCommerce pending-stock wording were rewritten to match Shopify's inventory and editing docs and WooCommerce's order status docs. The BigCommerce row now states only what its catalog overview says.
6. Required assets were preserved. Both sheet FAQ answers are present with their required wording. The contact-us service handoff link remains inline as an underlined prose link.
7. A short plain-language FAQ about tools and first steps was added, and an unobtrusive References list was added with the verified first-party URLs. No dated source heading and no placeholders were added.

## Revision review (rendered short-desktop fix)
8. Re-read the whole article, all 29 headings, for the rendered audit failure `short_desktop.paragraphs_max_three`. The only dense paragraph was the five-item bullet list under "Five numbers worth tracking", which the structured renderer had emitted as one raw paragraph. The same five number definitions now render as a real two-column table under that heading, with the same wording and order in the Markdown and `lib/december17BlogPosts.ts`. The plain-language follow-up sentence stayed as its own two-sentence paragraph.
9. Reviewed the table text for clarity and factual preservation. No claim, tool name, FAQ answer, link target or heading changed. The table cells keep the same definitions for right picks, on-time shipping rate, stock match, first reply time and return rate.

## Checks
- Average sentence length: 9.58 words (limit 12).
- Estimated Flesch-Kincaid grade: 2.98 (limit 3.9).
- Sentences over 25 words: 0.
- Body paragraphs over 3 sentences: 0.
- Em dashes or curly quotes in article: 0.
- Facts preserved: yes. Illustrative wording and unsourced stats are absent.
