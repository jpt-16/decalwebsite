const $ = (s, el = document) => el.querySelector(s);
const SHOP = window.SHOP;
const money = (n) => "$" + n.toFixed(2);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/* Plate outlines are approximations for the on-screen mockup, not cut files. */
const PRODUCTS = {
  ultrabee: {
    name: "Ultra Bee plate decal",
    blurb: "For the Sur-Ron Ultra Bee front plate.",
    outline: "M62 22 Q150 4 238 22 L272 92 L252 238 L212 316 Q150 334 88 316 L48 238 L28 92 Z",
    cut: "M108 250 L192 250 L178 298 Q150 306 122 298 Z",
    numberY: 208, numberSize: 126, logoY: 66, stripeY: 80,
  },
  odi: {
    name: "ODI plate decal",
    blurb: "For the ODI front number plate.",
    outline: "M40 42 L46 43 L52 51 L70 53 L75 48 L79 48 L108 52 L148 54 L181 53 L217 48 L220 48 L225 53 L240 51 L246 50 L251 42 L256 42 L287 72 L294 151 L280 195 L272 203 L276 212 L265 242 L258 245 L199 292 L184 295 L156 298 L141 298 L112 295 L97 292 L41 248 L31 241 L20 212 L23 201 L16 194 L6 165 L6 109 L9 71 Z",
    numberY: 222, numberSize: 126, logoY: 88, stripeY: 103,
    photo: "assets/odi.webp", photoAlt: "Black ODI plate decal with a white number 99 and two sponsor logos",
  },
  motocutz: {
    name: "MotoCutz plate decal",
    blurb: "For the MotoCutz front number plate.",
    outline: "M54 20 L246 20 L280 68 L262 128 L282 152 L238 290 L190 322 L110 322 L62 290 L18 152 L38 128 L20 68 Z",
    numberY: 232, numberSize: 138, logoY: 62, stripeY: 80,
  },
};

/* ---------- colors ---------- */
const NAMED = {
  "neon pink": "#ff2e93", "hot pink": "#ff3d8b", "neon green": "#39ff14", "neon yellow": "#f4ff29",
  "neon orange": "#ff6a13", "neon blue": "#1f8bff", "miami blue": "#19d3da", "teal": "#0fb5a6",
  "purple": "#6b2bd9", "black": "#141118", "white": "#ffffff", "red": "#e02424", "blue": "#1d4ed8",
  "carbon": "#2e2e33", "chrome": "#c9ced6", "silver": "#c3c7cd", "gold": "#d4a73c",
};
const CHIPS = ["black", "white", "hot pink", "miami blue", "purple", "neon orange", "neon yellow"];

function toColor(text) {
  const t = text.trim().toLowerCase().replace(/\s+/g, " ");
  if (!t) return null;
  if (NAMED[t]) return NAMED[t];
  const squashed = t.replace(/ /g, "");
  const global = ["inherit", "initial", "unset", "revert", "transparent", "currentcolor"];
  return !global.includes(squashed) && CSS.supports("color", squashed) ? squashed : null;
}

/* ---------- plate drawing ---------- */
let uid = 0;
function plateSVG(key, o) {
  const p = PRODUCTS[key], id = "pl" + uid++;
  const base = toColor(o.base || "") || "#ff3d8b";
  const ink = toColor(o.ink || "") || "#ffffff";
  const number = o.number || "27";
  const logo = (o.logo || "YOUR LOGO").toUpperCase().slice(0, 28);
  const fit = logo.length > 14 ? `textLength="170" lengthAdjust="spacingAndGlyphs"` : "";
  const size = number.length > 2 ? p.numberSize * 0.76 : p.numberSize;
  const shape = p.outline + (p.cut ? " " + p.cut : "");
  return `<svg viewBox="0 0 300 340" role="img" aria-label="${esc(p.name)} preview: number ${esc(number)}">
    <defs>
      <clipPath id="${id}c"><path d="${shape}" clip-rule="evenodd"/></clipPath>
      <linearGradient id="${id}h" x1="0" y1="0" x2="1" y2="1" spreadMethod="reflect">
        <stop offset="0" stop-color="#ff4fd8"/><stop offset=".2" stop-color="#ffe85c"/><stop offset=".4" stop-color="#4dffb8"/>
        <stop offset=".6" stop-color="#4cc3ff"/><stop offset=".8" stop-color="#a66bff"/><stop offset="1" stop-color="#ff4fd8"/>
      </linearGradient>
      <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <g clip-path="url(#${id}c)">
      <rect width="300" height="340" fill="${base}"/>
      <rect x="0" y="${p.stripeY}" width="300" height="8" fill="${ink}"/>
      <path d="M-10 312 L310 228 L310 360 L-10 360 Z" fill="#000" opacity=".22"/>
      ${o.laminate === "Clear" ? "" : `<g class="holo"><rect x="-300" y="-340" width="900" height="1020" fill="url(#${id}h)"/></g>`}
      <text class="plate-num" x="146" y="${p.numberY}" font-size="${size}" text-anchor="middle" fill="${ink}" stroke="#141118" stroke-width="7" paint-order="stroke">${esc(number)}</text>
      <text class="plate-logo" x="150" y="${p.logoY}" font-size="17" text-anchor="middle" fill="${ink}" stroke="#141118" stroke-width="3.5" paint-order="stroke" ${fit}>${esc(logo)}</text>
      <g class="glare"><rect x="70" y="-120" width="90" height="580" fill="url(#${id}g)" transform="rotate(24 115 170)"/></g>
    </g>
    <path d="${shape}" fill="none" stroke="#141118" stroke-width="5" stroke-linejoin="round"/>
  </svg>`;
}

