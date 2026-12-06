(function () {
  function pageSrc() {
    try {
      return (new URLSearchParams(window.location.search).get("src") || "").trim();
    } catch (err) {
      return "";
    }
  }

  function httpsUrl(value) {
    try {
      var url = new URL(value);
      if (url.protocol !== "https:") return null;
      return url;
    } catch (err) {
      return null;
    }
  }

  function withSrc(href, src) {
    if (!src) return href;
    var url = new URL(href, window.location.href);
    if (!url.searchParams.has("src")) url.searchParams.set("src", src);
    if (/^https?:\/\//i.test(href)) return url.toString();
    var file = url.pathname.split("/").filter(Boolean).pop() || "index.html";
    return file + url.search + url.hash;
  }

  function labelFor(url) {
    if (url.hostname === "testflight.apple.com") return "join the testflight";
    return "get cloth on the app store";
  }

  function apply() {
    var src = pageSrc();
    var raw = typeof window.CLOTH_STORE_URL === "string" ? window.CLOTH_STORE_URL.trim() : "";
    var store = raw ? httpsUrl(raw) : null;
    var anchors = document.querySelectorAll("a[href]");
    var stores;
    var i;

    for (i = 0; i < anchors.length; i++) {
      var anchor = anchors[i];
      var href;
      if (anchor.hasAttribute("data-store")) continue;
      href = anchor.getAttribute("href");
      if (!href || href.charAt(0) === "#") continue;
      if (/^[a-z][a-z0-9+.-]*:/i.test(href)) continue;
      anchor.setAttribute("href", withSrc(href, src));
    }

    stores = document.querySelectorAll("[data-store]");
    for (i = 0; i < stores.length; i++) {
      var link = stores[i];
      var box = link.parentNode;
      var placeholder = box.querySelector("[data-store-placeholder]");
      var note = box.querySelector("[data-store-note]");
      if (!store) {
        link.hidden = true;
        link.removeAttribute("href");
        if (placeholder) placeholder.hidden = false;
        if (note) note.hidden = false;
        continue;
      }
      link.href = withSrc(store.toString(), src);
      link.textContent = labelFor(store);
      link.hidden = false;
      if (placeholder) placeholder.hidden = true;
      if (note) note.hidden = true;
    }
  }

  window.CLOTH_APPLY_LINKS = apply;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", apply);
  } else {
    apply();
  }
})();
