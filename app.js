const $ = (s, el = document) => el.querySelector(s);
const SHOP = window.SHOP;
const money = (n) => "$" + n.toFixed(2);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/* Plate outlines are approximations for the on-screen mockup, not cut files. */
const PRODUCTS = {
  ultrabee: {
    name: "Ultra Bee decal",
    blurb: "For the Sur-Ron Ultra Bee.",
    outline: "M69 74 L120 94 L154 95 L155 97 L155 118 L156 120 L159 119 L159 97 L161 95 L194 94 L243 74 L246 74 L248 76 L268 111 L278 123 L292 133 L294 138 L294 140 L281 155 L236 210 L236 214 L237 217 L248 241 L250 243 L254 242 L273 224 L275 224 L272 241 L270 245 L251 265 L249 265 L248 259 L240 231 L228 205 L225 203 L223 203 L178 220 L163 222 L146 222 L136 221 L89 204 L86 206 L84 210 L71 237 L60 265 L58 265 L42 240 L42 221 L48 215 L50 211 L50 204 L47 196 L41 190 L37 187 L14 182 L7 170 L6 166 L10 151 L12 146 L42 115 L67 75 Z",
    numberY: 188, numberSize: 80,
    photo: "assets/ultrabee.webp", size: [963, 643], photoAlt: "Black Ultra Bee decal template reading Design your own, with the Dirt Surfers name",
  },
  odi: {
    name: "ODI decal",
    blurb: "For ODI front ends.",
    outline: "M40 42 L46 43 L52 51 L71 53 L75 48 L80 48 L108 52 L148 54 L181 53 L217 48 L220 48 L225 53 L244 51 L246 50 L251 42 L256 42 L287 72 L294 151 L293 156 L279 196 L276 198 L272 202 L273 207 L276 210 L275 214 L264 243 L259 244 L251 252 L197 294 L168 297 L141 298 L98 293 L41 249 L38 245 L31 243 L20 212 L20 210 L23 207 L24 202 L22 199 L17 196 L6 165 L6 109 L9 70 Z",
    numberY: 222, numberSize: 126,
    photo: "assets/odi-blank.webp", size: [908, 802], photoAlt: "Black ODI decal reading Design your own",
  },
  motocutz: {
    name: "MotoCutz decal",
    blurb: "For MotoCutz front ends.",
    outline: "M31 43 L73 53 L146 68 L212 56 L268 44 L293 148 L258 215 L247 239 L241 264 L237 270 L231 270 L224 265 L219 265 L147 297 L79 264 L74 264 L66 269 L61 268 L58 264 L51 237 L46 224 L7 147 L18 99 L19 99 L19 93 Z",
    numberY: 228, numberSize: 126, stripeY: 96,
    photo: "assets/motocutz-blank.webp", size: [881, 767], photoAlt: "Black MotoCutz decal reading Design your own, with a white stripe across the top",
  },
  lbxfender: {
    name: "LBX rear fender decal",
    blurb: "For the LBX rear fender.",
    outline: "M10 34 L14 34 L17 36 L56 108 L60 113 L65 118 L71 122 L82 126 L110 136 L134 142 L149 144 L165 142 L189 136 L223 125 L235 118 L240 115 L244 108 L282 36 L285 34 L290 34 L293 36 L294 42 L286 67 L277 98 L271 111 L260 125 L250 139 L242 155 L237 172 L226 216 L211 270 L208 277 L206 281 L198 289 L187 295 L170 303 L157 306 L145 306 L130 303 L115 296 L102 288 L95 281 L90 272 L85 255 L74 214 L65 175 L59 157 L51 140 L28 109 L23 98 L14 67 L6 41 L7 36 Z",
    numberY: 241, numberSize: 84,
    photo: "assets/lbx-fender.webp", size: [908, 861], photoAlt: "Black LBX rear fender decal reading Design your own",
  },
  frontnumber: {
    name: "Vented plate decal", logosOnly: true, maxLogos: 3,
    photo: "assets/front-number.webp", size: [920, 910], photoAlt: "Black vented front plate with blue bolts and a silver number 1 decal",
  },
  canes: {
    name: "Canes decal", sport: true,
    photo: "assets/sport-canes.webp", size: [908, 735], photoAlt: "Black decal with an orange and green U, Canes lettering and a number 6",
  },
  bills: {
    name: "Bills decal", sport: true,
    photo: "assets/sport-bills.webp", size: [908, 738], photoAlt: "Black decal with two buffalo logos, BILLS lettering and a number 1",
  },
  vikings: {
    name: "Vikings decal", sport: true,
    photo: "assets/sport-vikings.webp", size: [908, 735], photoAlt: "Black decal with two Vikings heads, SKOL lettering and a number 18",
  },
  chiefs: {
    name: "Chiefs decal", sport: true,
    photo: "assets/sport-chiefs.webp", size: [908, 737], photoAlt: "Black decal with two KC arrowheads, CHIEFS lettering and a number 1",
  },
};

