# Brand Facts — Source of Truth

These facts are authoritative. Every page, component, metadata string, and piece
of structured data must conform to them. When copy conflicts with this file, this
file wins.

- **Business name:** The Proud Paintbrush LLC
- **Founded:** 2020, Sugar Land, TX (locally owned since 2020)
- **Owner:** Chris Petkau (originally from Vancouver, Canada; moved to the US in 2007)
- **Phone:** (832) 605-0493
- **Email:** sales@theproudpaintbrush.com
- **Location:** Sugar Land, TX 77498
- **Warranty phrase (ONLY approved version):** "2 & 5-Year Written Warranty"
- **Insurance phrase:** "Fully Insured · $1M Liability"
- **NEVER** use the word "licensed" anywhere — Texas does not license residential painters.
- **Services:** Interior Painting, Exterior Painting, Cabinet Painting, Drywall Repair (priority service)
- **Add-ons (never promote as standalone services):** Front door refinishing and fence staining, offered as upgrades to an exterior repaint "for a fraction of the standalone cost"
- **Project minimum:** $1,950 for standalone drywall repair, door refinishing, fence staining, and smaller exterior projects. Never use "no job too small" or similar language.
- **Service areas:** Sugar Land, Richmond, Katy, Missouri City, Fulshear, Rosenberg, West Houston, Southwest Houston
- **Paint partner:** Sherwin-Williams
- **Reviews:** never type the numbers. In content JSON write `{{RATING}}★` and `{{REVIEW_COUNT}} Google reviews`; in code use `RATING_VALUE` / `REVIEW_COUNT` from `lib/site.ts`. Update those two constants when the Google profile changes (also update `public/llms.txt`, which is a static file).
- **Community program:** Paint It Forward

## Approved short forms

- Insurance (tight space): "Fully Insured"
- Reviews (no count available): "4.9★ Google rating"
