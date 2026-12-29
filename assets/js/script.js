(function () {
        var root = document.documentElement;

        // ===== THEME TOGGLE: light/dark mode switch (moon/sun button). =====
        function toggleTheme() {
          var isDark =
            root.getAttribute("data-theme") === "dark" ||
            (!root.getAttribute("data-theme") &&
              window.matchMedia("(prefers-color-scheme: dark)").matches);
          root.setAttribute("data-theme", isDark ? "light" : "dark");
        }
        document.getElementById("themeToggle").addEventListener("click", toggleTheme);
        document.getElementById("themeToggleMobile").addEventListener("click", toggleTheme);

        var menuBtn = document.getElementById("menuBtn");
        var mobileNav = document.getElementById("mobileNav");
        // ===== MOBILE MENU: hamburger button opens/closes nav on small screens. =====
        menuBtn.addEventListener("click", function () {
          var open = mobileNav.classList.toggle("open");
          menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
        });
        mobileNav.addEventListener("click", function (e) {
          if (e.target.tagName === "A") {
            mobileNav.classList.remove("open");
            menuBtn.setAttribute("aria-expanded", "false");
          }
        });

        var topbar = document.getElementById("topbar");
        var scrollTicking = false;
        // ===== HEADER SCROLL EFFECT: adds floating shadow bar after scrolling down. =====
        function updateHeader() {
          topbar.classList.toggle("scrolled", window.scrollY > 16);
          scrollTicking = false;
        }
        window.addEventListener("scroll", function () {
          if (!scrollTicking) {
            scrollTicking = true;
            window.requestAnimationFrame(updateHeader);
          }
        }, { passive: true });
        updateHeader();

        // ===== COPY BUTTONS: hover-copy for email and phone number. =====
        function setupCopy(btnId, labelId, value) {
          var copyBtn = document.getElementById(btnId);
          var copyLabel = document.getElementById(labelId);
          var copyTimer = null;
          copyBtn.addEventListener("click", function () {
            function showCopied() {
              copyLabel.textContent = "Copied ✓";
              copyBtn.classList.add("copied");
              clearTimeout(copyTimer);
              copyTimer = setTimeout(function () {
                copyLabel.textContent = "Copy";
                copyBtn.classList.remove("copied");
              }, 2000);
            }
            function fallbackCopy() {
              var ta = document.createElement("textarea");
              ta.value = value;
              ta.style.position = "fixed";
              ta.style.opacity = "0";
              document.body.appendChild(ta);
              ta.select();
              try { document.execCommand("copy"); showCopied(); } catch (e) {}
              document.body.removeChild(ta);
            }
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(value).then(showCopied, fallbackCopy);
            } else {
              fallbackCopy();
            }
          });
        }
        setupCopy("copyEmailBtn", "copyEmailLabel", "zeecareer00@gmail.com");
        setupCopy("copyPhoneBtn", "copyPhoneLabel", "+971 54 700 1216");

        // Email chooser: EVERY email entry point on the page opens the
        // same small screen asking Gmail / Outlook / Yahoo Mail /
        // Default Mail App / Copy, instead of jumping straight into the
        // default mail app. That covers the envelope icon + written address
        // zeecareer00@gmail.com in the contact list, and the envelope
        // icon in the footer Connect row. Each is tagged
        // data-email-chooser, and any mailto: link outside the chooser
        // itself is caught too, so no email symbol or address anywhere
        // can bypass the chooser. The hover Copy button beside the
        // email row is a separate button (not a mailto link) and keeps
        // copying directly. Without JavaScript the links still fall
        // back to plain mailto:.
        var mailOverlay = document.getElementById("mailChooserOverlay");
        var mailCloseBtn = document.getElementById("mailChooserClose");
        var mailCopyBtn = document.getElementById("mailChooserCopy");
        var mailCopyNote = document.getElementById("mailChooserCopyNote");
        var mailTrigger = null;
        var mailCopyTimer = null;

        // Prefill every compose option with a subject/body (from the
        // Get in Touch form), or reset to a blank compose when the
        // chooser is opened from an email icon/address.
        function setMailCompose(subject, body) {
          var to = "zeecareer00@gmail.com";
          var su = encodeURIComponent(subject || "");
          var bo = encodeURIComponent(body || "");
          var has = !!(subject || body);
          var urls = {
            gmail: "https://mail.google.com/mail/?view=cm&fs=1&to=" + to + (has ? "&su=" + su + "&body=" + bo : ""),
            outlook: "https://outlook.live.com/mail/0/deeplink/compose?to=" + to + (has ? "&subject=" + su + "&body=" + bo : ""),
            yahoo: "https://compose.mail.yahoo.com/?to=" + to + (has ? "&subject=" + su + "&body=" + bo : ""),
            "default": "mailto:" + to + (has ? "?subject=" + su + "&body=" + bo : "")
          };
          mailOverlay.querySelectorAll("a.mail-option[data-service]").forEach(function (option) {
            option.href = urls[option.getAttribute("data-service")];
          });
        }
        // ===== EMAIL CHOOSER: opens Gmail/Outlook/Yahoo/Default/Copy popup. =====
        function openMailChooser(trigger, subject, body) {
          mailTrigger = trigger || null;
          setMailCompose(subject, body);
          mailOverlay.hidden = false;
          // Next frame so the fade/slide transition runs from hidden.
          window.requestAnimationFrame(function () {
            mailOverlay.classList.add("open");
            mailCloseBtn.focus();
          });
          document.body.style.overflow = "hidden";
        }
        function closeMailChooser() {
          mailOverlay.classList.remove("open");
          document.body.style.overflow = "";
          clearTimeout(mailCopyTimer);
          mailCopyBtn.classList.remove("copied");
          mailCopyNote.textContent = "zeecareer00@gmail.com";
          window.setTimeout(function () {
            if (!mailOverlay.classList.contains("open")) mailOverlay.hidden = true;
          }, 200);
          if (mailTrigger) mailTrigger.focus();
        }
        document.querySelectorAll('a[data-email-chooser], a[href^="mailto:"]').forEach(function (link) {
          if (mailOverlay.contains(link)) return; // the Default Mail App option itself
          if (link.id === "contactMeBtn") return; // Contact Me opens the Get in Touch form instead
          link.setAttribute("aria-haspopup", "dialog");
          link.addEventListener("click", function (e) {
            e.preventDefault();
            openMailChooser(link);
          });
        });
        mailCloseBtn.addEventListener("click", closeMailChooser);
        mailOverlay.addEventListener("click", function (e) {
          if (e.target === mailOverlay) closeMailChooser();
        });
        // Choosing a service opens its compose screen; close the chooser
        // behind it so the page is clean when the visitor comes back.
        mailOverlay.querySelectorAll("a.mail-option").forEach(function (option) {
          option.addEventListener("click", function () {
            window.setTimeout(closeMailChooser, 0);
          });
        });
        mailCopyBtn.addEventListener("click", function () {
          function showCopied() {
            mailCopyNote.textContent = "Copied \u2713";
            mailCopyBtn.classList.add("copied");
            clearTimeout(mailCopyTimer);
            mailCopyTimer = setTimeout(closeMailChooser, 1000);
          }
          function fallbackCopy() {
            var ta = document.createElement("textarea");
            ta.value = "zeecareer00@gmail.com";
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand("copy"); showCopied(); } catch (e) {}
            document.body.removeChild(ta);
          }
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText("zeecareer00@gmail.com").then(showCopied, fallbackCopy);
          } else {
            fallbackCopy();
          }
        });
        document.addEventListener("keydown", function (e) {
          if (mailOverlay.hidden) return;
          if (e.key === "Escape") {
            closeMailChooser();
          } else if (e.key === "Tab") {
            // Keep tabbing inside the chooser while it is open.
            var focusables = mailOverlay.querySelectorAll("a.mail-option, button");
            var first = focusables[0];
            var last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) {
              e.preventDefault();
              last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }
        });

        // "Get in Touch" contact modal: the header Contact Me button
        // opens it (the email icons/address keep the chooser above).
        // Send Message validates, opens the visitor's mail app with the
        // filled subject and message prefilled to zeecareer00@gmail.com
        // (mailto, no email chooser), then shows only the Thank You
        // screen with a Done button — no backend.
        var contactBtn = document.getElementById("contactMeBtn");
        var contactOverlay = document.getElementById("contactOverlay");
        var contactCard = document.getElementById("contactCard");
        var contactForm = document.getElementById("contactForm");
        var contactError = document.getElementById("contactError");
        var contactFields = {
          name: document.getElementById("contactName"),
          email: document.getElementById("contactEmail"),
          subject: document.getElementById("contactSubject"),
          message: document.getElementById("contactMessage")
        };
        var contactTrigger = null;
        var contactTitle = document.getElementById("contactTitle");
        var contactSub = document.getElementById("contactSub");
        var contactThanks = document.getElementById("contactThanks");
        var contactThanksName = document.getElementById("contactThanksName");
        var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

        function showContactForm() {
          contactThanks.hidden = true;
          contactTitle.hidden = false;
          contactSub.hidden = false;
          contactForm.hidden = false;
        }
        // ===== CONTACT MODAL: opens "Get in Touch" form popup. =====
        function openContact(trigger) {
          contactTrigger = trigger || null;
          showContactForm();
          contactOverlay.hidden = false;
          window.requestAnimationFrame(function () {
            contactOverlay.classList.add("open");
            contactFields.name.focus();
          });
          document.body.style.overflow = "hidden";
        }
        function closeContact(restoreFocus) {
          contactOverlay.classList.remove("open");
          contactCard.style.setProperty("--tilt-x", "0deg");
          contactCard.style.setProperty("--tilt-y", "0deg");
          document.body.style.overflow = "";
          window.setTimeout(function () {
            if (!contactOverlay.classList.contains("open")) contactOverlay.hidden = true;
          }, 260);
          if (restoreFocus !== false && contactTrigger) contactTrigger.focus();
        }
        contactBtn.addEventListener("click", function (e) {
          e.preventDefault();
          openContact(contactBtn);
        });
        document.getElementById("contactClose").addEventListener("click", function () { closeContact(); });
        document.getElementById("contactCancel").addEventListener("click", function () { closeContact(); });
        contactOverlay.addEventListener("click", function (e) {
          if (e.target === contactOverlay) closeContact();
        });
        document.addEventListener("keydown", function (e) {
          if (contactOverlay.hidden || !contactOverlay.classList.contains("open")) return;
          if (e.key === "Escape") {
            closeContact();
          } else if (e.key === "Tab") {
            var focusables = Array.prototype.filter.call(
              contactOverlay.querySelectorAll("button, input, textarea"),
              function (el) { return el.offsetParent !== null; }
            );
            var first = focusables[0];
            var last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) {
              e.preventDefault();
              last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }
        });
        // Gentle 3D tilt following the pointer on desktop only.
        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
          contactOverlay.addEventListener("pointermove", function (e) {
            if (reduceMotion.matches || !contactOverlay.classList.contains("open")) return;
            var r = contactCard.getBoundingClientRect();
            var px = (e.clientX - r.left) / r.width - 0.5;
            var py = (e.clientY - r.top) / r.height - 0.5;
            contactCard.style.setProperty("--tilt-y", (px * 3).toFixed(2) + "deg");
            contactCard.style.setProperty("--tilt-x", (-py * 3).toFixed(2) + "deg");
          });
          contactOverlay.addEventListener("pointerleave", function () {
            contactCard.style.setProperty("--tilt-x", "0deg");
            contactCard.style.setProperty("--tilt-y", "0deg");
          });
        }
        Object.keys(contactFields).forEach(function (key) {
          contactFields[key].addEventListener("input", function () {
            contactFields[key].removeAttribute("aria-invalid");
            contactError.hidden = true;
          });
        });
        // ===== CONTACT FORM SUBMIT: validates fields, opens mail app (mailto prefilled), then shows Thank You screen only. =====
        contactForm.addEventListener("submit", function (e) {
          e.preventDefault();
          var values = {};
          var firstInvalid = null;
          Object.keys(contactFields).forEach(function (key) {
            values[key] = contactFields[key].value.trim();
            var valid = values[key].length > 0 &&
              (key !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values[key]));
            if (valid) {
              contactFields[key].removeAttribute("aria-invalid");
            } else {
              contactFields[key].setAttribute("aria-invalid", "true");
              if (!firstInvalid) firstInvalid = contactFields[key];
            }
          });
          if (firstInvalid) {
            contactError.textContent = firstInvalid === contactFields.email && values.email
              ? "Please enter a valid email address."
              : "Please fill in all fields before sending.";
            contactError.hidden = false;
            firstInvalid.focus();
            return;
          }
          contactError.hidden = true;
          var body = "Hi Zeeshan,\n\n" + values.message +
            "\n\n\u2014 " + values.name + " (" + values.email + ")";
          contactThanksName.textContent = values.name;
          contactTitle.hidden = true;
          contactSub.hidden = true;
          contactForm.hidden = true;
          contactThanks.hidden = false;
          document.getElementById("contactDone").focus();
          // Open the visitor's mail app directly, prefilled — no chooser.
          window.location.href = "mailto:zeecareer00@gmail.com?subject=" +
            encodeURIComponent(values.subject) + "&body=" + encodeURIComponent(body);
        });
        // ===== THANK YOU BUTTON: Done closes the modal. =====
        document.getElementById("contactDone").addEventListener("click", function () {
          closeContact();
        });

        // One shared Stack tooltip, appended to <body> and positioned with
        // position:fixed. Its final left/top are computed from the icon's
        // viewport rect and the tooltip's own measured size at the moment it
        // is shown, then clamped inside the viewport — before it becomes
        // visible. Nothing about its position is animated or inherited from
        // the icon (no hover scale, no panel overflow clipping, no shift
        // left over from a previous hover), so every show lands in exactly
        // the same fully-visible place.
        var stackItems = document.querySelectorAll(".stack-item");
        var stackTip = document.createElement("div");
        stackTip.className = "stack-tip";
        stackTip.setAttribute("aria-hidden", "true");
        document.body.appendChild(stackTip);
        var tipItem = null;

        // ===== STACK TOOLTIPS: skill name label shown on hover/tap of icons. =====
        function positionTip() {
          if (!tipItem) return;
          var icon = tipItem.getBoundingClientRect();
          var tipW = stackTip.offsetWidth;
          var tipH = stackTip.offsetHeight;
          var margin = 8;
          var left = icon.left + icon.width / 2 - tipW / 2;
          left = Math.max(margin, Math.min(left, window.innerWidth - tipW - margin));
          var top = icon.top - tipH - 10;
          if (top < margin) top = icon.bottom + 10;
          stackTip.style.left = left + "px";
          stackTip.style.top = top + "px";
        }
        function showTip(item) {
          var label = item.querySelector(".tip");
          stackTip.textContent = label ? label.textContent : item.getAttribute("aria-label") || "";
          tipItem = item;
          // Measure with the real text in place, position, then reveal.
          positionTip();
          stackTip.classList.add("visible");
        }
        function hideTip(item) {
          if (item && tipItem !== item) return;
          tipItem = null;
          stackTip.classList.remove("visible");
        }
        stackItems.forEach(function (item) {
          item.addEventListener("pointerenter", function () { showTip(item); });
          item.addEventListener("pointerleave", function () { hideTip(item); });
          item.addEventListener("focus", function () { showTip(item); });
          item.addEventListener("blur", function () { hideTip(item); });
          item.addEventListener("click", function () { showTip(item); });
        });
        document.addEventListener("pointerdown", function (e) {
          if (tipItem && !tipItem.contains(e.target)) hideTip();
        });
        document.addEventListener("keydown", function (e) {
          if (e.key === "Escape") hideTip();
        });
        // Keep the tooltip glued to its icon while the page moves under it.
        var tipTicking = false;
        function repositionTip() {
          if (!tipTicking) {
            tipTicking = true;
            window.requestAnimationFrame(function () {
              tipTicking = false;
              if (tipItem) positionTip();
            });
          }
        }
        window.addEventListener("scroll", repositionTip, { passive: true });
        window.addEventListener("resize", repositionTip);

        // Experience expand / close buttons: toggle each entry's bullet
        // points and skill tags. Entries start closed; the visitor clicks
        // the chevron to open and read them, and it rotates up when open. Company logo links are untouched, so they
        // still open the official websites.
        document.querySelectorAll(".entry-toggle").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var entry = btn.closest(".sub-entry, .entry");
            var details = document.getElementById(btn.getAttribute("aria-controls"));
            var collapsed = entry.classList.toggle("collapsed");
            btn.setAttribute("aria-expanded", collapsed ? "false" : "true");
            var label = btn.getAttribute("aria-label") || "";
            btn.setAttribute("aria-label", label.replace(collapsed ? "Collapse" : "Expand", collapsed ? "Expand" : "Collapse"));
            if (details) {
              details.setAttribute("aria-hidden", collapsed ? "true" : "false");
              if ("inert" in details) details.inert = collapsed;
            }
          });
        });

        // Clicking a project name (or its <> icon) also expands / closes
        // it, not only the small chevron on the right.
        document.querySelectorAll(".project-entry .company-row").forEach(function (row) {
          row.addEventListener("click", function (e) {
            if (e.target.closest("a, button")) return;
            var btn = row.querySelector(".entry-toggle");
            if (btn) btn.click();
          });
        });

        // Blog "Read more" buttons: expand / close each post's full text.
        // Delegated from the list, so posts added later (see the template
        // comment in the Blogs markup) work without new script.
        var blogList = document.getElementById("blogList");
        if (blogList) {
          blogList.addEventListener("click", function (e) {
            var btn = e.target.closest(".blog-readmore");
            if (!btn) {
              // Clicking a card's cover or title toggles it too.
              var card = e.target.closest(".blog-card, .blog-entry");
              if (card && e.target.closest(".blog-cover, .blog-title")) {
                btn = card.querySelector(".blog-readmore");
              }
            }
            if (!btn) return;
            var entry = btn.closest(".blog-card, .blog-entry");
            var details = document.getElementById(btn.getAttribute("aria-controls"));
            var collapsed = entry.classList.toggle("collapsed");
            btn.setAttribute("aria-expanded", collapsed ? "false" : "true");
            var label = btn.querySelector(".blog-readmore-label");
            if (label) label.textContent = collapsed ? "Read more" : "Show less";
            if (details) {
              details.setAttribute("aria-hidden", collapsed ? "true" : "false");
              if ("inert" in details) details.inert = collapsed;
            }
          });
        }

        // ===== PAGE NAVIGATION: Home / Projects / Blogs views switching (hash routing). =====
        // Page routing: Projects and Blogs are their own pages/views,
        // not sections on the home page. Clicking Projects or Blogs
        // (header, mobile menu, footer Quick Links) opens that page at
        // #projects / #blogs, with the same header and footer. The MZA
        // logo or the browser back button returns home; section links
        // like Experience jump back home and scroll to that section.
        // Scroll positions are remembered per page so browser
        // back/forward lands where the visitor left off.
        var views = {
          home: {
            el: document.getElementById("homeView"),
            heading: document.getElementById("homeHeading"),
            title: "Zeeshan Ansari \u2014 Portfolio",
            scrollY: 0
          },
          projects: {
            el: document.getElementById("projectsView"),
            heading: document.getElementById("projectsHeading"),
            title: "Projects \u2014 Zeeshan Ansari",
            scrollY: 0
          },
          blogs: {
            el: document.getElementById("blogsView"),
            heading: document.getElementById("blogsHeading"),
            title: "Blogs \u2014 Zeeshan Ansari",
            scrollY: 0
          }
        };
        var currentView = null;
        var routeIntent = null;

        function jumpTo(y) {
          try { window.scrollTo({ top: y, left: 0, behavior: "instant" }); }
          catch (e) { window.scrollTo(0, y); }
        }

        // Clicks switch the view directly in JavaScript instead of
        // relying only on the browser changing the URL hash. Inside
        // some embedded / sandboxed frames a hash-only link can be
        // swallowed by the host shell, which left Projects and Blogs
        // looking dead even though the pages were present. The hash is
        // still written (when the frame allows it) so back/forward and
        // deep links keep working.
        function rememberHash(href) {
          if (window.location.hash === href) return;
          try { window.history.pushState(null, "", href); }
          catch (e) {
            try { window.location.hash = href; } catch (ignored) {}
          }
        }

        document.querySelectorAll('a[href^="#"]').forEach(function (link) {
          link.addEventListener("click", function (e) {
            var href = link.getAttribute("href");
            if (href === "#projects" || href === "#blogs") {
              e.preventDefault();
              routeIntent = "page-top";
              rememberHash(href);
              if (currentView === href.slice(1)) {
                routeIntent = null;
                window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
              } else {
                showView(href.slice(1), href);
              }
            } else if (href === "#top" || href === "#") {
              e.preventDefault();
              routeIntent = "home-top";
              rememberHash("#top");
              if (currentView === "home") {
                routeIntent = null;
                window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
              } else {
                showView("home", "#top");
              }
            } else {
              e.preventDefault();
              routeIntent = "home-anchor";
              rememberHash(href);
              if (currentView === "home") {
                routeIntent = null;
                var target = document.getElementById(href.slice(1));
                if (target) target.scrollIntoView({ behavior: "smooth" });
              } else {
                showView("home", href);
              }
            }
          });
        });

        function renderRoute() {
          var hash = window.location.hash;
          var nextView = hash === "#projects" ? "projects"
            : hash === "#blogs" ? "blogs" : "home";
          showView(nextView, hash);
        }

        function showView(nextView, hash) {
          if (nextView === currentView) { routeIntent = null; return; }
          if (currentView) views[currentView].scrollY = window.scrollY;
          var intent = routeIntent;
          routeIntent = null;
          var fromView = currentView;
          currentView = nextView;
          Object.keys(views).forEach(function (name) {
            views[name].el.hidden = name !== nextView;
            views[name].el.classList.remove("view-enter");
          });
          // Restart the fade/rise transition on the incoming page
          // (skipped on first load so the home page opens settled).
          if (fromView !== null) {
            void views[nextView].el.offsetWidth;
            views[nextView].el.classList.add("view-enter");
          }
          document.title = views[nextView].title;
          document.querySelectorAll('a[href="#projects"], a[href="#blogs"]').forEach(function (link) {
            if (link.getAttribute("href") === "#" + nextView) {
              link.setAttribute("aria-current", "page");
            } else {
              link.removeAttribute("aria-current");
            }
          });
          if (nextView !== "home") {
            jumpTo(intent === "page-top" || fromView === null ? 0 : views[nextView].scrollY);
            if (intent === "page-top") views[nextView].heading.focus({ preventScroll: true });
          } else if (fromView && fromView !== "home") {
            var target = hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
            if (intent === "home-top" || hash === "#top") {
              jumpTo(0);
              if (intent === "home-top") views.home.heading.focus({ preventScroll: true });
            } else if (intent === "home-anchor" && target && views.home.el.contains(target)) {
              try { target.scrollIntoView({ behavior: "instant" }); }
              catch (e) { target.scrollIntoView(); }
            } else {
              jumpTo(views.home.scrollY);
            }
          }
          updateHeader();
        }
        window.addEventListener("hashchange", renderRoute);
        window.addEventListener("popstate", renderRoute);
        renderRoute();

        var roles = ["Hardware Engineer", "IT Help Desk", "Computer Technician", "Software Engineer"];
        var typed = document.getElementById("typed");
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          var roleIndex = 0, charIndex = roles[0].length, deleting = true;
          function tick() {
            var word = roles[roleIndex];
            if (deleting) {
              charIndex--;
              typed.textContent = word.slice(0, charIndex);
              if (charIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                setTimeout(tick, 350);
                return;
              }
              setTimeout(tick, 40);
            } else {
              word = roles[roleIndex];
              charIndex++;
              typed.textContent = word.slice(0, charIndex);
              if (charIndex === word.length) {
                deleting = true;
                setTimeout(tick, 1800);
                return;
              }
              setTimeout(tick, 75);
            }
          }
          setTimeout(tick, 1800);
        }
      })();