/* ---------- colors ---------- */
const NAMED = {
  red: "#d50000", white: "#ffffff", black: "#111111", blue: "#0047d6",
  yellow: "#ffd600", orange: "#ff6a00", green: "#0f8a2f",
};
const CHIPS = ["red", "white", "black", "blue", "yellow", "orange", "green"];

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
  // sports decals are finished artwork, so the preview is the design itself
  if (p.sport || p.logosOnly) return `<img src="${p.photo}" alt="${p.photoAlt}" width="${p.size[0]}" height="${p.size[1]}">`;
  const base = toColor(o.base || "") || NAMED.black;
  const ink = toColor(o.ink || "") || NAMED.white;
  const number = o.number || "27";
  const size = number.length > 2 ? p.numberSize * 0.76 : p.numberSize;
  const shape = p.outline;
  return `<svg viewBox="0 0 300 340" role="img" aria-label="${esc(`${p.name} preview: number ${number}, ${o.base || "black"} base, ${o.ink || "white"} number, ${o.laminate || "Holographic"} laminate`)}">
    <defs>
      <clipPath id="${id}c"><path d="${shape}"/></clipPath>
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
      ${p.stripeY ? `<rect x="0" y="${p.stripeY}" width="300" height="5" fill="${ink}"/>` : ""}
      ${o.laminate === "Clear" ? "" : `<g class="holo"><rect x="-300" y="-340" width="900" height="1020" fill="url(#${id}h)"/></g>`}
      <text class="plate-num" x="146" y="${p.numberY}" font-size="${size}" text-anchor="middle" fill="${ink}">${esc(number)}</text>
      <g class="glare"><rect x="70" y="-120" width="90" height="580" fill="url(#${id}g)" transform="rotate(24 115 170)"/></g>
    </g>
    <path d="${shape}" fill="none" stroke="#141118" stroke-width="1.5" stroke-linejoin="round"/>
  </svg>`;
}

/* ---------- catalog ---------- */
const card = ([key, p]) => `
  <li><a href="#plate-${key}">
    <span class="art"><img src="${p.photo}" alt="${p.photoAlt}" width="${p.size[0]}" height="${p.size[1]}"></span>
    <span class="kind">${p.sport ? "Sports decal" : "Custom decal"}</span>
    <span class="title">${p.name}</span>
    <span class="row"><span class="cost">${money(SHOP.prices[key])}</span><span class="go">${p.sport ? "Choose" : "Customize"} &rarr;</span></span>
  </a></li>`;
$("#products").innerHTML = Object.entries(PRODUCTS).filter(([, p]) => !p.sport && !p.logosOnly).map(card).join("");
$("#vented-list").innerHTML = Object.entries(PRODUCTS).filter(([, p]) => p.logosOnly).map(card).join("");
$("#sports-list").innerHTML = Object.entries(PRODUCTS).filter(([, p]) => p.sport).map(card).join("");
const contacts = [
  SHOP.phone && `<a href="sms:${esc(SHOP.phone)}">Text ${esc(SHOP.phone)}</a>`,
  SHOP.email && `<a href="mailto:${esc(SHOP.email)}">${esc(SHOP.email)}</a>`,
].filter(Boolean);
if (contacts.length) $("#contact-ways").innerHTML = contacts.join("<br>");
document.title = `${SHOP.name} | Custom e-bike number decals`;

/* ---------- product page ---------- */
const form = $("#order-form");
let current = null;
const values = () => Object.fromEntries(new FormData(form));

