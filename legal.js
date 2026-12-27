// shows whatever contact details are set in config.js
const ways = [
  window.SHOP.phone && ["sms:" + window.SHOP.phone, "Text " + window.SHOP.phone],
  window.SHOP.email && ["mailto:" + window.SHOP.email, window.SHOP.email],
].filter(Boolean);
if (ways.length) {
  const box = document.querySelector("#contact-ways");
  box.textContent = "";
  for (const [href, label] of ways) {
    const a = Object.assign(document.createElement("a"), { href, textContent: label });
    box.append(a, document.createElement("br"));
  }
}
