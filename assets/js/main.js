/* ==========================================================================
   ARCELING INTERIORS
   Content rendering, navigation, filters, sliders and form behaviour.
   Depends on assets/js/data.js (window.ARCELING).
   ========================================================================== */

(function () {
  "use strict";

  var DATA = window.ARCELING;
  if (!DATA) return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (selector, context) {
    return (context || document).querySelector(selector);
  };
  var $$ = function (selector, context) {
    return Array.prototype.slice.call((context || document).querySelectorAll(selector));
  };

  var ICONS = {
    arrow: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 15L15 5M7 5h8v8"/></svg>',
    arrowLeft: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M15 10H5m5-5-5 5 5 5"/></svg>',
    arrowRight: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10h10m-5-5 5 5-5 5"/></svg>',
    arrowUp: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 16V4m-5 5 5-5 5 5"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.28-1.38a9.87 9.87 0 0 0 4.76 1.21h.01c5.46 0 9.9-4.45 9.9-9.91C21.95 6.45 17.5 2 12.04 2Zm5.8 14.13c-.24.68-1.4 1.31-1.93 1.36-.53.05-1.02.24-3.45-.72-2.93-1.15-4.76-4.18-4.9-4.38-.14-.19-1.17-1.56-1.17-2.98 0-1.42.75-2.12 1.02-2.41.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.14.07.14.12.31.02.5-.1.19-.15.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.29-.12.58.17.29.75 1.24 1.61 2.01 1.11.99 2.05 1.3 2.34 1.45.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.66-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.37Z"/></svg>',
    instagram: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="3" width="14" height="14" rx="4"/><circle cx="10" cy="10" r="3.2"/><circle cx="14.4" cy="5.6" r=".7" fill="currentColor" stroke="none"/></svg>',
    pinterest: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M8.2 17.5c.4-1.2.6-2.2.8-3l1-4s-.3-.6-.3-1.5c0-1.4.8-2.4 1.8-2.4.8 0 1.2.6 1.2 1.4 0 .9-.6 2.2-.9 3.4-.2.9.5 1.7 1.4 1.7 1.7 0 3-1.8 3-4.3 0-2.3-1.6-3.9-4-3.9-2.7 0-4.3 2-4.3 4.2 0 .8.3 1.6.7 2.1.1.1.1.2.1.3l-.3 1.1c0 .2-.2.3-.4.2-1.2-.6-2-2.4-2-3.9 0-3.2 2.3-6.1 6.7-6.1 3.5 0 6.2 2.5 6.2 5.9 0 3.6-2.2 6.4-5.4 6.4-1.1 0-2.1-.6-2.4-1.2l-.7 2.7c-.2.9-.7 2-1.1 2.7"/></svg>',
    linkedin: '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="3" width="14" height="14" rx="1"/><path d="M6.2 8.1v6.2M6.2 5.8v.1M9.3 14.3V8.1m0 2.2c.4-.9 1.1-1.4 2-1.4 1.4 0 2.2.9 2.2 2.6v2.8"/></svg>'
  };

  function escapeHTML(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function currentPage() {
    var file = window.location.pathname.split("/").pop() || "index.html";
    if (file === "project-details.html") return "projects.html";
    return file;
  }

  function setActiveNav() {
    var page = currentPage();
    $$(".nav-link").forEach(function (link) {
      var href = (link.getAttribute("href") || "").split("#")[0].split("?")[0];
      if (!href) return;
      if (href === page || (page === "" && href === "index.html")) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  function setYear() {
    $$("[data-year]").forEach(function (node) {
      node.textContent = new Date().getFullYear();
    });
  }

  function initSiteLinks() {
    var site = DATA.site;
    if (!site) return;

    $$("[data-site-email]").forEach(function (node) {
      node.setAttribute("href", "mailto:" + site.email);
      node.textContent = site.email;
    });

    $$("[data-site-phone]").forEach(function (node) {
      node.setAttribute("href", "tel:" + site.phoneHref);
      node.textContent = site.phone;
    });

    $$("[data-site-whatsapp]").forEach(function (node) {
      var message = "Hello " + site.legalName + ", I'd like to discuss a project.";
      node.setAttribute("href", "https://wa.me/" + site.whatsapp + "?text=" + encodeURIComponent(message));
    });
  }

  /* ------------------------------------------------------------------
     Projects
     ------------------------------------------------------------------ */
  function projectCard(project, index, eager) {
    var size = project.size || "small";
    var href = "project-details.html?id=" + encodeURIComponent(project.id);
    return (
      '<article class="project-card project-card--' + size + '" data-category="' + escapeHTML(project.category) + '" data-project-card>' +
        '<div class="project-media">' +
          '<img src="' + escapeHTML(project.image) + '" alt="' + escapeHTML(project.alt) + '" width="1600" height="1200" loading="' + (eager ? "eager" : "lazy") + '" decoding="async">' +
          '<a class="project-media__link" href="' + href + '" aria-label="View ' + escapeHTML(project.title) + '"></a>' +
          '<span class="project-media__index">' + escapeHTML(project.index) + " / " + escapeHTML(project.year) + "</span>" +
          '<span class="project-media__tag">' + escapeHTML(project.type) + "</span>" +
          '<span class="project-arrow" aria-hidden="true">' + ICONS.arrow + "</span>" +
        "</div>" +
        '<div class="project-info">' +
          '<h3 class="project-title"><a href="' + href + '">' + escapeHTML(project.title) + "</a></h3>" +
          '<div class="project-meta"><span>' + escapeHTML(project.category) + "</span><span>" + escapeHTML(project.location) + " — " + escapeHTML(project.year) + "</span></div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderProjects() {
    $$("[data-project-grid]").forEach(function (grid) {
      var limit = parseInt(grid.getAttribute("data-limit"), 10);
      var projects = isNaN(limit) ? DATA.projects : DATA.projects.slice(0, limit);
      grid.innerHTML = projects.map(function (project, index) {
        return projectCard(project, index, index < 2);
      }).join("");

      if (grid.hasAttribute("data-home-grid")) {
        grid.insertAdjacentHTML(
          "beforeend",
          '<div class="project-ender">' +
            '<span class="project-ender__label">The full archive</span>' +
            '<p class="display">Every space has a story.</p>' +
            '<a class="text-link project-ender__link" href="projects.html">View all projects ' + ICONS.arrow + "</a>" +
          "</div>"
        );
      }

      $$("[data-project-count], [data-project-total], [data-project-visible]").forEach(function (node) {
        node.textContent = String(projects.length).padStart(2, "0");
      });
    });
  }

  /* ------------------------------------------------------------------
     Services
     ------------------------------------------------------------------ */
  function renderServices() {
    $$("[data-services]").forEach(function (list) {
      list.innerHTML = DATA.services.map(function (service) {
        return (
          '<article class="service-item">' +
            '<a class="service-link" href="services.html#service-' + escapeHTML(service.id) + '">' +
              '<span class="service-num">' + escapeHTML(service.index) + "</span>" +
              '<div class="service-copy"><h3>' + escapeHTML(service.title) + "</h3><p>" + escapeHTML(service.short) + "</p></div>" +
              '<span class="service-icon" aria-hidden="true">' + ICONS.arrow + "</span>" +
            "</a>" +
          "</article>"
        );
      }).join("");
    });

    $$("[data-services-detail]").forEach(function (wrap) {
      wrap.innerHTML = DATA.services.map(function (service) {
        return (
          '<article class="service-detail" id="service-' + escapeHTML(service.id) + '">' +
            '<span class="service-detail__index">' + escapeHTML(service.index) + " / Service</span>" +
            '<div class="service-detail__body"><h2>' + escapeHTML(service.title) + "</h2><p>" + escapeHTML(service.description) + "</p></div>" +
            '<ul class="service-detail__list">' + service.deliverables.map(function (item) {
              return "<li>" + escapeHTML(item) + "</li>";
            }).join("") + "</ul>" +
          "</article>"
        );
      }).join("");
    });
  }

  /* ------------------------------------------------------------------
     Journal
     ------------------------------------------------------------------ */
  function renderJournal() {
    $$("[data-journal-grid]").forEach(function (grid) {
      grid.innerHTML = DATA.journal.map(function (item) {
        return (
          '<article class="journal-card">' +
            '<a class="journal-card__media" href="journal.html#note-' + escapeHTML(item.index) + '" aria-label="Read ' + escapeHTML(item.title) + '">' +
              '<img src="' + escapeHTML(item.image) + '" alt="' + escapeHTML(item.alt) + '" loading="lazy" decoding="async">' +
            "</a>" +
            '<div class="journal-card__meta"><span>' + escapeHTML(item.category) + "</span><span>" + escapeHTML(item.date) + "</span></div>" +
            "<h2><a href=\"journal.html#note-" + escapeHTML(item.index) + "\">" + escapeHTML(item.title) + "</a></h2>" +
            "<p>" + escapeHTML(item.excerpt) + "</p>" +
            '<a class="journal-card__link" href="journal.html#note-' + escapeHTML(item.index) + '">Read the note ' + ICONS.arrow + "</a>" +
          "</article>"
        );
      }).join("");
    });

    $$("[data-journal-notes]").forEach(function (wrap) {
      wrap.innerHTML = DATA.journal.map(function (item) {
        var body = item.body || [item.excerpt];
        return (
          '<article class="journal-note" id="note-' + escapeHTML(item.index) + '">' +
            '<div class="journal-note__meta"><strong>' + escapeHTML(item.category) + "</strong>" + escapeHTML(item.date) + "</div>" +
            '<div class="journal-note__body"><h2>' + escapeHTML(item.title) + "</h2>" +
              body.map(function (paragraph) { return "<p>" + escapeHTML(paragraph) + "</p>"; }).join("") +
            "</div>" +
          "</article>"
        );
      }).join("");
    });
  }

  /* ------------------------------------------------------------------
     Stats
     ------------------------------------------------------------------ */
  function renderStats() {
    $$("[data-stats]").forEach(function (grid) {
      grid.innerHTML = DATA.stats.map(function (stat) {
        return (
          '<div class="stat">' +
            '<div class="stat__value"><span data-counter="' + escapeHTML(stat.value) + '">' + escapeHTML(stat.value) + '</span><span class="stat__suffix">' + escapeHTML(stat.suffix) + "</span></div>" +
            '<p class="stat__label">' + escapeHTML(stat.label) + "</p>" +
          "</div>"
        );
      }).join("");
    });
  }

  /* ------------------------------------------------------------------
     Hero auto-sliding banner
     ------------------------------------------------------------------ */
  function initHeroSlider() {
    var hero = $("[data-hero-slider]");
    if (!hero) return;

    var slides = $$("[data-hero-slide]", hero);
    if (slides.length < 2) return;

    var dots = $$("[data-hero-dot]", hero);
    var prevBtn = $("[data-hero-prev]", hero);
    var nextBtn = $("[data-hero-next]", hero);
    var toggleBtn = $("[data-hero-toggle]", hero);
    var countEl = $("[data-hero-count]", hero);
    var tagEl = $("[data-hero-tag]", hero);
    var captionEl = $("[data-hero-caption]", hero);
    var controlsBar = $(".hero-slider-bar", hero);

    var DURATION = 5500;
    var index = 0;
    var timer = null;
    var hoverPaused = false;
    var userPaused = reduceMotion;

    hero.style.setProperty("--hero-duration", DURATION + "ms");

    function updatePausedState() {
      var paused = userPaused || hoverPaused || document.hidden;
      hero.classList.toggle("is-paused", paused);
      hero.classList.toggle("is-user-paused", userPaused);
      if (toggleBtn) {
        toggleBtn.setAttribute("aria-pressed", userPaused ? "true" : "false");
        toggleBtn.setAttribute("aria-label", userPaused ? "Resume auto-sliding banner" : "Pause auto-sliding banner");
      }
      return paused;
    }

    function restartTimer() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
      if (updatePausedState()) return;
      timer = window.setInterval(function () {
        goTo(index + 1, false);
      }, DURATION);
    }

    function goTo(nextIndex, resetAuto) {
      var target = (nextIndex + slides.length) % slides.length;
      if (target === index && resetAuto !== true) return;

      slides.forEach(function (slide, i) {
        slide.classList.toggle("is-active", i === target);
      });

      dots.forEach(function (dot, i) {
        dot.classList.remove("is-active");
        dot.setAttribute("aria-selected", i === target ? "true" : "false");
        if (i === target) {
          void dot.offsetWidth;
          dot.classList.add("is-active");
        }
      });

      index = target;
      var activeSlide = slides[index];
      if (countEl) {
        countEl.textContent = String(index + 1).padStart(2, "0") + " / " + String(slides.length).padStart(2, "0");
      }
      if (tagEl) {
        tagEl.textContent = activeSlide.getAttribute("data-slide-tag") || "";
      }
      if (captionEl) {
        captionEl.textContent = activeSlide.getAttribute("data-slide-label") || "";
      }

      if (resetAuto) restartTimer();
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        goTo(index - 1, true);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        goTo(index + 1, true);
      });
    }

    dots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        var target = parseInt(dot.getAttribute("data-hero-dot"), 10);
        if (!isNaN(target)) goTo(target, true);
      });
    });

    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        userPaused = !userPaused;
        restartTimer();
      });
    }

    if (controlsBar) {
      controlsBar.addEventListener("pointerenter", function () {
        hoverPaused = true;
        restartTimer();
      });
      controlsBar.addEventListener("pointerleave", function () {
        hoverPaused = false;
        restartTimer();
      });
      controlsBar.addEventListener("focusin", function () {
        hoverPaused = true;
        restartTimer();
      });
      controlsBar.addEventListener("focusout", function (event) {
        if (controlsBar.contains(event.relatedTarget)) return;
        hoverPaused = false;
        restartTimer();
      });
      controlsBar.addEventListener("keydown", function (event) {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          goTo(index - 1, true);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          goTo(index + 1, true);
        }
      });
    }

    var touchStartX = 0;
    var touchStartY = 0;
    hero.addEventListener("touchstart", function (event) {
      if (!event.touches || event.touches.length !== 1) return;
      touchStartX = event.touches[0].clientX;
      touchStartY = event.touches[0].clientY;
    }, { passive: true });

    hero.addEventListener("touchend", function (event) {
      if (!event.changedTouches || event.changedTouches.length !== 1) return;
      var dx = event.changedTouches[0].clientX - touchStartX;
      var dy = event.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        goTo(dx < 0 ? index + 1 : index - 1, true);
      }
    }, { passive: true });

    document.addEventListener("visibilitychange", restartTimer);
    goTo(0, true);
  }

  /* ------------------------------------------------------------------
     Testimonials
     ------------------------------------------------------------------ */
  function initTestimonials() {
    var root = $("[data-testimonials]");
    if (!root) return;

    var quote = $("[data-testimonial-quote]", root);
    var name = $("[data-testimonial-name]", root);
    var project = $("[data-testimonial-project]", root);
    var count = $("[data-testimonial-count]", root);
    var slide = $(".testimonial-slide", root);
    var prev = $("[data-testimonial-prev]", root);
    var next = $("[data-testimonial-next]", root);
    var index = 0;
    var timer = null;

    function paint() {
      var item = DATA.testimonials[index];
      quote.textContent = item.quote;
      name.textContent = item.name;
      project.textContent = item.project + " / " + item.note;
      count.textContent = String(index + 1).padStart(2, "0") + " / " + String(DATA.testimonials.length).padStart(2, "0");
    }

    function go(direction) {
      if (timer) window.clearTimeout(timer);
      slide.classList.add("is-changing");
      timer = window.setTimeout(function () {
        index = (index + direction + DATA.testimonials.length) % DATA.testimonials.length;
        paint();
        slide.classList.remove("is-changing");
      }, reduceMotion ? 0 : 280);
    }

    if (prev) prev.addEventListener("click", function () { go(-1); });
    if (next) next.addEventListener("click", function () { go(1); });

    root.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(-1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        go(1);
      }
    });

    paint();
  }

  /* ------------------------------------------------------------------
     Project filters
     ------------------------------------------------------------------ */
  function initFilters() {
    var bar = $("[data-filter-bar]");
    var grid = $("[data-project-grid][data-all-projects]");
    if (!bar || !grid) return;

    var buttons = $$("[data-filter]", bar);
    var count = $("[data-project-visible]");

    function apply(filter) {
      var visible = 0;
      $$("[data-project-card]", grid).forEach(function (card) {
        var show = filter === "All" || card.getAttribute("data-category") === filter;
        card.classList.toggle("is-filtered", !show);
        if (show) {
          visible += 1;
          if (!reduceMotion && typeof card.animate === "function") {
            card.animate(
              [
                { opacity: 0, transform: "translateY(14px)" },
                { opacity: 1, transform: "translateY(0)" }
              ],
              { duration: 420, easing: "cubic-bezier(.22,1,.36,1)" }
            );
          }
        }
      });
      if (count) count.textContent = String(visible).padStart(2, "0");
      var empty = $("[data-projects-empty]", grid.parentNode);
      if (empty) empty.hidden = visible !== 0;
    }

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        buttons.forEach(function (item) {
          item.classList.toggle("is-active", item === button);
          item.setAttribute("aria-pressed", item === button ? "true" : "false");
        });
        apply(button.getAttribute("data-filter"));
      });
    });

    apply("All");
  }

  /* ------------------------------------------------------------------
     Project detail page
     ------------------------------------------------------------------ */
  function initProjectDetail() {
    var root = $("[data-project-detail]");
    if (!root) return;

    var params = new URLSearchParams(window.location.search);
    var id = params.get("id");
    var project = DATA.projects.filter(function (item) { return item.id === id; })[0] || DATA.projects[0];
    var index = DATA.projects.indexOf(project);
    var next = DATA.projects[(index + 1) % DATA.projects.length];

    var setText = function (selector, value) {
      $$(selector, root).forEach(function (node) { node.textContent = value; });
    };

    setText("[data-case-index]", project.index + " / " + String(DATA.projects.length).padStart(2, "0"));
    setText("[data-case-title]", project.title);
    setText("[data-case-category]", project.category);
    setText("[data-case-type]", project.type);
    setText("[data-case-location]", project.location);
    setText("[data-case-year]", project.year);
    setText("[data-case-area]", project.area);
    setText("[data-case-duration]", project.duration);
    setText("[data-case-summary]", project.summary);

    var heroImage = $("[data-case-image]", root);
    if (heroImage) {
      heroImage.src = project.image;
      heroImage.alt = project.alt;
    }

    var copy = $("[data-case-copy]", root);
    if (copy) {
      copy.innerHTML = project.narrative.map(function (paragraph) {
        return '<p class="body-copy">' + escapeHTML(paragraph) + "</p>";
      }).join("");
    }

    var scope = $("[data-case-scope]", root);
    if (scope) {
      scope.innerHTML = project.scope.map(function (item) {
        return "<li>" + escapeHTML(item) + "</li>";
      }).join("");
    }

    var gallery = $("[data-case-gallery]", root);
    if (gallery) {
      gallery.innerHTML = project.gallery.map(function (image) {
        return '<figure class="case-gallery__item"><img src="' + escapeHTML(image.image) + '" alt="' + escapeHTML(image.alt) + '" loading="lazy" decoding="async"></figure>';
      }).join("");
    }

    var nextLink = $("[data-next-project]", root);
    if (nextLink) {
      nextLink.href = "project-details.html?id=" + encodeURIComponent(next.id);
      setText("[data-next-title]", next.title);
    }

    document.title = project.title + " — Arceling Interiors";

    var description = project.summary + " " + project.type + " in " + project.location + " by Arceling Interiors.";
    var canonicalUrl = window.location.origin + window.location.pathname + "?id=" + encodeURIComponent(project.id);
    var imageUrl = new URL(project.image, window.location.href).href;

    var metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) metaDescription.setAttribute("content", description);

    var canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", canonicalUrl);

    [
      ["meta[property='og:title']", project.title + " — Arceling Interiors"],
      ["meta[property='og:description']", description],
      ["meta[property='og:url']", canonicalUrl],
      ["meta[property='og:image']", imageUrl],
      ["meta[name='twitter:title']", project.title + " — Arceling Interiors"],
      ["meta[name='twitter:description']", description],
      ["meta[name='twitter:image']", imageUrl]
    ].forEach(function (pair) {
      var node = document.querySelector(pair[0]);
      if (node) node.setAttribute("content", pair[1]);
    });
  }

  /* ------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------ */
  function initMobileMenu() {
    var toggle = $("[data-menu-toggle]");
    var menu = $("[data-mobile-menu]");
    if (!toggle || !menu) return;

    var firstLink = $(".nav-link", menu);
    var lastFocusable = null;
    var open = false;

    function focusable() {
      return $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', menu).filter(function (node) {
        return node.offsetParent !== null;
      });
    }

    function close(restoreFocus) {
      if (!open) return;
      open = false;
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      menu.classList.remove("is-open");
      menu.setAttribute("aria-hidden", "true");
      menu.setAttribute("inert", "");
      document.body.classList.remove("is-locked");
      if (restoreFocus !== false) toggle.focus();
    }

    function openMenu() {
      if (open) return;
      open = true;
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close menu");
      menu.classList.add("is-open");
      menu.setAttribute("aria-hidden", "false");
      menu.removeAttribute("inert");
      document.body.classList.add("is-locked");
      var nodes = focusable();
      lastFocusable = nodes[nodes.length - 1] || null;
      window.setTimeout(function () {
        if (firstLink) firstLink.focus();
      }, reduceMotion ? 0 : 280);
    }

    toggle.addEventListener("click", function () {
      if (open) close();
      else openMenu();
    });

    $$(".nav-link", menu).forEach(function (link) {
      link.addEventListener("click", function () { close(false); });
    });

    document.addEventListener("keydown", function (event) {
      if (!open) return;
      if (event.key === "Escape") {
        close(true);
        return;
      }
      if (event.key !== "Tab") return;
      var nodes = focusable();
      if (!nodes.length) return;
      var first = nodes[0];
      var last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1024 && open) close(false);
    });
  }

  /* ------------------------------------------------------------------
     Header state
     ------------------------------------------------------------------ */
  function initHeader() {
    var header = $("[data-header]");
    if (!header) return;
    var update = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  /* ------------------------------------------------------------------
     Contact form
     ------------------------------------------------------------------ */
  function initContactForm() {
    var form = $("[data-contact-form]");
    if (!form) return;

    var status = $("[data-form-status]", form.parentNode);
    var submit = $("[data-form-submit]", form);
    var submitLabel = submit ? submit.innerHTML : "Send enquiry";
    var endpoint = DATA.site.formEndpoint || "";
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    var rules = {
      name: function (value) {
        return value.trim().length >= 2 ? "" : "Please tell us your name.";
      },
      email: function (value) {
        return emailPattern.test(value.trim()) ? "" : "Please enter a valid email address.";
      },
      phone: function (value) {
        if (!value.trim()) return "Please add a phone number so we can reach you.";
        return /^[+()\d\s-]{7,24}$/.test(value.trim()) ? "" : "Please enter a valid phone number.";
      },
      projectType: function (value) {
        return value ? "" : "Please choose a project type.";
      },
      budget: function (value) {
        return value ? "" : "Please choose an approximate budget.";
      },
      message: function (value) {
        return value.trim().length >= 20 ? "" : "Please share at least a sentence or two about the project.";
      }
    };

    function fieldWrap(input) {
      return input.closest(".field") || input.parentNode;
    }

    function setError(input, message) {
      var wrap = fieldWrap(input);
      var error = wrap.querySelector(".field-error");
      wrap.classList.toggle("has-error", Boolean(message));
      input.setAttribute("aria-invalid", message ? "true" : "false");
      if (error) {
        error.textContent = message;
        if (message) input.setAttribute("aria-describedby", error.id);
      }
    }

    function validateField(input) {
      var rule = rules[input.name];
      if (!rule) return true;
      var message = rule(input.value);
      setError(input, message);
      return !message;
    }

    $$("input, select, textarea", form).forEach(function (input) {
      if (!rules[input.name]) return;
      input.addEventListener("blur", function () { validateField(input); });
      input.addEventListener("input", function () {
        if (fieldWrap(input).classList.contains("has-error")) validateField(input);
      });
      input.addEventListener("change", function () { validateField(input); });
    });

    function showStatus(type, title, message) {
      if (!status) return;
      status.classList.add("is-visible");
      status.innerHTML =
        "<h3>" + escapeHTML(title) + "</h3>" +
        "<p>" + escapeHTML(message) + "</p>" +
        (type === "error"
          ? '<button class="text-link" type="button" data-form-retry style="margin-top:18px">Try again ' + ICONS.arrow + "</button>"
          : "");
      status.focus({ preventScroll: true });
      var retry = $("[data-form-retry]", status);
      if (retry) {
        retry.addEventListener("click", function () {
          status.classList.remove("is-visible");
          form.classList.remove("is-sent");
          if (submit) {
            submit.disabled = false;
            submit.innerHTML = submitLabel;
          }
          form.querySelector("input, select, textarea").focus();
        });
      }
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var honey = form.querySelector('[name="companyWebsite"]');
      if (honey && honey.value) return;

      var valid = true;
      var firstInvalid = null;
      Object.keys(rules).forEach(function (name) {
        var input = form.elements[name];
        if (!input) return;
        var ok = validateField(input);
        if (!ok && !firstInvalid) firstInvalid = input;
        if (!ok) valid = false;
      });

      if (!valid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var payload = {};
      new FormData(form).forEach(function (value, key) {
        if (key !== "companyWebsite") payload[key] = value;
      });
      payload.page = window.location.href;
      payload.submittedAt = new Date().toISOString();

      if (submit) {
        submit.disabled = true;
        submit.textContent = "Sending…";
      }

      var request = endpoint
        ? fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload)
          }).then(function (response) {
            if (!response.ok) throw new Error("The enquiry endpoint returned " + response.status + ".");
            return response;
          })
        : new Promise(function (resolve) { window.setTimeout(resolve, 650); });

      request
        .then(function () {
          form.classList.add("is-sent");
          showStatus(
            "success",
            "Thank you — your note is with us.",
            "We will review your project details and reply within two working days. For anything urgent, please call the studio."
          );
        })
        .catch(function () {
          if (submit) {
            submit.disabled = false;
            submit.innerHTML = submitLabel;
          }
          showStatus(
            "error",
            "The message could not be sent.",
            "Please try again, or email the studio directly at " + DATA.site.email + "."
          );
        });
    });
  }

  /* ------------------------------------------------------------------
     Decorative particles
     ------------------------------------------------------------------ */
  function initParticles() {
    if (reduceMotion) return;
    $$("[data-particles]").forEach(function (wrap) {
      var count = parseInt(wrap.getAttribute("data-count"), 10) || 14;
      var mobile = window.innerWidth < 760;
      if (mobile) count = Math.max(6, Math.round(count * 0.45));
      var markup = "";
      for (var i = 0; i < count; i += 1) {
        var left = (i * 37 + 11) % 100;
        var top = (i * 53 + 9) % 100;
        var delay = ((i * 0.73) % 8).toFixed(2);
        var duration = (8 + ((i * 1.3) % 7)).toFixed(2);
        var size = i % 4 === 0 ? 4 : 2;
        markup += '<span class="hero-particle" style="left:' + left + "%;top:" + top + "%;animation-delay:" + delay + "s;animation-duration:" + duration + "s;width:" + size + "px;height:" + size + "px\"></span>";
      }
      wrap.innerHTML = markup;
    });
  }

  /* ------------------------------------------------------------------
     Archive drag-to-scroll (mouse only)
     ------------------------------------------------------------------ */
  function initArchiveDrag() {
    $$("[data-drag-scroll]").forEach(function (track) {
      var down = false;
      var startX = 0;
      var startScroll = 0;
      var moved = false;

      track.addEventListener("pointerdown", function (event) {
        if (event.pointerType !== "mouse") return;
        down = true;
        moved = false;
        startX = event.clientX;
        startScroll = track.scrollLeft;
        track.classList.add("is-dragging");
      });

      track.addEventListener("pointermove", function (event) {
        if (!down) return;
        var delta = event.clientX - startX;
        if (Math.abs(delta) > 4) moved = true;
        track.scrollLeft = startScroll - delta;
      });

      function end() {
        down = false;
        track.classList.remove("is-dragging");
      }

      track.addEventListener("pointerup", end);
      track.addEventListener("pointerleave", end);
      track.addEventListener("pointercancel", end);
      track.addEventListener("click", function (event) {
        if (moved) {
          event.preventDefault();
          event.stopPropagation();
        }
      }, true);
    });
  }

  /* ------------------------------------------------------------------
     False ceiling design gallery + lightbox
     ------------------------------------------------------------------ */
  function initCeilingGallery() {
    var track = $("[data-ceiling-gallery]");
    if (!track) return;

    var prevScroll = $("[data-archive-prev]");
    var nextScroll = $("[data-archive-next]");
    var step = function () {
      return Math.max(260, Math.round(track.clientWidth * 0.65));
    };

    if (prevScroll) {
      prevScroll.addEventListener("click", function () {
        track.scrollBy({ left: -step(), behavior: reduceMotion ? "auto" : "smooth" });
      });
    }

    if (nextScroll) {
      nextScroll.addEventListener("click", function () {
        track.scrollBy({ left: step(), behavior: reduceMotion ? "auto" : "smooth" });
      });
    }

    var lightbox = $("[data-ceiling-lightbox]");
    if (!lightbox) return;

    var items = $$("[data-ceiling-item]", track);
    if (!items.length) return;

    var mediaEl = $("[data-lightbox-media]", lightbox);
    var countEl = $("[data-lightbox-count]", lightbox);
    var titleEl = $("[data-lightbox-title]", lightbox);
    var specEl = $("[data-lightbox-spec]", lightbox);
    var prevBtn = $("[data-lightbox-prev]", lightbox);
    var nextBtn = $("[data-lightbox-next]", lightbox);
    var closeBtns = $$("[data-lightbox-close]", lightbox);

    var current = 0;
    var triggerEl = null;

    function show(idx) {
      current = (idx + items.length) % items.length;
      var item = items[current];
      var sourceImg = $("img", item);
      if (mediaEl && sourceImg) {
        var imgEl = $("img", mediaEl);
        if (!imgEl) {
          imgEl = document.createElement("img");
          imgEl.setAttribute("data-lightbox-img", "");
          mediaEl.appendChild(imgEl);
        }
        imgEl.src = sourceImg.currentSrc || sourceImg.src;
        imgEl.alt = sourceImg.alt || "";
      }
      if (countEl) {
        countEl.textContent = String(current + 1).padStart(2, "0") + " / " + String(items.length).padStart(2, "0");
      }
      if (titleEl) {
        titleEl.textContent = item.getAttribute("data-title") || "";
      }
      if (specEl) {
        specEl.textContent = item.getAttribute("data-spec") || "";
      }
    }

    function open(idx, opener) {
      triggerEl = opener || null;
      show(idx);
      lightbox.hidden = false;
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("is-locked");
      var closeBtn = $(".ceiling-lightbox__close", lightbox);
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      if (lightbox.hidden) return;
      lightbox.hidden = true;
      lightbox.setAttribute("aria-hidden", "true");
      if (mediaEl) mediaEl.innerHTML = "";
      document.body.classList.remove("is-locked");
      if (triggerEl && typeof triggerEl.focus === "function") {
        triggerEl.focus();
      }
    }

    items.forEach(function (item, idx) {
      var btn = $(".archive-item__btn", item) || item;
      btn.addEventListener("click", function () {
        open(idx, btn);
      });
    });

    if (prevBtn) prevBtn.addEventListener("click", function () { show(current - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { show(current + 1); });
    closeBtns.forEach(function (btn) {
      btn.addEventListener("click", close);
    });

    document.addEventListener("keydown", function (event) {
      if (lightbox.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        show(current - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        show(current + 1);
      }
    });
  }

  /* ------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------ */
  function init() {
    renderProjects();
    renderServices();
    renderJournal();
    renderStats();
    setYear();
    initSiteLinks();
    setActiveNav();
    initHeader();
    initMobileMenu();
    initHeroSlider();
    initTestimonials();
    initFilters();
    initProjectDetail();
    initContactForm();
    initParticles();
    initArchiveDrag();
    initCeilingGallery();

    window.requestAnimationFrame(function () {
      document.body.classList.add("is-loaded");
    });

    // If GSAP is unavailable the motion layer adds .no-gsap. This second
    // safety net makes sure content is never left waiting for an animation.
    window.setTimeout(function () {
      if (!window.gsap) document.documentElement.classList.add("no-gsap");
    }, 1600);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