function draw() {
  const v = values();
  $("#preview").innerHTML = plateSVG(current, v);
  const fixed = Boolean(PRODUCTS[current].sport || PRODUCTS[current].logosOnly);
  $("#hint").hidden = fixed || v.laminate === "Clear";
  $("#p-price").textContent = money(unitPrice({ product: current, laminate: v.laminate, plate: v.plate }));
  for (const [field, noteId] of [["base", "#m-base"], ["ink", "#m-ink"]]) {
    const unknown = !fixed && v[field].trim().length > 2 && !toColor(v[field]);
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
  if (e.target.id !== "f-logo" && e.target.getAttribute("aria-invalid") === "true") mark(e.target);
  draw();
});
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const bad = [...form.querySelectorAll("[required]")].filter((i) => !i.matches(":disabled") && !mark(i));
  const sport = PRODUCTS[current].sport;
  if (!sport && !checkLogos(true)) bad.push(logoBox);
  if (bad.length) return bad[0].focus();
  cart.push({ ...values(), ...(!sport && { logo: onSheet(logoBox.value).join(", ") }), product: current, qty: 1 });
  save();
  openCart();
});

/* logo options from Noah's sheet: tapping a name adds it to the logo box, tapping again removes it */
const LOGOS = ["Thrill Seekers", "Guts", "TG Built", "Fox", "Monster Energy", "Red Bull", "Alpinestars", "Luna Cycle", "Sur-Ron", "Talaria", "Super73", "EBMX", "EBOX", "Charged Cycle Works", "Rippin Moto", "Frost Customs", "Prickly", "PK!", "TDE", "KKE", "ALR", "SMX", "W9", "4LI", "Milk Racing", "dbk", "FA", "Aspire", "Flow", "EXT", "KYB", "King Shocks", "TRP", "Magura", "Shimano", "Deity", "ProTaper", "FMF", "Dunlop", "Fasthouse", "FIH", "Trimm Supply", "Unmanageable", "Enjoy", "Stussy", "Vans", "Nike", "Louis Vuitton", "Gatorade", "Hooters", "VP Racing", "Raising Cane's", "Chick-fil-A", "McDonald's", "In-N-Out", "Chipotle", "Fortnite"].sort((a, b) => a.localeCompare(b));
const maxLogos = (key = current) => PRODUCTS[key]?.maxLogos || 5;
const logoBox = $("#f-logo"), logoNames = $("#logo-names");
const plain = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
// every name on the sheet, plus the other ways people tend to type some of them
const KNOWN = new Map(LOGOS.map((n) => [plain(n), n]));
Object.entries({
  "Monster Energy": ["monster"], "Fox": ["fox racing"], "TG Built": ["tg"], "Louis Vuitton": ["lv"], "Raising Cane's": ["canes"],
  "Charged Cycle Works": ["charged"], "Rippin Moto": ["rippin"], "Luna Cycle": ["luna"], "King Shocks": ["king"], "PK!": ["pk"],
}).forEach(([name, others]) => others.forEach((o) => KNOWN.set(plain(o), name)));
const chosenLogos = () => logoBox.value.split(",").map((s) => s.trim()).filter(Boolean);
const findLogo = (s) => KNOWN.get(plain(s));
const onSheet = (text, key) => [...new Set(text.split(",").map(findLogo).filter(Boolean))].slice(0, maxLogos(key));

