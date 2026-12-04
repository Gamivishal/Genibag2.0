(function($) {
    "use strict";
  
    const $documentOn = $(document);
    const $windowOn = $(window);
  
    $documentOn.ready( function() {
  
 /* ================================
       Mobile Menu Js Start
    ================================ */
    
      $('#mobile-menu').meanmenu({
        meanMenuContainer: '.mobile-menu',
        meanScreenWidth: "1199", // full 8-item nav + "Request a Consultation" CTA from 1200px (PDF section 17); below that the menu collapses to the panel. Keep in sync with geniebag-theme.css "Header breakpoints".
        meanExpand: ['<i class="far fa-plus"></i>'],
    });

       $('#mobile-menus').meanmenu({
        meanMenuContainer: '.mobile-menus',
        meanScreenWidth: "19920",
        meanExpand: ['<i class="far fa-plus"></i>'],
    });

     

    /* ================================
        Sidebar Toggle & Sticky Item Logic
        ================================ */

        // Open offcanvas
        // Move focus for keyboard/screen-reader users, but only *show* the focus
        // ring when the menu was operated from the keyboard (e.detail === 0).
        // A tap/click otherwise leaves a square outline on the close button.
        function focusQuietly(el, showRing) {
            if (!el) return;
            try {
                el.focus({ preventScroll: true, focusVisible: !!showRing });
            } catch (err) {
                el.focus();
            }
        }

        $(".sidebar__toggle").on("click", function (e) {
            const fromKeyboard = e.detail === 0;
            $(".offcanvas__info").addClass("info-open");
            $(".offcanvas__overlay").addClass("overlay-open");
            $("body").addClass("gb-menu-open");
            $(".sidebar-sticky-item").fadeOut().removeClass("active");
            setTimeout(function () {
                focusQuietly(document.querySelector(".offcanvas__close button"), fromKeyboard);
            }, 50);
        });

        function closeOffcanvasMenu(e) {
            if (!$(".offcanvas__info").hasClass("info-open")) return;
            const fromKeyboard = !e || e.type === "keydown" || e.detail === 0;
            $(".offcanvas__info").removeClass("info-open");
            $(".offcanvas__overlay").removeClass("overlay-open");
            $("body").removeClass("gb-menu-open");
            $(".sidebar-sticky-item").fadeIn().addClass("active");
            focusQuietly(document.querySelector(".sidebar__toggle"), fromKeyboard);
        }

        // Close offcanvas
        $(".offcanvas__close, .offcanvas__overlay").on("click", closeOffcanvasMenu);

        // Close offcanvas on Escape key
        $(document).on("keydown", function (e) {
            if (e.key === "Escape") {
                closeOffcanvasMenu();
            }
        });

        /* ================================
        Body Overlay Js Start
        ================================ */

        $(".body-overlay").on("click", function () {
        $(".offcanvas__area").removeClass("offcanvas-opened");
        $(".df-search-area").removeClass("opened");
        $(".body-overlay").removeClass("opened");

        // Show sticky item when overlay clicked
        $(".sidebar-sticky-item").fadeIn().addClass("active");
        });

        /* ================================
        Offcanvas Link Click (Optional)
        ================================ */

        $(".offcanvas a").on("click", function () {
        $(".sidebar-sticky-item").fadeIn().addClass("active");
    });

    
      /* ================================
       Sticky Header Js
    ================================ */
      $windowOn.on("scroll", function () {
        if ($(this).scrollTop() > 20) {
          $("#header-sticky").addClass("sticky");
        } else {
          $("#header-sticky").removeClass("sticky");
        }
      });      
      
      /* ================================
       Video & Image Popup Js Start
    ================================ */

      if ($.fn.magnificPopup) $(".img-popup").magnificPopup({
        type: "image",
        gallery: {
          enabled: true,
        },
      });

      if ($.fn.magnificPopup) $(".video-popup").magnificPopup({
        type: "iframe",
        callbacks: {},
      });
  
      /* ================================
       Counterup Js Start
    ================================ */

      if ($.fn.counterUp) $(".count").counterUp({
        delay: 15,
        time: 4000,
      });
  
      /* ================================
       Wow Animation Js Start
    ================================ */

      // Scroll reveal for .wow elements (replaces WOW.js).
      // - IntersectionObserver: the browser reports when an element enters the
      //   viewport, so there is no per-frame measuring while scrolling (the old
      //   loop called getComputedStyle on every hidden element every frame).
      // - Motion is opacity + transform only (GPU-composited) with a short travel
      //   distance and an ease-out curve — see "Premium scroll reveal" in
      //   geniebag-theme.css for the keyframes.
      // - Each element plays once and then stays visible.
      // - With reduced-motion active, reveals are skipped and everything is visible.
      (function () {
        var REDUCED = window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        /* ---- Homepage choreography: direction + stagger per section ----
           [selector, direction, stagger step (s), base delay (s)]
           Directions: Up | Down | Left | Right | Zoom.  Elements already inside
           another .wow element are skipped so nothing animates twice. */
        if (document.querySelector(".hero-1") && document.getElementById("who-we-help")) {
          // (Hero + trust strip animate with pure CSS on page load — see
          //  "Homepage hero entrance" in geniebag-theme.css — so they never wait
          //  for this deferred script and never blink.)
          var PLAN = [
            ["#who-we-help .gb-section-head, #what-you-gain .gb-section-head, #how-it-works .gb-section-head, #why-geniebag-grid .gb-section-head, #client-footprint .gb-section-head", "Down", 0, 0],
            ["#who-we-help .gb-who-card", "Up", 0.08, 0.05],
            ["#what-you-gain .gb-gain-card", "Zoom", 0.1, 0.05],
            ["#about .gbh-about__media", "Left", 0, 0],
            ["#about .gbh-about__content .wow", "Right", 0.08, 0.05],
            ["#about .gbh-about__pillars > div", "Up", 0.1, 0],
            ["#services .gb-wwd__head", "Down", 0, 0],
            ["#services .gb-wwd__stat", "Up", 0.07, 0],
            ["#scope .gbh-lens__list > li", "Left", 0.07, 0],
            ["#scope .gbh-lens__card", "Right", 0, 0.1],
            ["#methodology .gb-method__head", "Down", 0, 0],
            ["#methodology .gb-method-card", "Up", 0.07, 0],
            ["#methodology .gb-method__cta", "Zoom", 0, 0.1],
            ["#deliverables .gbh-exam__grid > div", "Up", 0.06, 0],
            ["#deliverables .gbh-deliv", "Zoom", 0, 0],
            ["#why-us .gbh-why__grid > div:first-child > .wow", "Left", 0.08, 0],
            ["#why-us .gbh-why__grid > div:last-child", "Right", 0, 0.15],
            ["#how-it-works .gb-step-card", "Up", 0.08, 0],
            ["#why-geniebag-grid .gb-why-item", "Up", 0.07, 0],
            ["#client-footprint .gb-footprint-stat", "Up", 0.07, 0],
            ["#client-footprint .gb-logo-showcase", "Up", 0, 0],
            ["#client-footprint .gb-footprint-card", "Up", 0.06, 0],
            ["#client-footprint .gb-global-banner", "Zoom", 0, 0],
            ["#tiers .gb-tiers__head", "Down", 0, 0],
            ["#tiers .gb-tier-teaser", "Up", 0.1, 0],
            ["#tiers .gb-tiers__teaser-foot", "Up", 0, 0.15],
            ["#faq .gbh-faq__grid > div:first-child > .wow", "Left", 0.08, 0],
            ["#faq .gbh-faq__list", "Right", 0, 0.1],
            [".gbh-cta__card", "Zoom", 0, 0]
          ];
          PLAN.forEach(function (row) {
            var list = Array.prototype.slice.call(document.querySelectorAll(row[0]));
            var n = 0;
            list.forEach(function (el) {
              var parentWow = el.parentElement && el.parentElement.closest(".wow");
              if (parentWow) return; // an ancestor already animates
              el.className = el.className.replace(/\b(fadeIn\w*|zoomIn)\b/g, "").trim();
              el.classList.add("wow", "gb-rv-" + row[1].toLowerCase());
              if (row[2] || row[3]) el.setAttribute("data-wow-delay", (row[3] + n * row[2]).toFixed(2) + "s");
              n++;
            });
          });
        }

        var els = Array.prototype.slice.call(document.querySelectorAll(".wow")).filter(function (el) {
          // Cards inside the mobile auto-scrolling "What We Do" strip are always
          // visible — revealing them one by one as they drift in looks like popping.
          if (el.closest(".gb-wwd__grid.is-autoscroll")) {
            el.style.visibility = "visible";
            el.style.animation = "none";
            el.classList.add("animated", "gb-rv-done");
            return false;
          }
          return true;
        });
        if (!els.length) { window.wowController = function () {}; return; }

        if (REDUCED || !("IntersectionObserver" in window)) {
          els.forEach(function (el) {
            el.style.visibility = "visible";
            el.classList.add("animated", "gb-rv-done");
          });
          window.wowController = function () {};
          return;
        }

        els.forEach(function (el) { el.style.visibility = "hidden"; });

        function directionOf(el) {
          var m = el.className.match(/\bgb-rv-(up|down|left|right|zoom)\b/);
          if (m) return m[1];
          if (/\bfadeInLeft\b/.test(el.className)) return "left";
          if (/\bfadeInRight\b/.test(el.className)) return "right";
          if (/\bfadeInDown\b/.test(el.className)) return "down";
          if (/\bzoomIn\b/.test(el.className)) return "zoom";
          return "up";
        }

        // Elements that are hidden until revealed, and the "done" handler per element
        var doneHandlers = new WeakMap();

        function play(el, fromAbove) {
          var dir = directionOf(el);
          // Scrolling up into an element: rising elements drop in from above instead
          if (fromAbove && dir === "up") dir = "down";
          var prevDone = doneHandlers.get(el);
          if (prevDone) el.removeEventListener("animationend", prevDone);
          var delay = el.getAttribute("data-wow-delay");
          var duration = el.getAttribute("data-wow-duration");
          el.style.animation = "";                 // clear the "none" from the last run
          el.style.animationDelay = delay || "";
          if (duration) el.style.animationDuration = duration;
          el.style.animationName = "gbReveal" + dir.charAt(0).toUpperCase() + dir.slice(1);
          el.style.visibility = "visible";
          el.classList.remove("gb-rv-done");
          el.classList.add("animated", "gb-rv-play");
          // Drop the animation hooks once finished so hover transforms work normally
          var done = function (e) {
            if (e.target !== el) return;
            el.removeEventListener("animationend", done);
            doneHandlers.delete(el);
            el.classList.remove("gb-rv-play");
            el.classList.add("gb-rv-done");
            // "none" (not "") — clearing it would let animate.css's own
            // .fadeInUp class restart its 100%-travel animation.
            el.style.animation = "none";
          };
          doneHandlers.set(el, done);
          el.addEventListener("animationend", done);

          // Interactive hooks for What We Do stats & Method journey
          if (el.classList.contains("gb-wwd__stat") || el.closest(".gb-wwd__stats")) {
            if (typeof window.triggerGenieStatCounters === "function") window.triggerGenieStatCounters();
          }
          if (el.closest("#methodology")) {
            if (typeof window.triggerGenieMethodReveal === "function") window.triggerGenieMethodReveal();
          }
        }

        // Element has fully left the screen → quietly reset it so it can replay.
        // (Only when completely out of view, so nothing visibly disappears.)
        function reset(el) {
          var prevDone = doneHandlers.get(el);
          if (prevDone) { el.removeEventListener("animationend", prevDone); doneHandlers.delete(el); }
          el.classList.remove("animated", "gb-rv-play", "gb-rv-done");
          el.style.animation = "none";
          el.style.visibility = "hidden";
          el.__gbShown = false;
        }

        // Homepage hero + trust strip: first entrance is pure CSS (see theme);
        // after that they replay like everything else when scrolled back to.
        var heroEls = Array.prototype.slice.call(document.querySelectorAll(
          ".hero-1 .hero-content > .sub-title, .hero-1 .hero-content > h1, .hero-1 .hero-content > .hero-text, .hero-1 .hero-button, .hero-section-1 .marquee-section-2, .gb-hero-trust__item, .gb-hero-trust__badge"
        ));
        heroEls.forEach(function (el, i) {
          el.classList.add("gb-rv-up");
          el.setAttribute("data-wow-delay", (Math.min(i, 6) * 0.08).toFixed(2) + "s");
          el.__gbShown = true; // already shown by the CSS entrance
        });

        var io = null;
        function start() {
          if (io) return;
          io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
              var el = entry.target;
              if (!entry.isIntersecting) {
                if (el.__gbShown) reset(el);
                return;
              }
              if (el.__gbShown) return;
              // Enter once a meaningful slice is on screen (works for tall blocks too)
              var visiblePx = entry.intersectionRect.height;
              var needPx = Math.min(60, entry.boundingClientRect.height * 0.15);
              if (visiblePx < needPx) return;
              el.__gbShown = true;
              play(el, entry.boundingClientRect.top < 0);
            });
          }, { rootMargin: "0px", threshold: [0, 0.05, 0.1, 0.2, 0.35] });
          els.concat(heroEls).forEach(function (el) { io.observe(el); });

          // Safety sweep when scrolling pauses: with ScrollSmoother's lagged
          // transform, an IntersectionObserver notification can very rarely be
          // missed. One cheap pass (position reads only) per pause catches it.
          var sweepTimer = null;
          function sweep() {
            var vh = window.innerHeight;
            els.concat(heroEls).forEach(function (el) {
              if (el.__gbShown) return;
              var r = el.getBoundingClientRect();
              if (r.height > 0 && r.bottom > 0 && r.top < vh) {
                el.__gbShown = true;
                play(el, r.top < 0);
              }
            });
          }
          window.addEventListener("scroll", function () {
            clearTimeout(sweepTimer);
            sweepTimer = setTimeout(sweep, 150);
          }, { passive: true });
          // Safety net: anything still hidden after 6s (e.g. never laid out)
          // becomes visible so no content can stay invisible.
          setTimeout(function () {
            els.forEach(function (el) {
              if (!el.__gbShown && el.getBoundingClientRect().height === 0) {
                el.style.visibility = "visible";
              }
            });
          }, 6000);
        }

        // Start after the preloader hides so top-of-page reveals are visible.
        window.wowController = start;
        // If the preloader already finished before this code ran, start now.
        if (window.__gbAnimationsRequested) start();
        // Start as soon as the preloader is actually gone (often well before the
        // window "load" event) so the hero is never left blank while images load.
        (function waitForPreloader(tries) {
          if (io) return;
          var pl = document.getElementById("genie-initial-preloader");
          if (!pl || getComputedStyle(pl).display === "none") { start(); return; }
          if (tries < 50) setTimeout(function () { waitForPreloader(tries + 1); }, 100);
        })(0);
        // Hard fallback: never leave content hidden if the start signal is lost.
        setTimeout(start, 5000);
      })();

      /* ================================
       Nice Select Js Start
    ================================ */

    if ($.fn.niceSelect && $('.single-select').length) {
        $('.single-select').niceSelect();
    }

    /* ================================
       Progress Bar Js Start
    ================================ */

    if ($.fn.waypoint) $('.progress-bar').waypoint(function() {
        $('.progress-bar').css({
            animation: "animate-positive 2.6s",
            opacity: "1"
        });
    }, { offset: '75%' });

     /* ================================
      Custom Accordion Js Start
    ================================ */

    if ($('.accordion-box').length) {
    $(".accordion-box").on('click', '.acc-btn', function () {
        var outerBox = $(this).closest('.accordion-box');
        var target = $(this).closest('.accordion');
        var accBtn = $(this);
        var accContent = accBtn.next('.acc-content');

        if (target.hasClass('active-block')) {
            // Close this one
            accBtn.removeClass('active');
            target.removeClass('active-block');
            accContent.slideUp(300);
        } else {
            // Close all others
            outerBox.find('.accordion').removeClass('active-block');
            outerBox.find('.acc-btn').removeClass('active');
            outerBox.find('.acc-content').slideUp(300);

            // Open clicked one
            accBtn.addClass('active');
            target.addClass('active-block');
            accContent.slideDown(300);
        }
    });
    }

     /* ================================
       Banner Active Js Start
    ================================ */

       if($('.banner-active').length > 0) {
            const bannerActive = new Swiper(".banner-active", {
                speed: 1500,
                loop: true,
                slidesPerView: 1,
                effect:'fade',
                autoplay: {
                    delay: 5000,         
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,  
                },
                navigation: {
                    prevEl: ".array-prev, .hero-arrow--prev",
                    nextEl: ".array-next, .hero-arrow--next",
                },
                pagination: {
                    el: ".hero-pagination, .banner-active .swiper-pagination",
                    clickable: true,
                },
                on: {
                    init: function () {
                        $('.swiper-slide-duplicate h1').each(function () {
                            $(this).replaceWith('<h2 class="' + (this.className || '') + '">' + $(this).html() + '</h2>');
                        });
                    }
                }
            });
            $('.swiper-slide-duplicate h1').each(function () {
                $(this).replaceWith('<h2 class="' + (this.className || '') + '">' + $(this).html() + '</h2>');
            });
        }

       /* ================================
       Brand Slider Js Start
    ================================ */
     if($('.brand-slider').length > 0) {
        const brandSlider = new Swiper(".brand-slider", {
            spaceBetween: 30,
            speed: 1300,
            loop: true,
            autoplay: {
                delay: 2000,
                disableOnInteraction: false,
            },
          
            breakpoints: {
                1199: {
                    slidesPerView: 6,
                },
                991: {
                    slidesPerView: 5,
                },
                767: {
                    slidesPerView: 4,
                },
                575: {
                    slidesPerView: 3,
                },
                400: {
                    slidesPerView: 2,
                },
                0: {
                    slidesPerView: 1,
                },
            },
        });
      }
    
      /* ================================
       Testimonial Slider Js Start
    ================================ */
      if($('.testimonial-slider-1').length > 0) {
        const testimonialSlider1 = new Swiper(".testimonial-slider-1", {
            spaceBetween: 30,
            speed: 1300,
            loop: true,
            autoplay: {
                delay: 2000,
                disableOnInteraction: false,
            },

            pagination: {
                el: ".dot2",
                clickable: true,
            },
          
            breakpoints: {
                1199: {
                    slidesPerView: 3,
                },
                991: {
                    slidesPerView: 2,
                },
                767: {
                    slidesPerView: 2,
                },
                575: {
                    slidesPerView: 1,
                },
                0: {
                    slidesPerView: 1,
                },
            },
        });
      }

       if($('.testimonial-slider-2').length > 0) {
        const testimonialSlider2 = new Swiper(".testimonial-slider-2", {
            spaceBetween: 30,
            speed: 1300,
            loop: true,
            autoplay: {
                delay: 2000,
                disableOnInteraction: false,
            },
            pagination: {
                el: ".dot2",
                clickable: true,
            },
             navigation: {
                prevEl: ".array-prev",
                nextEl: ".array-next",
            },
        });
      }

      if($('.testimonial-slider-3').length > 0) {
        const testimonialSlider3 = new Swiper(".testimonial-slider-3", {
            spaceBetween: 30,
            speed: 1300,
            loop: true,
            autoplay: {
                delay: 2000,
                disableOnInteraction: false,
            },
             navigation: {
                prevEl: ".array-prev",
                nextEl: ".array-next",
            },
            pagination: {
                el: ".dot",
                clickable: true,
            },
          
            breakpoints: {
                1199: {
                    slidesPerView: 3,
                },
                991: {
                    slidesPerView: 2,
                },
                767: {
                    slidesPerView: 2,
                },
                575: {
                    slidesPerView: 1,
                },
                0: {
                    slidesPerView: 1,
                },
            },
        });
      }

      if($('.testimonial-slider-5').length > 0) {
        const testimonialSlider5 = new Swiper(".testimonial-slider-5", {
            spaceBetween: 30,
            speed: 1500,
            loop: true,
            autoplay: {
                delay: 1500,
                disableOnInteraction: false,
            },
            navigation: {
                prevEl: ".array-prev",
                nextEl: ".array-next",
            },
        
        });
      }

       if($('.testimonial-slider-10').length > 0) {
        const testimonialSlider10 = new Swiper(".testimonial-slider-10", {
            spaceBetween: 30,
            speed: 1300,
            loop: true,
            autoplay: {
                delay: 2000,
                disableOnInteraction: false,
            },

           navigation: {
                prevEl: ".array-prev",
                nextEl: ".array-next",
            },
          
            breakpoints: {
                1199: {
                    slidesPerView: 2,
                },
                991: {
                    slidesPerView: 2,
                },
                767: {
                    slidesPerView: 2,
                },
                575: {
                    slidesPerView: 1,
                },
                0: {
                    slidesPerView: 1,
                },
            },
        });
      }

      /* ================================
       Service Slider Js Start
    ================================ */

    if($('.service-slider-5').length > 0) {
        const serviceSlider5 = new Swiper(".service-slider-5", {
            spaceBetween: 30,
            speed: 1500,
            loop: true,
            autoplay: {
                delay: 1500,
                disableOnInteraction: false,
            },

            pagination: {
                el: ".dot2",
                clickable: true,
            },
          
            breakpoints: {
                1199: {
                    slidesPerView: 4,
                },
                991: {
                    slidesPerView: 3,
                },
                767: {
                    slidesPerView: 1.6,
                },
                575: {
                    slidesPerView: 1.5,
                },
                0: {
                    slidesPerView: 1,
                },
            },
        });
      }
    
    /* ================================
       Project Slider Js Start
    ================================ */
    if ($('.project-slider').length > 0) {

        const projectSlider = new Swiper(".project-slider", {
            slidesPerView: 4,
            spaceBetween: 0,
            speed: 1000,
            loop: false,

            breakpoints: {
                1599: {
                    slidesPerView: 4,
                },
                1399: {
                    slidesPerView: 3.5,
                },
                1199: {
                    slidesPerView: 3,
                },
                991: {
                    slidesPerView: 2,
                },
                767: {
                    slidesPerView: 2,
                },
                575: {
                    slidesPerView: 1.4,
                },
                0: {
                    slidesPerView: 1,
                },
            },
        });
    }

     if($('.project-slider-5').length > 0) {
        const projectSlider5 = new Swiper(".project-slider-5", {
            spaceBetween: 30,
            speed: 1300,
            loop: true,
            autoplay: {
                delay: 2000,
                disableOnInteraction: false,
            },

            pagination: {
                el: ".dot2",
                clickable: true,
            },
          
            breakpoints: {
                1199: {
                    slidesPerView: 4,
                },
                991: {
                    slidesPerView: 3,
                },
                767: {
                    slidesPerView: 2,
                },
                575: {
                    slidesPerView: 1.5,
                },
                0: {
                    slidesPerView: 1,
                },
            },
        });
      }

      if($('.project-slider-10').length > 0) {
        const projectSlider10 = new Swiper(".project-slider-10", {
            spaceBetween: 30,
            speed: 1300,
            loop: true,
            autoplay: {
                delay: 2000,
                disableOnInteraction: false,
            },

            pagination: {
                el: ".dot2",
                clickable: true,
            },
          
            breakpoints: {
                1599: {
                    slidesPerView: 4,
                },
                1399: {
                    slidesPerView: 3.7,
                },
                1199: {
                    slidesPerView: 3.1,
                },
                991: {
                    slidesPerView: 3,
                },
                767: {
                    slidesPerView: 2,
                },
                575: {
                    slidesPerView: 1,
                },
                0: {
                    slidesPerView: 1,
                },
            },
        });
    }

    if($('.project-slider-11').length > 0) {
        const projectSlider11 = new Swiper(".project-slider-11", {
            spaceBetween: 30,
            speed: 1300,
            loop: true,
            autoplay: {
                delay: 2000,
                disableOnInteraction: false,
            },

            pagination: {
                el: ".dot2",
                clickable: true,
            },
          
            breakpoints: {
                1199: {
                    slidesPerView: 3,
                },
                991: {
                    slidesPerView: 3,
                },
                767: {
                    slidesPerView: 2,
                },
                575: {
                    slidesPerView: 1.5,
                },
                0: {
                    slidesPerView: 1,
                },
            },
        });
    }

    /* ================================
     Service Box Js Start
    ================================ */

    if (document.querySelectorAll(".service-box-4").length) {
    const serviceBox4 = document.querySelectorAll(".service-box-4");

    serviceBox4.forEach((box) => {
        const hoverImg = box.querySelector(".hover-image");
        if (!hoverImg) return;

        box.addEventListener("mousemove", (event) => {
        const rect = box.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        hoverImg.style.opacity = "1";
        hoverImg.style.visibility = "visible";
        hoverImg.style.transform = `translate(${x}px, ${y}px) rotate(10deg)`;
        });

        box.addEventListener("mouseleave", () => {
        hoverImg.style.opacity = "0";
        hoverImg.style.visibility = "hidden";
        hoverImg.style.transform = `translateY(-50%) rotate(10deg)`;
        });
    });
    }

    /* ================================
           Project Slider Hover Tab
    ================================ */

    $documentOn.on("mouseenter click", ".project-slider .swiper-slide", function () {

        var tab_id = $(this).data("tab");

        $(".project-slider .swiper-slide").removeClass("active");
        $(this).addClass("active");

        $(".project-hover-image .tab-img").removeClass("active");
        $("#" + tab_id).addClass("active");

    });

     /* ================================
           Circle Progressbar Js Start
        ================================ */

        function animateCircle(el) {

            if (!el || el.classList.contains("animated")) return;

            var percent = parseInt(el.getAttribute("data-percent"), 10);

            if (isNaN(percent) || percent < 0) percent = 0;
            if (percent > 100) percent = 100;

            var circle = el.querySelector(".progress");
            var value  = el.querySelector(".value");

            if (!circle || !value) return;

            var radius = circle.r && circle.r.baseVal
                ? circle.r.baseVal.value
                : circle.getAttribute("r");

            if (!radius) return;

            var circumference = 2 * Math.PI * radius;

            circle.style.strokeDasharray  = circumference;
            circle.style.strokeDashoffset = circumference;

            // Trigger reflow
            circle.getBoundingClientRect();

            var offset = circumference * (1 - percent / 100);

            circle.style.transition      = "stroke-dashoffset 1.2s ease";
            circle.style.strokeDashoffset = offset;

            var count     = 0;
            var duration  = 1200;
            var stepTime  = percent > 0 ? Math.floor(duration / percent) : duration;

            var counter = setInterval(function () {

                if (count >= percent) {
                    clearInterval(counter);
                    el.classList.add("animated");
                } else {
                    count++;
                    value.textContent = count + "%";
                }

            }, stepTime);
        }

        if ("IntersectionObserver" in window) {

            var observer = new IntersectionObserver(function (entries, obs) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {
                        animateCircle(entry.target);
                        obs.unobserve(entry.target);
                    }

                });

            }, {
                threshold: 0.5
            });

            $(".circle-progress").each(function () {
                observer.observe(this);
            });

        } else {

            // Fallback for older browsers
            $(".circle-progress").each(function () {
                animateCircle(this);
            });

        }

    /* ================================
        Mouse Cursor Animation Js Start
    ================================ */

    if ($(".mouseCursor").length > 0) {
        function itCursor() {
            var myCursor = jQuery(".mouseCursor");
            if (myCursor.length) {
                if ($("body")) {
                    const e = document.querySelector(".cursor-inner"),
                        t = document.querySelector(".cursor-outer");
                    let n, i = 0, o = !1;
                    window.onmousemove = function(s) {
                        if (!o) {
                            t.style.transform = "translate(" + s.clientX + "px, " + s.clientY + "px)";
                        }
                        e.style.transform = "translate(" + s.clientX + "px, " + s.clientY + "px)";
                        n = s.clientY;
                        i = s.clientX;
                    };
                    $("body").on("mouseenter", "button, a, .cursor-pointer", function() {
                        e.classList.add("cursor-hover");
                        t.classList.add("cursor-hover");
                    });
                    $("body").on("mouseleave", "button, a, .cursor-pointer", function() {
                        if (!($(this).is("a", "button") && $(this).closest(".cursor-pointer").length)) {
                            e.classList.remove("cursor-hover");
                            t.classList.remove("cursor-hover");
                        }
                    });
                    e.style.visibility = "visible";
                    t.style.visibility = "visible";
                }
            }
        }
        itCursor();
    }

    /* ================================
        Back To Top Button Js Start
    ================================ */
    var $backTop = $("#back-top");
    var toTopEl = document.getElementById("back-top");
    var ringBar = null;

    if (toTopEl && !toTopEl.querySelector(".back-to-top-ring")) {
        try {
            var ns = "http://www.w3.org/2000/svg";
            var svg = document.createElementNS(ns, "svg");
            svg.setAttribute("class", "back-to-top-ring");
            svg.setAttribute("viewBox", "0 0 58 58");
            svg.setAttribute("aria-hidden", "true");

            var bg = document.createElementNS(ns, "circle");
            bg.setAttribute("class", "back-to-top-ring-bg");
            bg.setAttribute("cx", "29");
            bg.setAttribute("cy", "29");
            bg.setAttribute("r", "26");
            svg.appendChild(bg);

            ringBar = document.createElementNS(ns, "circle");
            ringBar.setAttribute("class", "back-to-top-ring-fill");
            ringBar.setAttribute("cx", "29");
            ringBar.setAttribute("cy", "29");
            ringBar.setAttribute("r", "26");
            ringBar.setAttribute("pathLength", "100");
            svg.appendChild(ringBar);

            toTopEl.appendChild(svg);
        } catch (e) {
            console.error(e);
        }
    }

    var backTopShown = null;   // last applied visibility state
    var lastRingOffset = -1;   // last applied ring offset (avoid needless DOM writes)

    function checkBackToTop() {
        var scrollY, progress;
        var docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

        if (window.smoother && typeof window.smoother.scrollTop === "function") {
            // Smoothed (visual) position, so the ring moves with the content, not ahead of it
            scrollY = window.smoother.scrollTop();
            progress = typeof window.smoother.progress === "number"
                ? window.smoother.progress
                : scrollY / docHeight;
        } else {
            scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
            progress = scrollY / docHeight;
        }
        progress = Math.min(1, Math.max(0, progress));

        // Show button once the user has scrolled down 1.5x viewport height (toggle only on change)
        var shouldShow = scrollY > ((window.innerHeight || 800) * 1.5);
        if (shouldShow !== backTopShown) {
            backTopShown = shouldShow;
            $backTop.toggleClass("show", shouldShow);
        }

        if (ringBar) {
            var dashoffset = Math.round((1 - progress) * 1000) / 10; // 0.1 precision
            if (dashoffset !== lastRingOffset) {
                lastRingOffset = dashoffset;
                ringBar.style.strokeDashoffset = dashoffset;
            }
        }
    }

    // One update path: gsap.ticker runs every frame in sync with ScrollSmoother.
    // Fall back to a passive scroll listener only if GSAP is unavailable.
    if (typeof gsap !== 'undefined' && gsap.ticker) {
        gsap.ticker.add(checkBackToTop);
    } else {
        window.addEventListener('scroll', checkBackToTop, { passive: true });
        window.addEventListener('resize', checkBackToTop, { passive: true });
    }

    // Initial check
    checkBackToTop();

    $documentOn.off('click', '#back-top').on('click', '#back-top', function(e) {
        if (e) e.preventDefault();
        if (window.smoother && typeof window.smoother.scrollTo === "function") {
            window.smoother.scrollTo(0, true);
        } else {
            // Single animation only — running native smooth scroll and jQuery animate together makes it stutter
            $('html, body').stop().animate({ scrollTop: 0 }, 700);
        }
        if (this && this.blur) this.blur();
        return false;
    });

    /* ================================
       Search Popup Toggle Js Start
    ================================ */

    if ($(".search-toggler").length) {
        $(".search-toggler").on("click", function(e) {
            e.preventDefault();
            $(".search-popup").toggleClass("active");
            $("body").toggleClass("locked");
        });
    }
      

      /* ================================
       Smooth Scroller And Title Animation Js Start
    ================================ */
    if ($('#smooth-wrapper').length && $('#smooth-content').length) {
        // Part C (speed): GSAP is no longer bundled; only register it if a page loads it.
        if (typeof gsap !== "undefined") {
            gsap.registerPlugin(ScrollTrigger, SplitText);
            gsap.config({
                nullTargetWarn: false,
            });
        }

        // Part B (website guide: avoid excessive animation): GSAP ScrollSmoother is no
        // longer used. The page scrolls natively; the anchor handlers below fall back
        // to a short jQuery scroll whenever window.smoother is not set.
        window.smoother = null;

        // Helper to get clean path without leading slash or .html
        function cleanPath(p) {
            if (!p) return "";
            return p.replace(/^\//, "").replace(/\.html$/, "").replace(/\/$/, "");
        }

        // Smooth scroll to anchor on click
        $(document).on("click", 'a[href*="#"]', function (e) {
            var href = $(this).attr("href");
            if (!href || href === "#" || href.startsWith("javascript:")) return;
            if ($(this).hasClass("mean-expand")) return;

            var hashIndex = href.indexOf("#");
            if (hashIndex === -1) return;
            var path = href.substring(0, hashIndex);
            var hash = href.substring(hashIndex);

            if (hash.length <= 1) return;

            var currentPath = cleanPath(window.location.pathname);
            var targetPath = cleanPath(path);

            var isCurrentHome = (currentPath === "" || currentPath === "index");
            var isTargetHome = (targetPath === "" || targetPath === "index");

            // Same page if path empty & target exists, or paths match, or both are home
            var isSamePage = (path === "" && $(hash).length) ||
                             (targetPath === currentPath) ||
                             (isCurrentHome && isTargetHome);

            var $target = $(hash);

            if (isSamePage && $target.length) {
                e.preventDefault();

                // Close offcanvas mobile drawer if open
                $(".offcanvas__info").removeClass("info-open");
                $(".offcanvas__overlay").removeClass("overlay-open");
                $("body").removeClass("locked gb-menu-open");

                // Immediately reveal all target content so anchor jump never lands on hidden text
                $target.find(".wow").addBack(".wow").each(function () {
                    this.style.visibility = "visible";
                    this.classList.add("animated");
                });

                if (window.smoother && typeof window.smoother.offset === "function") {
                    var targetOffset = window.smoother.offset($target[0]);
                    var scrollY = Math.max(0, targetOffset - 80);
                    window.smoother.scrollTo(scrollY, true);
                } else {
                    var elemTop = $target.offset().top - 80;
                    $("html, body").stop().animate({
                        scrollTop: Math.max(0, elemTop)
                    }, 800);
                }

                if (window.history && window.history.pushState) {
                    window.history.pushState(null, null, hash);
                }
            } else if (path === "" && !$target.length) {
                // If on a subpage and clicked an anchor that only exists on home, redirect to home with hash
                e.preventDefault();
                window.location.href = "/" + hash;
            }
        });

        // Close mobile drawer when clicking regular links inside mean-nav
        $(document).on("click", ".mean-nav a:not(.mean-expand)", function () {
            $(".offcanvas__info").removeClass("info-open");
            $(".offcanvas__overlay").removeClass("overlay-open");
            $("body").removeClass("locked gb-menu-open");
        });

        // Smooth scroll to anchor on initial page load if hash exists
        function scrollToHashTarget() {
            var hash = window.location.hash;
            if (hash && hash.length > 1) {
                var $target = $(hash);
                if ($target.length) {
                    // Immediately reveal all target content so anchor jump never lands on hidden text
                    $target.find(".wow").addBack(".wow").each(function () {
                        this.style.visibility = "visible";
                        this.classList.add("animated");
                    });
                    setTimeout(function () {
                        if (typeof ScrollTrigger !== "undefined") {
                            ScrollTrigger.refresh();
                        }
                        if (window.smoother && typeof window.smoother.offset === "function") {
                            var targetOffset = window.smoother.offset($target[0]);
                            var scrollY = Math.max(0, targetOffset - 80);
                            window.smoother.scrollTo(scrollY, true);
                        } else {
                            var elemTop = $target.offset().top - 80;
                            $("html, body").stop().animate({
                                scrollTop: Math.max(0, elemTop)
                            }, 600);
                        }
                    }, 400);
                }
            }
        }

        scrollToHashTarget();
        $(window).on("load", scrollToHashTarget);
        $(window).on("hashchange", scrollToHashTarget);
    }



    /* ================================
       Text Anim Js Start
    ================================ */

    var prefersReducedMotion = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Single smooth element reveal instead of letter-by-letter typing
    if (!prefersReducedMotion && typeof gsap !== "undefined" && document.querySelectorAll(".split-title").length > 0) {
        document.querySelectorAll(".split-title").forEach(function (title) {
            gsap.fromTo(title,
                { opacity: 0, y: 20 },
                {
                    scrollTrigger: {
                        trigger: title,
                        start: "top 90%",
                        toggleActions: "play none none none",
                        once: true
                    },
                    duration: 0.8,
                    opacity: 1,
                    y: 0,
                    ease: "power3.out"
                }
            );
        });
    }

    if (!prefersReducedMotion && typeof gsap !== "undefined") {
          gsap.registerPlugin(ScrollTrigger, SplitText);

          let mm = gsap.matchMedia();

          mm.add("(min-width: 1200px)", () => {

              let splits = [];

              // ===== tz-sub-tilte =====
              $('.tz-sub-tilte').each(function (index, el) {

              let split = new SplitText(el, {
                  type: "lines,words,chars",
                  linesClass: "split-line"
              });

              splits.push(split);

              gsap.set(split.chars, {
                  opacity: 0,
                  x: 7
              });

              gsap.to(split.chars, {
                  scrollTrigger: {
                  trigger: el,
                  start: "top 90%",
                  end: "top 60%",
                  scrub: 1
                  },
                  x: 0,
                  opacity: 1,
                  duration: 0.7,
                  stagger: 0.2
              });
              });

              // ===== tz-itm-title =====
              $('.tz-itm-title').each(function (index, el) {

              let split = new SplitText(el, {
                  type: "lines,words,chars",
                  linesClass: "split-line"
              });

              splits.push(split);

              gsap.set(split.chars, {
                  opacity: 0.3,
                  x: -7
              });

              gsap.to(split.chars, {
                  scrollTrigger: {
                  trigger: el,
                  start: "top 92%",
                  end: "top 60%",
                  scrub: 1
                  },
                  x: 0,
                  opacity: 1,
                  duration: 0.7,
                  stagger: 0.2
              });
              });

              // 🔥 MOST IMPORTANT PART
              ScrollTrigger.refresh();

              // 🔥 cleanup on breakpoint change
              return () => {
              splits.forEach(split => split.revert());
              ScrollTrigger.getAll().forEach(st => st.kill());
              };

          });
    }

    /* ================================
       Sticky Js Start
    ================================ */

    // Template panel pinning: only when GSAP is loaded and the page has pinned panels (none do now).
    if (typeof gsap !== "undefined" && document.querySelector(".tp-panel-pin, .tp-panel-pin2")) {
    let pr = gsap.matchMedia();
	pr.add("(min-width: 1199px)", () => {
		let tl = gsap.timeline();
		let panels = document.querySelectorAll('.tp-panel-pin')
		panels.forEach((section, index) => {
			tl.to(section, {
				scrollTrigger: {
					trigger: section,
					pin: section,
					scrub: 1,
					start: 'top 14%',
					end: "bottom 65%",
					endTrigger: '.tp-panel-pin-area',
					pinSpacing: false,
					markers: false,
				},
			})
		})
	});

     let pr2 = gsap.matchMedia();
    pr2.add("(min-width: 1199px)", () => {
        let tl = gsap.timeline();
        let panels = document.querySelectorAll('.tp-panel-pin2');
        panels.forEach((section, index) => {
            tl.to(section, {
                scrollTrigger: {
                    trigger: section,
                    pin: section,
                    scrub: 1,
                    start: 'top 15%',
                    end: 'bottom 95%',
                    endTrigger: '.tp-panel-pin-area2',
                    pinSpacing: false,
                    markers: false,
                },
            });
        });
    });
    }

     /* ================================
       Approach Anim Js Start
    ================================ */

    if (!prefersReducedMotion && document.querySelectorAll(".approach-area").length > 0) {

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1199px)", () => {

        const boxes = document.querySelectorAll(".approach-area .approach-box");

        gsap.from(boxes, {
            x: "100%",
            duration: 1,
            stagger: 0.3,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".approach-wrapper-box",
                start: "top 100%",
                end: "bottom 40%",
                scrub: 2,
                toggleActions: "play none none reverse",
            },
        });

    });
    }

     /* ================================
       Des Portfolio Anim Js Start
    ================================ */
    
    if (document.querySelector(".des-portfolio-wrap")) {
        const pr = ScrollTrigger.matchMedia();

        pr.add("(min-width: 1199px)", () => {

            const sections = document.querySelectorAll(".des-portfolio-panel");
            const wrap = document.querySelector(".des-portfolio-wrap");

            if (!sections.length || !wrap) return;

            // Initial state
            gsap.set(sections, { scale: 1 });

            // Animate each section except the last one
            sections.forEach((section, index) => {
                const isLast = index === sections.length - 1;

                gsap.to(section, {
                    scale: isLast ? 1 : 0.8,
                    ease: "none",
                    scrollTrigger: {
                        trigger: section,
                        start: "top 14%",
                        end: "bottom 80%",
                        scrub: true,
                        pin: true,
                        pinSpacing: false,
                        endTrigger: wrap,
                        markers: false,
                    },
                });
            });

            // Cleanup on condition change
            return () => {
                ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
            };
        });
    }

    

    }); // End Document Ready Function


    /* ==========================================================================
       Geniebag Solutions - TWO DEDICATED LOADERS:
       Loader 1: Initial Website Visit Preloader (Dual Rings & Live Percent Counter)
       Loader 2: Menu / Page Navigation Loader (Branded Logo Pulse & Progress Track)
       ========================================================================== */

    function initAnimations() {
        // Remember the request: on fast loads this can run before document-ready
        // has defined wowController; the reveal engine checks this flag itself.
        window.__gbAnimationsRequested = true;
        if (typeof wowController === "function") {
            wowController();
        }
        if (typeof gsapController === "function") {
            gsapController();
        }
    }

    const $initialPreloader = $("#genie-initial-preloader");
    const $percentEl = $("#genie-loader-percent");

    let isRevealed = false;

    function revealPage() {
        if (isRevealed) return;
        isRevealed = true;

        if ($initialPreloader.length && $initialPreloader.hasClass("is-loading")) {
            $initialPreloader.removeClass("is-loading").addClass("is-loaded");
            $initialPreloader.fadeOut(300, function () {
                initAnimations();
            });
        } else {
            initAnimations();
        }
    }

    // Trigger reveal when window finishes loading
    $windowOn.on("load", function () {
        revealPage();
    });

    // Fallback safety timeout in case window load already fired
    $(document).ready(function () {
        setTimeout(function () {
            if (!isRevealed) {
                revealPage();
            }
        }, 500);
    });

    // Handle browser Back/Forward (bfcache) restore
    window.addEventListener("pageshow", function (event) {
        if (event.persisted) {
            $("body").removeClass("is-page-loading");
            revealPage();
        }
    });

        /* ==========================================================================
       What We Do Section - Senior Micro-Interactions (Tilt, Spotlight, Count-Up, Scroll Reveal)
       ========================================================================== */

    (function initWwdInteractions() {
        const wwdSection = document.getElementById('services');
        if (!wwdSection) return;

        wwdSection.classList.add('is-revealed');

        // 2. Count-Up Animation for Stat Tiles (cubic ease-out, re-triggers on scroll into view)
        let countUpTriggered = false;
        window.triggerGenieStatCounters = function() {
            if (countUpTriggered) return;
            countUpTriggered = true;

            const statNumbers = wwdSection.querySelectorAll('.gb-stat-num');
            const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            statNumbers.forEach(numEl => {
                const target = parseInt(numEl.getAttribute('data-target'), 10);
                if (isNaN(target)) return;

                if (isReducedMotion || target === 0) {
                    numEl.textContent = target;
                    return;
                }

                numEl.textContent = '0';
                const duration = 1600; // ms
                const startTime = performance.now();

                function step(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    // Cubic ease out curve
                    const easeOut = 1 - Math.pow(1 - progress, 3);
                    const currentVal = Math.floor(easeOut * target);

                    numEl.textContent = currentVal;

                    if (progress < 1) {
                        requestAnimationFrame(step);
                    } else {
                        numEl.textContent = target;
                    }
                }

                requestAnimationFrame(step);
            });
        };

        window.resetGenieStatCounters = function() {
            countUpTriggered = false;
        };

        // 3. Desktop 3D Tilt & Cursor Spotlight (Fine pointer + hover devices only)
        if (window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
            const cards = wwdSection.querySelectorAll('.gb-wwd__card');

            cards.forEach(card => {
                let rafId = null;

                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const cx = rect.width / 2;
                    const cy = rect.height / 2;

                    // Subtle 3D tilt: max 4.5 degrees
                    const rx = (((y - cy) / cy) * -4.5).toFixed(2);
                    const ry = (((x - cx) / cx) * 4.5).toFixed(2);

                    if (rafId) cancelAnimationFrame(rafId);
                    rafId = requestAnimationFrame(() => {
                        card.style.setProperty('--mx', `${x.toFixed(1)}px`);
                        card.style.setProperty('--my', `${y.toFixed(1)}px`);
                        card.style.setProperty('--rx', `${rx}deg`);
                        card.style.setProperty('--ry', `${ry}deg`);
                    });
                });

                card.addEventListener('mouseleave', () => {
                    if (rafId) cancelAnimationFrame(rafId);
                    // Smooth reset handled by CSS transition
                    card.style.setProperty('--rx', '0deg');
                    card.style.setProperty('--ry', '0deg');
                    card.style.removeProperty('--mx');
                    card.style.removeProperty('--my');
                });
            });
        }
    })();


    /* ==========================================================================
       Our Method Section - Connected Journey & Stage Progress Interactions
       ========================================================================== */
    (function initMethodJourney() {
        const methodSection = document.getElementById('methodology');
        if (!methodSection) return;

        const spine = methodSection.querySelector('.gb-timeline__spine');
        const spineFill = methodSection.querySelector('.gb-timeline__spine-fill');
        const rows = methodSection.querySelectorAll('.gb-timeline__row');
        const nodes = methodSection.querySelectorAll('.gb-timeline__node');

        // Dynamically update central vertical timeline line and illuminate nodes on scroll
        function updateTimelineProgress() {
            if (!spine || !spineFill || nodes.length === 0) return;

            const spineRect = spine.getBoundingClientRect();
            const viewportH = window.innerHeight;

            // Trigger point at 55% of viewport height
            const triggerY = viewportH * 0.55;

            // Distance scrolled through spine
            const progressPx = Math.max(0, Math.min(spineRect.height, triggerY - spineRect.top));
            const progressRatio = spineRect.height > 0 ? (progressPx / spineRect.height) : 0;

            spineFill.style.height = `${(progressRatio * 100).toFixed(1)}%`;

            // Illuminate circular stage indicators as the timeline progress line reaches each row
            rows.forEach((row, idx) => {
                const node = nodes[idx];
                if (!node) return;
                const nodeRect = node.getBoundingClientRect();
                const nodeCenterY = nodeRect.top + nodeRect.height / 2;

                if (nodeCenterY <= triggerY + 24) {
                    node.classList.add('is-active');
                } else {
                    node.classList.remove('is-active');
                }
            });
        }

        let ticking = false;
        function onScroll() {
            if (!ticking) {
                requestAnimationFrame(() => {
                    updateTimelineProgress();
                    ticking = false;
                });
                ticking = true;
            }
        }

        // With ScrollSmoother the content keeps gliding after native scroll events stop,
        // so drive the timeline from gsap.ticker (only when the section has moved).
        if (typeof gsap !== 'undefined' && gsap.ticker) {
            let lastTop = null, lastVh = null;
            gsap.ticker.add(() => {
                if (!spine) return;
                const top = spine.getBoundingClientRect().top;
                const vh = window.innerHeight;
                if (top === lastTop && vh === lastVh) return;
                lastTop = top; lastVh = vh;
                updateTimelineProgress();
            });
        } else {
            window.addEventListener('scroll', onScroll, { passive: true });
            window.addEventListener('resize', onScroll, { passive: true });
        }
        window.addEventListener('load', updateTimelineProgress);
        updateTimelineProgress();

        // Hook for bidirectional WOW / scrollController
        window.triggerGenieMethodReveal = function() {
            methodSection.classList.add('is-revealed');
            updateTimelineProgress();
        };

        window.resetGenieMethodReveal = function() {
            updateTimelineProgress();
        };

        // Desktop mouse tracking for spotlight
        if (window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
            const cards = methodSection.querySelectorAll('.gb-timeline__card');
            cards.forEach(card => {
                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = (e.clientX - rect.left).toFixed(1);
                    const y = (e.clientY - rect.top).toFixed(1);
                    card.style.setProperty('--mx', `${x}px`);
                    card.style.setProperty('--my', `${y}px`);
                });
            });
        }
    })();


    /* ==========================================================================
       Flexible Engagement Tiers - Scroll Reveal & Spotlight Interactions
       ========================================================================== */
    (function initTiersInteractions() {
        const tiersSection = document.getElementById('tiers');
        if (!tiersSection) return;

        // 1. Scroll-Reveal Observer
        if ('IntersectionObserver' in window) {
            const tiersObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        tiersSection.classList.add('is-revealed');
                        tiersObserver.unobserve(tiersSection);
                    }
                });
            }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

            tiersObserver.observe(tiersSection);

            // Safety timeout to ensure cards never remain stuck hidden
            setTimeout(() => {
                if (!tiersSection.classList.contains('is-revealed')) {
                    tiersSection.classList.add('is-revealed');
                }
            }, 2500);
        } else {
            tiersSection.classList.add('is-revealed');
        }

        // 2. Desktop Cursor Spotlight for Tier Cards
        if (window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
            const cards = tiersSection.querySelectorAll('.gb-tier-card');
            cards.forEach(card => {
                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = (e.clientX - rect.left).toFixed(1);
                    const y = (e.clientY - rect.top).toFixed(1);
                    card.style.setProperty('--mx', `${x}px`);
                    card.style.setProperty('--my', `${y}px`);
                });
            });
        }
    })();

    /* ==========================================================================
       "What We Do" cards — mobile continuous auto-scroll (infinite loop)
       Below 768px the grid is a horizontal scroller. We clone the card set once
       and wrap scrollLeft by one set width, so it scrolls forever with no jump.
       Pauses while the user touches/drags, when off-screen, or the tab is hidden.
       ========================================================================== */
    (function initWwdAutoScroll() {
        const grid = document.querySelector('.gb-wwd__grid');
        if (!grid) return;
        const mq = window.matchMedia('(max-width: 767px)');
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const SPEED = 0.9;           // px per frame (~54px/s at 60fps)
        const RESUME_DELAY = 2500;   // ms after the user lets go

        let clones = [];
        let setWidth = 0;
        let pos = 0;
        let rafId = null;
        let userActive = false;
        let resumeTimer = null;
        let inView = false;

        function measure() {
            const first = grid.children[0];
            const firstClone = clones[0];
            setWidth = (first && firstClone) ? firstClone.offsetLeft - first.offsetLeft : 0;
        }

        function wrap() {
            if (setWidth <= 0) return;
            if (grid.scrollLeft >= setWidth) {
                grid.scrollLeft -= setWidth;
                pos = grid.scrollLeft;
            } else if (grid.scrollLeft <= 0 && userActive) {
                grid.scrollLeft += setWidth;
                pos = grid.scrollLeft;
            }
        }

        function tick() {
            rafId = null;
            if (!clones.length) return;
            if (!userActive && inView && !document.hidden) {
                pos += SPEED;
                if (pos >= setWidth) pos -= setWidth;
                grid.scrollLeft = pos;
            }
            rafId = requestAnimationFrame(tick);
        }

        function pause() {
            userActive = true;
            clearTimeout(resumeTimer);
        }
        function resumeLater() {
            clearTimeout(resumeTimer);
            resumeTimer = setTimeout(() => {
                userActive = false;
                pos = grid.scrollLeft;
            }, RESUME_DELAY);
        }
        function onScroll() {
            if (userActive) wrap();
        }

        function enable() {
            if (clones.length) return;
            const originals = Array.from(grid.children);
            originals.forEach(node => {
                const c = node.cloneNode(true);
                // Clones are decorative duplicates: keep them out of the a11y tree & tab order,
                // and drop WOW.js animation state so they're visible immediately.
                c.setAttribute('aria-hidden', 'true');
                c.classList.remove('wow', 'animated', 'fadeInLeft', 'fadeInUp', 'fadeInRight');
                c.removeAttribute('style');
                c.querySelectorAll('a, button').forEach(el => el.setAttribute('tabindex', '-1'));
                grid.appendChild(c);
                clones.push(c);
            });
            // Originals may still be hidden by WOW until they animate — make sure the loop never shows a gap.
            originals.forEach(n => { n.style.visibility = 'visible'; });
            grid.classList.add('is-autoscroll');
            measure();
            pos = grid.scrollLeft;
            grid.addEventListener('touchstart', pause, { passive: true });
            grid.addEventListener('pointerdown', pause);
            grid.addEventListener('touchend', resumeLater, { passive: true });
            grid.addEventListener('pointerup', resumeLater);
            grid.addEventListener('pointercancel', resumeLater);
            grid.addEventListener('scroll', onScroll, { passive: true });
            if (!rafId) rafId = requestAnimationFrame(tick);
        }

        function disable() {
            if (!clones.length) return;
            clones.forEach(c => c.remove());
            clones = [];
            grid.classList.remove('is-autoscroll');
            grid.scrollLeft = 0;
            grid.removeEventListener('touchstart', pause);
            grid.removeEventListener('pointerdown', pause);
            grid.removeEventListener('touchend', resumeLater);
            grid.removeEventListener('pointerup', resumeLater);
            grid.removeEventListener('pointercancel', resumeLater);
            grid.removeEventListener('scroll', onScroll);
            if (rafId) cancelAnimationFrame(rafId);
            rafId = null;
        }

        function sync() {
            if (mq.matches && !reduceMotion.matches) enable();
            else disable();
        }

        if ('IntersectionObserver' in window) {
            new IntersectionObserver(entries => {
                inView = entries[0].isIntersecting;
            }, { threshold: 0.1 }).observe(grid);
        } else {
            inView = true;
        }

        window.addEventListener('resize', () => { if (clones.length) measure(); });
        (mq.addEventListener ? mq.addEventListener('change', sync) : mq.addListener(sync));
        (reduceMotion.addEventListener ? reduceMotion.addEventListener('change', sync) : reduceMotion.addListener(sync));
        sync();
    })();

    /* ==========================================================================
       "Our Method" mobile timeline — scroll-linked rail fill + active stages
       Below 768px the stages render as a vertical timeline (see theme CSS).
       A focus line at 60% of the viewport fills the rail and lights each node
       as it passes. Desktop grid is untouched.
       ========================================================================== */
    (function initMethodTimeline() {
        const grid = document.querySelector('.gb-method__grid');
        if (!grid) return;
        const cards = Array.from(grid.querySelectorAll('.gb-method-card'));
        const mq = window.matchMedia('(max-width: 767px)');
        let ticking = false;

        function update() {
            ticking = false;
            if (!mq.matches) {
                grid.style.removeProperty('--gbm-progress');
                cards.forEach(c => c.classList.remove('is-active'));
                return;
            }
            const focus = window.innerHeight * 0.6;
            const r = grid.getBoundingClientRect();
            const railTop = r.top + 22;
            const railLen = Math.max(1, r.height - 44);
            const p = Math.min(1, Math.max(0, (focus - railTop) / railLen));
            grid.style.setProperty('--gbm-progress', p.toFixed(3));
            cards.forEach(c => {
                // node sits ~36px below the card's top edge
                c.classList.toggle('is-active', c.getBoundingClientRect().top + 36 <= focus);
            });
        }

        function onScroll() {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        (mq.addEventListener ? mq.addEventListener('change', update) : mq.addListener(update));
        update();
    })();

    /* ==========================================================================
       "Flexible Engagement" packages — mobile segmented switcher
       Below 768px one package card shows at a time, chosen by a segmented
       control (defaults to the featured "Most Popular" card) or by swiping
       the card. Desktop CSS ignores the switcher and shows all three cards.
       ========================================================================== */
    (function initTierSwitcher() {
        const grid = document.querySelector('.gb-tiers__teaser-grid');
        if (!grid) return;
        const cards = Array.from(grid.querySelectorAll('.gb-tier-teaser'));
        if (cards.length < 2) return;

        const bar = document.createElement('div');
        bar.className = 'gb-tier-switch';
        bar.setAttribute('role', 'tablist');
        bar.setAttribute('aria-label', 'Engagement packages');

        const tabs = cards.map((card, i) => {
            const id = 'gb-tier-panel-' + (i + 1);
            card.id = card.id || id;
            card.setAttribute('role', 'tabpanel');
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'gb-tier-switch__btn';
            btn.id = 'gb-tier-tab-' + (i + 1);
            btn.setAttribute('role', 'tab');
            btn.setAttribute('aria-controls', card.id);
            const short = card.getAttribute('data-short') || ('Package ' + (i + 1));
            const star = card.classList.contains('gb-tier-teaser--featured')
                ? '<i class="fa-solid fa-star" aria-hidden="true"></i>' : '';
            btn.innerHTML = '<small>Package ' + (i + 1) + star + '</small><span>' + short + '</span>';
            card.setAttribute('aria-labelledby', btn.id);
            btn.addEventListener('click', () => select(i, false));
            bar.appendChild(btn);
            return btn;
        });
        grid.parentNode.insertBefore(bar, grid);

        let current = Math.max(0, cards.findIndex(c => c.classList.contains('gb-tier-teaser--featured')));

        function select(i, focus) {
            current = (i + cards.length) % cards.length;
            tabs.forEach((t, k) => {
                const on = k === current;
                t.setAttribute('aria-selected', on ? 'true' : 'false');
                t.tabIndex = on ? 0 : -1;
                cards[k].classList.toggle('is-current', on);
            });
            bar.style.setProperty('--gb-tier-i', current);
            if (focus) tabs[current].focus({ preventScroll: true });
        }

        // Arrow-key navigation between tabs
        bar.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') { e.preventDefault(); select(current + 1, true); }
            else if (e.key === 'ArrowLeft') { e.preventDefault(); select(current - 1, true); }
        });

        // Horizontal swipe on the card switches package (mobile only)
        const mq = window.matchMedia('(max-width: 767px)');
        let sx = 0, sy = 0, tracking = false;
        grid.addEventListener('touchstart', (e) => {
            if (!mq.matches) return;
            sx = e.touches[0].clientX; sy = e.touches[0].clientY; tracking = true;
        }, { passive: true });
        grid.addEventListener('touchend', (e) => {
            if (!tracking) return;
            tracking = false;
            const dx = e.changedTouches[0].clientX - sx;
            const dy = e.changedTouches[0].clientY - sy;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) select(current + (dx < 0 ? 1 : -1), false);
        }, { passive: true });

        select(current, false);
    })();

    /* ==========================================================================
       Client Logo Showcase Filter Tabs
       ========================================================================== */
    (function initClientLogoTabs() {
        const showcase = document.querySelector('.gb-logo-showcase');
        if (!showcase) return;
        const tabs = showcase.querySelectorAll('.gb-logo-tab');
        const tiles = showcase.querySelectorAll('.gb-logo-tile');
        const grid = showcase.querySelector('.gb-logo-wall-grid');

        // Mobile: show the first N visible logos, rest behind a "Show all" button.
        // CSS only hides .is-extra tiles below 768px, so desktop is unaffected.
        const MOBILE_LIMIT = 12;
        const moreBtn = document.createElement('button');
        moreBtn.type = 'button';
        moreBtn.className = 'gb-logo-more';
        if (grid) grid.insertAdjacentElement('afterend', moreBtn);

        function markExtras() {
            let n = 0;
            tiles.forEach(tile => {
                const visible = !tile.hasAttribute('hidden');
                tile.classList.toggle('is-extra', visible && ++n > MOBILE_LIMIT);
            });
            const collapsed = showcase.classList.contains('is-collapsed');
            moreBtn.hidden = n <= MOBILE_LIMIT;
            moreBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
            moreBtn.innerHTML = collapsed
                ? 'Show all ' + n + ' clients <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>'
                : 'Show fewer <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>';
        }

        moreBtn.addEventListener('click', () => {
            const nowCollapsed = showcase.classList.toggle('is-collapsed');
            markExtras();
            if (nowCollapsed) showcase.scrollIntoView({ block: 'start', behavior: 'smooth' });
        });

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const cat = tab.getAttribute('data-cat');
                tabs.forEach(t => t.setAttribute('aria-pressed', t === tab ? 'true' : 'false'));
                tiles.forEach(tile => {
                    const match = cat === 'all' || tile.getAttribute('data-cat') === cat;
                    if (match) tile.removeAttribute('hidden');
                    else tile.setAttribute('hidden', '');
                });
                showcase.classList.add('is-collapsed');
                markExtras();
            });
        });

        showcase.classList.add('is-collapsed');
        markExtras();
    })();

})(jQuery); // End jQuery







