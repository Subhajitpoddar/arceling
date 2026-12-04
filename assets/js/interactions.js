/* ==========================================================================
   BLUEBELL INTERIORS
   Interaction layer — cursor, page transitions, small UI details.
   ========================================================================== */

(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;

  /* ------------------------------------------------------------------
     Custom cursor
     ------------------------------------------------------------------ */
  function initCursor() {
    if (!finePointer || reduce) return;

    var dot = document.createElement("div");
    var follower = document.createElement("div");
    dot.className = "cursor";
    follower.className = "cursor-follower";
    dot.setAttribute("aria-hidden", "true");
    follower.setAttribute("aria-hidden", "true");
    document.body.appendChild(dot);
    document.body.appendChild(follower);

    var active = false;
    var pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    var ring = { x: pointer.x, y: pointer.y };
    var frame = null;

    function render() {
      ring.x += (pointer.x - ring.x) * 0.16;
      ring.y += (pointer.y - ring.y) * 0.16;
      dot.style.transform = "translate(" + pointer.x + "px, " + pointer.y + "px) translate(-50%, -50%)";
      follower.style.transform = "translate(" + ring.x + "px, " + ring.y + "px) translate(-50%, -50%)";
      frame = window.requestAnimationFrame(render);
    }

    document.addEventListener("pointermove", function (event) {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      if (!active) {
        active = true;
        ring.x = pointer.x;
        ring.y = pointer.y;
        document.body.classList.add("has-custom-cursor");
      }
    }, { passive: true });

    document.addEventListener("mouseleave", function () {
      dot.style.opacity = "0";
      follower.style.opacity = "0";
    });

    document.addEventListener("mouseenter", function () {
      dot.style.opacity = "";
      follower.style.opacity = "";
    });

    document.addEventListener("mouseover", function (event) {
      var target = event.target.closest("a, button, [data-cursor]");
      if (!target) return;
      dot.classList.add("is-hover");
      follower.classList.add("is-hover");
    });

    document.addEventListener("mouseout", function (event) {
      var target = event.target.closest("a, button, [data-cursor]");
      if (!target) return;
      var related = event.relatedTarget && event.relatedTarget.closest ? event.relatedTarget.closest("a, button, [data-cursor]") : null;
      if (related === target) return;
      dot.classList.remove("is-hover");
      follower.classList.remove("is-hover");
    });

    render();

    window.addEventListener("pagehide", function () {
      if (frame) window.cancelAnimationFrame(frame);
    }, { once: true });
  }

  /* ------------------------------------------------------------------
     Soft page transitions
     ------------------------------------------------------------------ */
  function initPageTransitions() {
    if (reduce) return;

    var body = document.body;
    var transition = document.querySelector(".page-transition");

    window.addEventListener("pageshow", function () {
      body.classList.remove("is-leaving");
      body.classList.add("is-loaded");
    });

    document.addEventListener("click", function (event) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      var link = event.target.closest("a[href]");
      if (!link) return;
      if (link.target && link.target !== "_self") return;
      if (link.hasAttribute("download")) return;
      if (link.getAttribute("href").charAt(0) === "#") return;
      if (link.href.indexOf("mailto:") === 0 || link.href.indexOf("tel:") === 0) return;

      var url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search && url.hash) return;
      if (url.href === window.location.href) return;

      event.preventDefault();
      body.classList.add("is-leaving");
      if (transition) transition.setAttribute("aria-hidden", "true");

      window.setTimeout(function () {
        window.location.href = url.href;
      }, 430);
    });

    body.classList.add("is-loaded");
  }

  /* ------------------------------------------------------------------
     Small niceties
     ------------------------------------------------------------------ */
  function initCurrentYearFallback() {
    // main.js handles data-year. This fallback keeps the footer correct if
    // content rendering is unavailable.
    var nodes = document.querySelectorAll("[data-year]");
    if (!nodes.length) return;
    nodes.forEach(function (node) {
      if (!node.textContent.trim()) node.textContent = new Date().getFullYear();
    });
  }

  function initExternalLinks() {
    var links = document.querySelectorAll('a[href^="http"]');
    links.forEach(function (link) {
      var url;
      try {
        url = new URL(link.href, window.location.href);
      } catch (error) {
        return;
      }
      if (url.origin === window.location.origin) return;
      link.setAttribute("rel", "noopener noreferrer");
      if (!link.target) link.target = "_blank";
    });
  }

  function init() {
    initCursor();
    initPageTransitions();
    initCurrentYearFallback();
    initExternalLinks();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
