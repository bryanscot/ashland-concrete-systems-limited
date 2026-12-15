/* Reusable WhatsApp helpers. Nothing is sent automatically:
   the customer must press Send inside WhatsApp. */
(function () {
  const C = window.ASHLAND_CONFIG;

  function cat(p) { return (window.ASHLAND_CATEGORIES || []).find(function (c) { return c.id === p.category; }) || {}; }
  function dimLabels(p) { return cat(p).dimLabels || ["Length", "Width", "Height"]; }
  function dimKeys(p) { return cat(p).dimKeys || ["l", "w", "h"]; }
  function dimVal(p, k) { return p.dims[k] == null ? "TBC" : p.dims[k]; }
  function formatDims(p) {
    const d = p.dims, L = cat(p).dimLabels;
    if (!L) {
      const v = [d.l, d.w, d.h];
      return v.every(function (x) { return x == null; }) ? "" : v.map(function (x) { return x == null ? "TBC" : x; }).join(" × ") + " mm";
    }
    return dimKeys(p).map(function (k, i) {
      return d[k] == null ? null : d[k] + " mm " + L[i].toLowerCase();
    }).filter(Boolean).join(" × ");
  }
  function productLabel(p) {
    const s = formatDims(p);
    return s ? p.name + " (" + s + ")" : p.name;
  }
  function whatsappLink(message) {
    return "https://wa.me/" + C.whatsappNumber + "?text=" + encodeURIComponent(message);
  }
  const greeting = "Hello " + C.companyName + ", ";

  function generalMessage() {
    return greeting + "I would like to enquire about your concrete products and request a quotation.";
  }
  function productMessage(p) {
    return greeting + "I am interested in " + productLabel(p) +
      ". Kindly provide your current price, availability, and quotation details.";
  }
  function multiProductMessage(items) {
    // items: [{ product, quantity }]
    const lines = items.map(function (it, i) {
      return (i + 1) + ". " + productLabel(it.product) + (it.quantity ? " — quantity: " + it.quantity : "");
    });
    return greeting + "I would like a quotation for the following products:\n" + lines.join("\n") +
      "\nKindly provide your current prices and availability.";
  }
  function formMessage(d, listItems) {
    const out = [greeting + "I would like to request a quotation.", ""];
    out.push("Name: " + d.name);
    out.push("Phone: " + d.phone);
    if (d.product) out.push("Product of interest: " + d.product);
    if (listItems && listItems.length) {
      out.push("Products on my quote list:");
      listItems.forEach(function (it, i) {
        out.push("  " + (i + 1) + ". " + productLabel(it.product) + (it.quantity ? " — quantity: " + it.quantity : ""));
      });
    }
    if (d.quantity) out.push("Quantity required: " + d.quantity);
    if (d.location) out.push("Project location: " + d.location);
    if (d.message) out.push("Additional details: " + d.message);
    return out.join("\n");
  }

  /* Map helpers: use the verified pin when coordinates exist, otherwise fall back to a text search */
  function hasPin() { const g = C.geo || {}; return typeof g.lat === "number" && typeof g.lng === "number"; }
  function mapLink() {
    if (C.mapShareUrl) return C.mapShareUrl;
    if (hasPin()) return "https://www.google.com/maps/search/?api=1&query=" + C.geo.lat + "," + C.geo.lng;
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(C.mapQuery);
  }
  function directionsLink() {
    return hasPin() ? "https://www.google.com/maps/dir/?api=1&destination=" + C.geo.lat + "," + C.geo.lng : "";
  }

  window.AshlandWA = { formatDims, dimLabels, dimKeys, dimVal, productLabel, whatsappLink, generalMessage, productMessage, multiProductMessage, formMessage, hasPin, mapLink, directionsLink };
})();
