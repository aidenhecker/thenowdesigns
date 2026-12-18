# thenowdesigns

Short-form ads, product demos, and social content.

## Contact routing

The inquiry form opens a prefilled email to venditurex@gmail.com by default.
To enable in-page submission, create a Web3Forms key for that mailbox and set
the GitHub Actions variable `VITE_VENDITURE_WEB3FORMS_ACCESS_KEY`. Do not
reuse the legacy key. Verify delivery in that inbox with a test before launch.

## Website leak scanner

`/scan/` runs a real mobile Lighthouse diagnostic, turns failed audits into
plain-language buyer friction, and qualifies visitors for the fixed-scope
Website Repair Sprint.

The scanner works at low volume with Microlink's public endpoint. Before paid
traffic, set the `VITE_SCAN_API_URL` GitHub Actions variable to a server-side
proxy with commercial capacity. Set `VITE_WHOP_REPAIR_URL` to the public Whop
checkout URL when the Repair Sprint product is ready; until then, buyers submit
the report for scope confirmation and receive checkout afterward.

Copy `.env.example` to `.env.local` for local configuration. Never place a
private provider key in a `VITE_` variable because those values ship to the
browser.
