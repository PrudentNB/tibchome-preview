/* Trinity Independent Baptist Church - main.js
   Mobile menu toggle and dropdown handling. Plain JavaScript, no libraries. */

(function () {
  "use strict";

  var navToggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Dropdown: click toggles (helps touch screens); hover is handled in CSS.
  var submenuToggles = document.querySelectorAll(".submenu-toggle");
  for (var i = 0; i < submenuToggles.length; i++) {
    submenuToggles[i].addEventListener("click", function (event) {
      var parent = event.currentTarget.parentNode;
      var open = parent.classList.toggle("open");
      event.currentTarget.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Close an open dropdown when clicking elsewhere.
  document.addEventListener("click", function (event) {
    var openItems = document.querySelectorAll(".has-submenu.open");
    for (var j = 0; j < openItems.length; j++) {
      if (!openItems[j].contains(event.target)) {
        openItems[j].classList.remove("open");
        var btn = openItems[j].querySelector(".submenu-toggle");
        if (btn) {
          btn.setAttribute("aria-expanded", "false");
        }
      }
    }
  });
})();
