// Everything Noah needs to change lives in this file.
window.SHOP = {
  name: "Miami Decals",   // used in order messages and the tab title; the logo is assets/logo.webp

  // Orders from the website are emailed here through web3forms.com. This access key is meant to be public.
  orderKey: "51d4d52c-2894-4fe8-adaa-75fb20dea171",
  email: "noahswillner@icloud.com",
  phone: "",               // optional, shown as a contact on the site

  prices: { ultrabee: 18.99, odi: 15, motocutz: 15, lbxfender: 15, canes: 15, bills: 15, vikings: 15, chiefs: 15, frontnumber: 15 },
  // Real customer reviews only, shared with the customer's OK. Example:
  // { quote: "What they said", name: "First name" },
  reviews: [],

  ventedPlateExtra: 15,
  promo: { code: "NEWYEAR20", percent: 20 }, // off decals, not shipping; delete this line to end the sale
  holographicExtra: 2,     // added to each decal with holographic laminate
  shipping: 5,             // one flat charge per order, US only
  plateShipping: 7,        // used instead when the order includes a vented plate
};
