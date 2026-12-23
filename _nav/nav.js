/*
 * Навігатор репо: бокове меню зліва, яке будується з _nav/tree.js.
 *
 * Підключення на сторінці (шляхи відносно цієї сторінки):
 *   <body data-root="../">            — де корінь репо відносно сторінки ("./" для кореня)
 *   <link rel="stylesheet" href="../_nav/nav.css">
 *   <script src="../_nav/tree.js" defer></script>
 *   <script src="../_nav/nav.js" defer></script>
 *
 * Працює і з диска (file://), і на GitHub Pages: усі посилання будуються від data-root.
 */
(function () {
  "use strict";

  function normalize(path) {
    path = path.split("#")[0].split("?")[0];
    if (path === "" || path.endsWith("/")) path += "index.html";
    return decodeURIComponent(path);
  }

  function build() {
    var body = document.body;
    var tree = window.NAV_TREE || [];
    var root = body.getAttribute("data-root") || "./";
    var rootUrl = new URL(root, location.href);
    var current = normalize(location.href);

    function href(path) {
      return new URL(path, rootUrl).href;
    }

    function isCurrent(path) {
      return normalize(href(path)) === current;
    }

    function pageList(pages, depth) {
      var ul = document.createElement("ul");
      ul.className = "hbnav-list";
      pages.forEach(function (page) {
        var li = document.createElement("li");
        if (page.section) {
          var label = document.createElement("span");
          label.className = "hbnav-section";
          label.textContent = page.section;
          li.appendChild(label);
          var sub = pageList(page.pages || [], depth + 1);
          sub.setAttribute("aria-label", page.section);
          li.appendChild(sub);
          ul.appendChild(li);
          return;
        }
        var a = document.createElement("a");
        a.className = "hbnav-link";
        a.href = href(page.path);
        a.textContent = page.title;
        a.style.setProperty("--hbnav-depth", depth);
        if (isCurrent(page.path)) a.setAttribute("aria-current", "page");
        li.appendChild(a);
        if (page.pages && page.pages.length) li.appendChild(pageList(page.pages, depth + 1));
        ul.appendChild(li);
      });
      return ul;
    }

    var nav = document.createElement("nav");
    nav.className = "hbnav";
    nav.setAttribute("aria-label", "Навігатор репо");

    var title = document.createElement("a");
    title.className = "hbnav-title";
    title.href = href("index.html");
    title.setAttribute("aria-label", "HobbyBoard · репо, на старт");
    var mark = document.createElement("span");
    mark.className = "hbnav-mark";
    mark.setAttribute("aria-hidden", "true");
    mark.textContent = "HB";
    var brand = document.createElement("span");
    var brandT = document.createElement("span");
    brandT.className = "hbnav-brand-t";
    brandT.textContent = "HobbyBoard";
    var brandS = document.createElement("span");
    brandS.className = "hbnav-brand-s";
    brandS.textContent = "репо";
    brand.appendChild(brandT);
    brand.appendChild(brandS);
    title.appendChild(mark);
    title.appendChild(brand);
    nav.appendChild(title);

    tree.forEach(function (item) {
      if (item.branch) {
        var section = document.createElement("section");
        section.className = "hbnav-branch";
        var h = document.createElement("h2");
        h.className = "hbnav-branch-title";
        h.textContent = item.branch;
        section.appendChild(h);
        section.appendChild(pageList(item.pages || [], 0));
        nav.appendChild(section);
      } else {
        nav.appendChild(pageList([item], 0));
      }
    });

    body.insertBefore(nav, body.firstChild);
    document.documentElement.classList.add("hbnav-on");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