/* ---------- catalog ---------- */
const samples = {
  ultrabee: { number: "27", base: "hot pink", ink: "white", logo: "Ultra Bee" },
  odi: { number: "8", base: "miami blue", ink: "white", logo: "ODI" },
  motocutz: { number: "305", base: "purple", ink: "neon yellow", logo: "MotoCutz", laminate: "Clear" },
};
$("#products").innerHTML = Object.entries(PRODUCTS).map(([key, p]) => `
  <li><a href="#plate-${key}">
    <span class="art">${p.photo ? `<img src="${p.photo}" alt="${p.photoAlt}" width="759" height="675">` : plateSVG(key, samples[key])}</span>
    <span class="kind">Plate decal</span>
    <span class="title">${p.name}</span>
    <span class="row"><span class="cost">${money(SHOP.prices[key])}</span><span class="go">Customize &rarr;</span></span>
  </a></li>`).join("");
const contacts = [
  SHOP.phone && `<a href="sms:${esc(SHOP.phone)}">Text ${esc(SHOP.phone)}</a>`,
  SHOP.email && `<a href="mailto:${esc(SHOP.email)}">${esc(SHOP.email)}</a>`,
].filter(Boolean);
if (contacts.length) $("#contact-ways").innerHTML = contacts.join("<br>");
document.title = `${SHOP.name} | Custom e-bike number plate decals`;

/* ---------- product page ---------- */
const form = $("#order-form");
let current = null;
const values = () => Object.fromEntries(new FormData(form));

function draw() {
  const v = values();
  $("#preview").innerHTML = plateSVG(current, v);
  $("#hint").hidden = v.laminate === "Clear";
  for (const [field, noteId] of [["base", "#m-base"], ["ink", "#m-ink"]]) {
    const unknown = v[field].trim().length > 2 && !toColor(v[field]);
    $(noteId).hidden = !unknown;
    $(noteId).textContent = unknown ? `The preview can't show "${v[field].trim()}". Your order will still say it, and Noah will match it.` : "";
  }
  form.querySelectorAll(".chips button").forEach((b) => {
    b.setAttribute("aria-pressed", String($("#" + b.parentElement.dataset.for).value.toLowerCase() === b.dataset.color));
  });
}

document.querySelectorAll(".chips").forEach((row) => {
  row.innerHTML = CHIPS.map((c) => `<button type="button" data-color="${c}" style="--c:${NAMED[c]}" aria-label="${c}" title="${c}" aria-pressed="false"></button>`).join("");
  row.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const input = $("#" + row.dataset.for);
    input.value = b.dataset.color;
    mark(input);
    draw();
  });
});

function mark(input) {
  const bad = !input.value.trim() || (input.name === "number" && !/^\d{1,3}$/.test(input.value));
  input.setAttribute("aria-invalid", String(bad && input.required));
  return !(bad && input.required);
}
form.addEventListener("input", (e) => {
  if (e.target.name === "number") e.target.value = e.target.value.replace(/\D/g, "");
  if (e.target.getAttribute("aria-invalid") === "true") mark(e.target);
  draw();
});
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const bad = [...form.querySelectorAll("[required]")].filter((i) => !mark(i));
  if (bad.length) return bad[0].focus();
  cart.push({ ...values(), product: current, qty: 1 });
  save();
  openCart();
});

/* holographic laminate follows the pointer (and finger) */
const preview = $("#preview");
function tilt(e) {
  const r = preview.getBoundingClientRect();
  const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
  const y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
  preview.style.setProperty("--x", (x - 0.5).toFixed(3));
  preview.style.setProperty("--y", (y - 0.5).toFixed(3));
}
preview.addEventListener("pointermove", tilt);
preview.addEventListener("pointerdown", tilt);

/* ---------- routing ---------- */
function route() {
  const key = location.hash.replace("#plate-", "");
  const isProduct = location.hash.startsWith("#plate-") && Object.hasOwn(PRODUCTS, key);
  const wasProduct = !$("#product-view").hidden;
  $("#home-view").hidden = isProduct;
  $("#product-view").hidden = !isProduct;
  if (isProduct) {
    if (current !== key) {
      current = key;
      form.reset();
      form.querySelectorAll("[aria-invalid]").forEach((i) => i.removeAttribute("aria-invalid"));
    }
    $("#p-name").textContent = PRODUCTS[key].name;
    $("#p-price").textContent = money(SHOP.prices[key]);
    draw();
    scrollTo({ top: 0, behavior: "instant" });
    $("#p-name").focus({ preventScroll: true });
  } else if (wasProduct && location.hash) {
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }
}
addEventListener("hashchange", route);