function logoError(message) {
  logoBox.setAttribute("aria-invalid", String(Boolean(message)));
  if ($("#e-logo").textContent !== message) $("#e-logo").textContent = message;
}
// while someone is still typing, the last name is left alone until they finish it
function checkLogos(finished) {
  const list = chosenLogos();
  const typing = !finished && !logoBox.value.trim().endsWith(",") ? list.pop() : null;
  const missing = list.filter((s) => !findLogo(s));
  if (typing && ![...KNOWN.keys()].some((k) => k.startsWith(plain(typing)))) missing.push(typing);
  const count = new Set(chosenLogos().map((s) => findLogo(s) || s)).size;
  logoError(missing.length ? `Logo not available: ${missing.join(", ")}`
    : count > maxLogos() ? `You can pick up to ${maxLogos()} logos.` : "");
  return !missing.length && count <= maxLogos();
}
function markLogos() {
  const chosen = chosenLogos().map(findLogo);
  logoNames.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(chosen.includes(b.textContent))));
}
logoNames.innerHTML = LOGOS.map((n) => `<button type="button" aria-pressed="false">${esc(n)}</button>`).join("");
logoNames.addEventListener("click", (e) => {
  const name = e.target.closest("button")?.textContent;
  if (!name) return;
  const list = chosenLogos();
  const at = list.findIndex((s) => findLogo(s) === name);
  if (at > -1) list.splice(at, 1);
  else if (list.length >= maxLogos()) return logoError(`You can pick up to ${maxLogos()} logos.`);
  else list.push(name);
  logoBox.value = list.join(", ");
  checkLogos(true);
  markLogos();
  draw();
});
logoBox.addEventListener("input", () => { checkLogos(false); markLogos(); });
logoBox.addEventListener("change", () => checkLogos(true));
form.addEventListener("reset", () => setTimeout(() => { logoError(""); markLogos(); }));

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
      // sports decals only ask for the fit and the laminate
      const sport = Boolean(PRODUCTS[key].sport);
      for (const [id, on] of [["#custom-fields", !sport], ["#fit-fields", sport]]) { $(id).hidden = $(id).disabled = !on; }
      const logosOnly = Boolean(PRODUCTS[key].logosOnly);
      for (const [id, on] of [["#number-fields", !logosOnly], ["#color-fields", !logosOnly], ["#plate-choice", logosOnly], ["#laminate-fields", !logosOnly]]) { $(id).hidden = $(id).disabled = !on; }
      $("#logo-limit").textContent = maxLogos();
      $("#h-notes").hidden = sport;
      $("#f-notes").placeholder = sport ? "" : "Tell me where you want the logos";
    }
    $("#p-name").textContent = PRODUCTS[key].name;
    document.title = `${PRODUCTS[key].name} | ${SHOP.name}`;
    draw();
    scrollTo({ top: 0, behavior: "instant" });
    $("#p-name").focus({ preventScroll: true });
  } else if (wasProduct && location.hash) {
    document.title = `${SHOP.name} | Custom e-bike number decals`;
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }
}
addEventListener("hashchange", route);

/* ---------- cart ---------- */
const dialog = $("#cart");
let cart = [];
try {
  const stored = JSON.parse(localStorage.getItem("cart"));
  if (Array.isArray(stored)) cart = stored.filter((i) => Object.hasOwn(PRODUCTS, i?.product)).map((i) => ({ ...i, logo: onSheet(String(i.logo || ""), i.product).join(", ") }));
} catch { /* storage blocked or corrupt: start empty */ }

