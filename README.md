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

## Hero film and contact validation

The homepage shows a static poster first. A small sheet of Blender frames
loads near the viewport; scroll position selects the frame forward or backward.
Reduced-motion and data-saver users keep the still plus manual video playback.
The full video and soundtrack remain separate, opt-in controls.

The inquiry form runs a small C++ validator compiled to WebAssembly on the first
submit attempt. If the module or WebAssembly is unavailable, the TypeScript
equivalent checks the same fields. This is client-side validation only. Delivery
still uses the configured provider or the prefilled email draft described above.

Rebuild the module from `tools/contact-validator.cpp` with a Zig compiler that
supports the C++ frontend and wasm32-freestanding target:

```sh
zig build-lib tools/contact-validator.cpp -target wasm32-freestanding \
  -O ReleaseSmall -dynamic --export=validate --export=get_buffer --export-memory \
  -femit-bin=public/wasm/contact-validator.wasm
```
