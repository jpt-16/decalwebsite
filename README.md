# Miami Decals

Static website for Noah's custom e-bike number plate decals. No build step.

## Preview

    python3 -m http.server

## Before it goes live

Edit `config.js`:

- `phone` and/or `email`: where orders are sent. Until one is set, customers can only copy the order text.
- `payLinks`: one payment link per product. Stripe Payment Links accept Apple Pay and pay out to a bank account
  (the account holder must be an adult). Let customers change the quantity on each link.
- `prices`: change here if prices change.

Apple Cash is for personal payments only and its terms do not allow business sales, so it is not offered.

## Privacy and terms

`privacy.html` and `terms.html` are drafts that no lawyer has reviewed. Noah needs to agree to the returns promise
(replace or refund if damaged or wrong, reported within 14 days; cancel before it is made). Update the privacy page
if you add analytics, a form service or a checkout.

## Still needed from Noah

- His logo sheet, and more photos of real decals (the plate previews are drawn mockups).
- Shipping price, and whether holographic costs more.
- The real outline of each plate, to tighten up the previews (`PRODUCTS` in `app.js`).

Layout follows southbeachscents.com, as Noah asked. Fonts (Oswald, DM Sans, Anybody) are self-hosted under the SIL Open Font License. Illustrations are original.

`assets/logo.webp` is the logo supplied for the shop. It closely follows the GTA VI logo, which belongs to
Take-Two / Rockstar, so it carries a takedown risk. Swap that file to change it.