const unitPrice = (i) => SHOP.prices[i.product] + (i.plate === "With vented plate" ? SHOP.ventedPlateExtra : 0) + (i.laminate === "Holographic" ? SHOP.holographicExtra : 0);
const total = () => cart.reduce((sum, i) => sum + unitPrice(i) * i.qty, 0);
const shipping = () => (cart.some((i) => i.plate === "With vented plate") ? SHOP.plateShipping : SHOP.shipping);
let promoOn = false;
try { promoOn = localStorage.getItem("promo") === SHOP.promo?.code; } catch { /* private mode */ }
// the code never applies to the vented plate decal or the plate sold with it
const EXCLUDED = "Does not apply to vented plates or vented plate decals.";
const promoBase = () => cart.filter((i) => !PRODUCTS[i.product].logosOnly).reduce((sum, i) => sum + unitPrice(i) * i.qty, 0);
const discount = () => (promoOn && SHOP.promo ? Math.round(promoBase() * SHOP.promo.percent) / 100 : 0);
const grandTotal = () => total() - discount() + shipping();
const describe = (i) => [
  ...(PRODUCTS[i.product].sport ? [`Fits ${i.fit}`] : PRODUCTS[i.product].logosOnly ? [i.plate] : [`Number ${i.number}`, `${i.base} base`, `${i.ink} number`]),
  i.laminate && `${i.laminate} laminate`,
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
  $("#subtotal").textContent = money(total());
  $("#shipping").textContent = money(shipping());
  $("#discount-row").hidden = !discount();
  $("#discount").textContent = discount() ? `−${money(discount())}` : "";
  $("#promo-note").textContent = !promoOn || !SHOP.promo ? ""
    : discount() ? `${SHOP.promo.code} applied: ${SHOP.promo.percent}% off. ${EXCLUDED}` : `${SHOP.promo.code} takes nothing off this cart. ${EXCLUDED}`;
  if (promoOn) $("#c-promo").value = SHOP.promo.code;
  $("#total").textContent = money(grandTotal());
  $("#lines").innerHTML = cart.map((i, n) => `
    <li>
      <span class="thumb">${plateSVG(i.product, i)}</span>
      <div>
        <b>${PRODUCTS[i.product].name}</b>
        <p>${esc(describe(i))}</p>
        <div class="qty">
          <button type="button" data-n="${n}" data-d="-1" aria-label="One fewer ${PRODUCTS[i.product].name}">−</button>
          <span>${i.qty}</span>
          <button type="button" data-n="${n}" data-d="1" aria-label="One more ${PRODUCTS[i.product].name}">+</button>
          <button type="button" class="link" data-n="${n}" data-d="0" aria-label="Remove ${PRODUCTS[i.product].name}">Remove</button>
        </div>
      </div>
      <span class="line-cost">${money(unitPrice(i) * i.qty)}</span>
    </li>`).join("");
  $("#status").textContent = "";
  $("#done").hidden = true;
  $("#summary").hidden = true;
}
$("#lines").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const n = +b.dataset.n, d = +b.dataset.d;
  cart[n].qty = d ? Math.min(20, cart[n].qty + d) : 0;
  if (cart[n].qty < 1) cart.splice(n, 1);
  save();
  const next = $(`#lines button[data-n="${n}"][data-d="${d}"]`) || $("#lines button") || $("#close-cart");
  next.focus();
});

function openCart() { if (!dialog.open) dialog.showModal(); }
$("#open-cart").addEventListener("click", openCart);
$("#close-cart").addEventListener("click", () => dialog.close());
$("#empty a").addEventListener("click", () => dialog.close());
if (!("closedBy" in HTMLDialogElement.prototype)) {
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
}

/* ---------- sending the order ---------- */
// Web3Forms emails the order to the address the access key belongs to, so there is no server to run.
const checkout = $("#checkout"), contact = $("#c-contact"), sendButton = $("#send");
const isPhone = (v) => /^[\d\s()+.-]+$/.test(v) && v.replace(/\D/g, "").length >= 10;
contact.addEventListener("input", () => contact.removeAttribute("aria-invalid"));

const promoBox = $("#c-promo");
function setPromo(on) {
  promoOn = on;
  try { on ? localStorage.setItem("promo", SHOP.promo.code) : localStorage.removeItem("promo"); } catch { /* private mode */ }
  render();
}
function applyPromo() {
  const typed = promoBox.value.trim().toUpperCase();
  const good = Boolean(typed) && typed === SHOP.promo?.code;
  setPromo(good);
  if (typed && !good) $("#promo-note").textContent = "That code is not valid.";
}
$("#apply-promo").addEventListener("click", applyPromo);
// Enter in the code box applies the code; it must not send the order
promoBox.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); applyPromo(); } });

