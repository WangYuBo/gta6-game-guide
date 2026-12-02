/* Leonida Field Guide — small progressive enhancements, no dependencies. */
(function () {
  "use strict";

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  if (toggle && nav) {
    var closeNav = function () {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    };

    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      nav.classList.toggle("is-open", !isOpen);
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        closeNav();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav();
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (
        nav.classList.contains("is-open") &&
        !nav.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        closeNav();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 800) {
        closeNav();
      }
    });
  }

  var moneyCheck = document.querySelector("[data-money-check]");
  if (moneyCheck) {
    var openedMoneyCheck = false;
    var recordedOpening = false;
    var recordMoneyCheck = function () {
      if (openedMoneyCheck && !recordedOpening && typeof window.umami?.track === "function") {
        recordedOpening = true;
        window.umami.track("chapter-money-check-opened");
      }
    };

    moneyCheck.querySelectorAll("details").forEach(function (option) {
      option.addEventListener("toggle", function () {
        if (option.open) {
          openedMoneyCheck = true;
          recordMoneyCheck();
        }
      });
    });

    var analyticsScript = document.querySelector('script[data-website-id]');
    if (analyticsScript) {
      analyticsScript.addEventListener("load", recordMoneyCheck);
    }
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealItems = document.querySelectorAll("[data-reveal]");

  if (!reduceMotion && "IntersectionObserver" in window && revealItems.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach(function (item) {
      item.classList.add("reveal");
      observer.observe(item);
    });
  }
})();
