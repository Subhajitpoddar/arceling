/* ==========================================================================
   ARCELING INTERIORS
   Motion layer — GSAP + ScrollTrigger
   --------------------------------------------------------------------------
   Every effect is progressive enhancement. If GSAP fails to load, or the
   visitor asks for reduced motion, the site remains fully readable.
   ========================================================================== */

(function () {
  "use strict";

  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce) {
    root.classList.add("reduce-motion");
    root.classList.add("no-gsap");
    return;
  }

  if (!window.gsap || !window.ScrollTrigger) {
    root.classList.add("no-gsap");
    return;
  }

  var gsap = window.gsap;
  var ScrollTrigger = window.ScrollTrigger;

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  function afterImages(callback) {
    if (document.readyState === "complete") {
      callback();
      return;
    }
    window.addEventListener("load", callback, { once: true });
    window.setTimeout(callback, 2200);
  }

  var heroPlayed = false;

  function heroIntro() {
    if (heroPlayed) return;
    var spans = gsap.utils.toArray(".hero-title .line > span");
    if (!spans.length) return;
    heroPlayed = true;

    var timeline = gsap.timeline({ delay: 0.28 });

    // The CSS start state is translateY(112%). GSAP reads that as a pixel
    // y offset, so animate `y` back to 0 rather than setting yPercent.
    timeline
      .to(
        spans,
        { y: 0, duration: 1.25, stagger: 0.085, ease: "power4.out" }
      )
      .fromTo(
        ".hero-kicker",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        0.2
      )
      .fromTo(
        ".hero-slider-bar",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.85, ease: "power3.out" },
        0.58
      )
      .fromTo(
        ".hero-bottom > *",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.09, ease: "power3.out" },
        0.7
      )
      .fromTo(
        ".hero-slides",
        { scale: 1.07 },
        { scale: 1, duration: 2.4, ease: "power2.out" },
        0
      )
      .fromTo(
        ".hero-rail",
        { opacity: 0, x: 14 },
        { opacity: 1, x: 0, duration: 0.9, ease: "power2.out" },
        1.05
      );
  }

  function revealSections() {
    var items = gsap.utils.toArray("[data-reveal]");
    if (!items.length) return;

    items.forEach(function (item) {
      gsap.from(item, {
        y: 42,
        opacity: 0,
        duration: 1.05,
        ease: "power3.out",
        scrollTrigger: {
          trigger: item,
          start: "top 88%",
          once: true
        }
      });
    });
  }

  function imageReveals() {
    gsap.utils.toArray(".project-media").forEach(function (media) {
      gsap.from(media, {
        clipPath: "inset(0 0 100% 0)",
        duration: 1.15,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: media,
          start: "top 88%",
          once: true
        }
      });
    });

    gsap.utils.toArray("[data-clip-reveal]").forEach(function (media) {
      gsap.from(media, {
        clipPath: "inset(0 100% 0 0)",
        duration: 1.25,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: media,
          start: "top 86%",
          once: true
        }
      });
    });
  }

  function parallax() {
    gsap.utils.toArray("[data-parallax]").forEach(function (element) {
      var amount = parseFloat(element.getAttribute("data-parallax")) || 8;
      var image = element.querySelector("img") || element;

      gsap.fromTo(
        image,
        { yPercent: -amount, scale: 1.12 },
        {
          yPercent: amount,
          scale: 1.12,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );
    });
  }

  function counters() {
    gsap.utils.toArray("[data-counter]").forEach(function (node) {
      var target = Number(node.getAttribute("data-counter"));
      if (isNaN(target)) return;
      var value = { current: 0 };

      gsap.to(value, {
        current: target,
        duration: 1.9,
        ease: "power2.out",
        scrollTrigger: {
          trigger: node,
          start: "top 90%",
          once: true
        },
        onUpdate: function () {
          node.textContent = String(Math.round(value.current));
        }
      });
    });
  }

  function processLine() {
    var progress = document.querySelector(".process-progress");
    var track = document.querySelector(".process-track");
    if (!progress || !track) return;

    gsap.to(progress, {
      scaleX: 1,
      scaleY: 1,
      ease: "none",
      scrollTrigger: {
        trigger: track,
        start: "top 78%",
        end: "bottom 72%",
        scrub: 0.4
      }
    });
  }

  function footerDrift() {
    var mark = document.querySelector(".footer-wordmark");
    if (!mark) return;

    gsap.fromTo(
      mark,
      { xPercent: -1.5 },
      {
        xPercent: 1.5,
        ease: "none",
        scrollTrigger: {
          trigger: ".site-footer",
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      }
    );
  }

  function magneticElements() {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    gsap.utils.toArray("[data-magnetic]").forEach(function (element) {
      var strength = parseFloat(element.getAttribute("data-magnetic")) || 0.22;

      element.addEventListener("pointermove", function (event) {
        var bounds = element.getBoundingClientRect();
        var x = (event.clientX - bounds.left - bounds.width / 2) * strength;
        var y = (event.clientY - bounds.top - bounds.height / 2) * strength;
        gsap.to(element, { x: x, y: y, duration: 0.45, ease: "power3.out" });
      });

      element.addEventListener("pointerleave", function () {
        gsap.to(element, { x: 0, y: 0, duration: 0.65, ease: "power3.out" });
      });
    });
  }

  function processReveal() {
    gsap.utils.toArray(".process-step").forEach(function (step, index) {
      gsap.from(step, {
        opacity: 0,
        y: 24,
        duration: 0.8,
        delay: index * 0.06,
        ease: "power2.out",
        scrollTrigger: {
          trigger: step,
          start: "top 88%",
          once: true
        }
      });
    });
  }

  function boot() {
    heroIntro();
    revealSections();
    imageReveals();
    parallax();
    counters();
    processLine();
    footerDrift();
    magneticElements();
    processReveal();

    afterImages(function () {
      ScrollTrigger.refresh();
    });
  }

  // Do not wait for window.load here. Fonts, a CDN request or a lazy image
  // should never be able to hold the entrance animation hostage.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