checkout.addEventListener("submit", async (e) => {
  e.preventDefault();
  const c = Object.fromEntries(new FormData(checkout));
  const reach = c.contact.trim();
  if (!isPhone(reach)) {
    contact.setAttribute("aria-invalid", "true");
    return contact.focus();
  }
  if (promoBox.value.trim()) applyPromo();
  const order = cart.map((i) => `${i.qty} x ${PRODUCTS[i.product].name} (${money(unitPrice(i))} each): ${describe(i)}`).join("\n");
  const status = $("#status");
  status.textContent = "";
  $("#summary").hidden = true;
  sendButton.disabled = true;
  sendButton.textContent = "Sending...";
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      signal: AbortSignal.timeout(20000),
      body: JSON.stringify({
        access_key: SHOP.orderKey,
        subject: `New decal order from ${c.name}`,
        from_name: SHOP.name,
        botcheck: c.botcheck || "",
        Name: c.name,
        Phone: reach,
        "Shipping address": c.address || "Not given yet",
        "US address": "Confirmed by customer",
        Order: order,
        Subtotal: money(total()),
        ...(discount() && { Promo: `${SHOP.promo.code} (−${money(discount())})` }),
        Shipping: money(shipping()),
        Total: money(grandTotal()),
      }),
    });
    const data = await res.json();
    if (!res.ok || data.success !== true) throw new Error(data.message);
    cart = [];
    checkout.reset();
    setPromo(false);
    save();
    $("#empty").hidden = true;
    $("#done").hidden = false;
    $("#done").textContent = `Order sent. Noah will contact you at ${reach} about payment.`;
    $("#done").focus();
  } catch {
    // keep the cart, and give another way to get the order to Noah
    $("#summary").value = `${order}${discount() ? `\nPromo ${SHOP.promo.code}: −${money(discount())}` : ""}\nShipping: ${money(shipping())}\nTotal: ${money(grandTotal())}\nName: ${c.name}\nPhone: ${reach}\nShip to: ${c.address}`;
    $("#summary").hidden = false;
    // a ready-written email from the customer's own app works even when the form service is down
    const mail = `mailto:${SHOP.email}?subject=${encodeURIComponent("Decal order from " + c.name)}&body=${encodeURIComponent($("#summary").value)}`;
    status.innerHTML = `Our order form is not responding. Your cart is saved. Tap below to email your order instead, then press Send in your email app.<a class="btn btn-wide" href="${esc(mail)}">Email my order</a>`;
  } finally {
    sendButton.disabled = false;
    sendButton.textContent = "Send my order";
  }
});

if (SHOP.reviews?.length) {
  $("#reviews").innerHTML = SHOP.reviews.map((r) => `<li><blockquote><p>${esc(r.quote)}</p><footer>${esc(r.name)}</footer></blockquote></li>`).join("");
  $("#reviews").hidden = false;
  $("#no-reviews").hidden = true;
}

render();
route();

/* ---------- sale popup ---------- */
const pop = $("#promo-pop");
// a few seconds of bursts on a canvas behind the popup text, then it stops on its own
function fireworks(canvas) {
  const ctx = canvas.getContext("2d"), w = (canvas.width = canvas.clientWidth), h = (canvas.height = canvas.clientHeight);
  const colors = ["#ffd600", "#ff4fd8", "#4cc3ff", "#4dffb8", "#ff6a00"];
  let bits = [], start, last = -1000;
  requestAnimationFrame(function frame(now) {
    start ??= now;
    if (!pop.open) return;
    if (now - start < 3600 && now - last > 420) {
      last = now;
      const x = w * (0.12 + Math.random() * 0.76), y = h * (0.08 + Math.random() * 0.5), color = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < 44; i++) {
        const a = (i / 44) * Math.PI * 2, v = 1 + Math.random() * 2.4;
        bits.push({ x, y, dx: Math.cos(a) * v, dy: Math.sin(a) * v, life: 1, color });
      }
    }
    ctx.clearRect(0, 0, w, h);
    bits = bits.filter((b) => b.life > 0);
    for (const b of bits) {
      b.x += b.dx; b.y += b.dy; b.dy += 0.035; b.life -= 0.016;
      ctx.globalAlpha = Math.max(0, b.life);
      ctx.fillStyle = b.color;
      ctx.beginPath(); ctx.arc(b.x, b.y, 2.2, 0, Math.PI * 2); ctx.fill();
    }
    if (bits.length || now - start < 3600) requestAnimationFrame(frame);
  });
}
let seen = false;
try { seen = sessionStorage.getItem("promoSeen") === "1"; } catch { /* private mode */ }
// once per visit, and not to someone who already has the code applied
if (SHOP.promo && !seen && !promoOn) {
  $("#pop-percent").textContent = SHOP.promo.percent;
  $("#pop-code").textContent = SHOP.promo.code;
  pop.showModal();
  try { sessionStorage.setItem("promoSeen", "1"); } catch { /* private mode */ }
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) fireworks($("#fireworks"));
}
$("#pop-close").addEventListener("click", () => pop.close());
$("#pop-use").addEventListener("click", () => { setPromo(true); pop.close(); });
if (!("closedBy" in HTMLDialogElement.prototype)) {
  pop.addEventListener("click", (e) => { if (e.target === pop) pop.close(); });
}
