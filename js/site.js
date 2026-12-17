/* Store URLs stay empty until the apps are listed. Empty means the button is not a link. */
window.NONO_STORE_URLS = {
  appStore: "",
  googlePlay: ""
};

(function () {
  var menuBtn = document.querySelector("[data-menu]");
  var nav = document.querySelector("[data-nav]");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var urls = window.NONO_STORE_URLS || {};
  document.querySelectorAll("[data-store]").forEach(function (node) {
    var key = node.getAttribute("data-store");
    var href = urls[key];
    if (!href) return;
    var link = document.createElement("a");
    link.className = node.className;
    link.href = href;
    link.rel = "noopener noreferrer";
    link.target = "_blank";
    link.innerHTML = node.innerHTML;
    node.replaceWith(link);
  });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.documentElement.classList.add("motion");
  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || !items.length) {
    items.forEach(function (item) { item.classList.add("is-in"); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  items.forEach(function (item) { observer.observe(item); });
})();