/* ---------- cart ---------- */
const dialog = $("#cart");
let cart = [];
try {
  const stored = JSON.parse(localStorage.getItem("cart"));
  if (Array.isArray(stored)) cart = stored.filter((i) => Object.hasOwn(PRODUCTS, i?.product));
} catch { /* storage blocked or corrupt: start empty */ }

const total = () => cart.reduce((sum, i) => sum + SHOP.prices[i.product] * i.qty, 0);
const describe = (i) => [
  `Number ${i.number}`, `${i.base} base`, `${i.ink} number`, `${i.laminate} laminate`,
  i.logo && `Logos: ${i.logo}`, i.notes && `Note: ${i.notes}`,
].filter(Boolean).join(", ");

function save() {
  try { localStorage.setItem("cart", JSON.stringify(cart)); } catch { /* private mode */ }
  render();
}
function render() {
  const items = cart.reduce((n, i) => n + i.qty, 0);
  $("#count").textContent = items;
  $("#open-cart").setAttribute("aria-label", `Cart, ${items} item${items === 1 ? "" : "s"}`);
  $("#empty").hidden = cart.length > 0;
  $("#checkout").hidden = cart.length === 0;
  $("#total").textContent = money(total());
  $("#lines").innerHTML = cart.map((i, n) => `
    <li>
      <span class="thumb">${plateSVG(i.product, i)}</span>
      <div>
        <b>${PRODUCTS[i.product].name}</b>
        <p>${esc(describe(i))}</p>
        <div class="qty">
          <button type="button" data-n="${n}" data-d="-1" aria-label="One fewer">−</button>
          <span>${i.qty}</span>
          <button type="button" data-n="${n}" data-d="1" aria-label="One more">+</button>
          <button type="button" class="link" data-n="${n}" data-d="0">Remove</button>
        </div>
      </div>
      <span class="line-cost">${money(SHOP.prices[i.product] * i.qty)}</span>
    </li>`).join("");
  $("#status").textContent = "";
  $("#pay").innerHTML = "";
  $("#summary").hidden = true;
}
$("#lines").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const n = +b.dataset.n, d = +b.dataset.d;
  cart[n].qty = d ? Math.min(20, cart[n].qty + d) : 0;
  if (cart[n].qty < 1) cart.splice(n, 1);
  save();
});

function openCart() { if (!dialog.open) dialog.showModal(); }
$("#open-cart").addEventListener("click", openCart);
$("#close-cart").addEventListener("click", () => dialog.close());
$("#empty a").addEventListener("click", () => dialog.close());
if (!("closedBy" in HTMLDialogElement.prototype)) {
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
}

/* ---------- sending the order ---------- */
const ways = [
  SHOP.phone && ["sms", "Text my order"],
  SHOP.email && ["mail", "Email my order"],
  ["copy", "Copy my order"],
].filter(Boolean);
$("#send").innerHTML = ways.map(([v, label], n) => `<button type="submit" class="btn btn-wide${n ? " btn-alt" : ""}" value="${v}">${label}</button>`).join("");

$("#checkout").addEventListener("submit", async (e) => {
  e.preventDefault();
  const how = e.submitter?.value ?? ways[0][0];
  const c = Object.fromEntries(new FormData(e.target));
  const text = [
    `New order for ${SHOP.name}`,
    ...cart.map((i) => `${i.qty} x ${PRODUCTS[i.product].name} (${money(SHOP.prices[i.product])} each): ${describe(i)}`),
    `Subtotal: ${money(total())} + shipping`,
    `Name: ${c.name}`, `Contact: ${c.contact}`, `Ship to: ${c.address}`,
  ].join("\n");
  const status = $("#status");
  $("#summary").value = text;
  if (how === "sms") {
    location.href = `sms:${SHOP.phone}?&body=${encodeURIComponent(text)}`;
    status.textContent = "Your messages app should open. Press send to place the order.";
  } else if (how === "mail") {
    location.href = `mailto:${SHOP.email}?subject=${encodeURIComponent("Decal order from " + c.name)}&body=${encodeURIComponent(text)}`;
    status.textContent = "Your email app should open. Press send to place the order.";
  } else {
    $("#summary").hidden = false;
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = "Order copied. Paste it into a message to Noah to place it.";
    } catch {
      $("#summary").select();
      status.textContent = "Copy the text below and send it to Noah to place your order.";
    }
  }
  const links = [...new Set(cart.map((i) => i.product))].filter((k) => SHOP.payLinks[k]?.startsWith("https://"));
  $("#pay").innerHTML = links.length
    ? links.map((k) => `<a class="btn btn-wide" href="${esc(SHOP.payLinks[k])}" target="_blank" rel="noopener">Pay for ${PRODUCTS[k].name} (${cart.filter((i) => i.product === k).reduce((n, i) => n + i.qty, 0)})</a>`).join("")
    : `<p class="fine">No payment yet. Noah will confirm shipping and send you a payment request.</p>`;
});

render();
route();
