# Miami Decals

Static website for Noah's custom e-bike number plate decals. No build step.

## Preview

    python3 -m http.server

## Before it goes live

Edit `config.js` to change the order email or prices.

Orders are emailed through [FormSubmit](https://formsubmit.co). The first order sent to a new address makes
FormSubmit email that address an activation link. **Noah has to click it**, or no orders arrive. The website takes
no payment: Noah contacts each customer about payment.

## Privacy and terms

`privacy.html` and `terms.html` are drafts that no lawyer has reviewed. Noah needs to agree to the returns promise
(replace or refund if damaged or wrong, reported within 14 days; cancel before it is made). Update the privacy page
if you add analytics, a form service or a checkout.

## Still needed from Noah

- His logo sheet, and more photos of real decals (the plate previews are drawn mockups).
- Whether holographic costs more. (Shipping is $5 per order, set in `config.js`.)
- The real outline of each plate, to tighten up the previews (`PRODUCTS` in `app.js`).

The home page layout and animations follow miamidesignz.com, in Miami Decals colors (`motion.js` runs the slideshow and scroll effects).

`assets/logo.webp` is the logo supplied for the shop. It closely follows the GTA VI logo, which belongs to
Take-Two / Rockstar, so it carries a takedown risk. Swap that file to change it.
