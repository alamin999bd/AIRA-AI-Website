/**
 * AIRA AI — Site behaviour
 * ----------------------------------------------------------------------------
 * Vanilla JavaScript, no dependencies, no network requests.
 *
 *  1. Language switching (English / বাংলা) with persisted preference
 *  2. Configuration hydration: real links only for configured values,
 *     informative dialogs for anything still marked as a placeholder
 *  3. Navigation: header state, mobile drawer, scroll-spy, scroll reveal
 *  4. Features filter, app preview tabs, neural agent explorer, FAQ accordion
 *  5. Feedback form: validation + mailto hand-off (or copy-ready fallback)
 *  6. Accessible modal, toast, back-to-top
 */
(function () {
  "use strict";

  var root = document.documentElement;
  var doc = document;
  var cfg = window.AIRA_CONFIG || {};
  var dict = window.AIRA_I18N || { en: {}, bn: {} };

  /* ------------------------------------------------------------------ *
   * Early safety net: if this file fails before boot, reveal everything
   * that was hidden for the scroll-reveal animation.
   * ------------------------------------------------------------------ */
  window.addEventListener("error", function () {
    if (!window.__airaReady) root.classList.remove("js");
  });

  /* ------------------------------------------------------------------ *
   * Small helpers
   * ------------------------------------------------------------------ */
  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }
  function getPath(obj, path) {
    if (!obj || !path) return undefined;
    var parts = String(path).split(".");
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null) return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }
  function clean(v) { return v == null ? "" : String(v).trim(); }
  /** Anything still written as [PLACEHOLDER] or containing YOUR_ is not configured. */
  function isPh(v) {
    if (v == null) return true;
    var s = clean(v);
    if (!s) return true;
    return /^\[.*\]$/.test(s) || /YOUR_/.test(s);
  }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  function storeGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function storeSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* private mode / storage disabled */ }
  }
  function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(v); }

  /* Page context: index is "home"; legal and 404 pages set body[data-page]. */
  var page = (doc.body && doc.body.getAttribute("data-page")) || "home";
  var isHome = page === "home";
  var homePrefix = isHome ? "" : "index.html";

  /* ------------------------------------------------------------------ *
   * Language
   * ------------------------------------------------------------------ */
  var EN = dict.en || {};
  var BN = dict.bn || {};
  var BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  var STORE_LANG = "aira-lang";
  var STORE_MOTION = "aira-motion";

  var currentLang = (function () {
    var stored = storeGet(STORE_LANG);
    return stored === "bn" ? "bn" : "en";
  })();

  function lookup(lang, key) {
    var src = lang === "bn" ? BN : EN;
    var parts = String(key).split(".");
    var cur = src;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null) return undefined;
      cur = cur[parts[i]];
    }
    return typeof cur === "string" ? cur : undefined;
  }

  /** Translate a dotted key; {vars} are interpolated. Falls back to English, then the key. */
  function t(key, vars) {
    var raw = lookup(currentLang, key);
    if (raw == null) raw = lookup("en", key);
    if (raw == null) return key;
    if (vars) {
      raw = raw.replace(/\{(\w+)\}/g, function (m, name) {
        return vars[name] != null ? String(vars[name]) : m;
      });
    }
    return raw;
  }

  /** Convert Latin digits to Bangla numerals when Bangla is active. */
  function num(value) {
    var s = String(value);
    if (currentLang !== "bn") return s;
    return s.replace(/\d/g, function (d) { return BN_DIGITS[Number(d)]; });
  }

  /* Keys whose text depends on live state, so applyLanguage defers them. */
  var DYNAMIC_KEYS = {
    "features.showing": 1,
    "app.previewOf": 1,
    "footer.rights": 1,
    "legal.effective": 1
  };

  function applyLanguage(lang) {
    currentLang = lang === "bn" ? "bn" : "en";
    root.setAttribute("lang", currentLang);

    $all("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (DYNAMIC_KEYS[key]) return;
      el.textContent = t(key);
    });
    $all("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    $all("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    $all("[data-i18n-title]").forEach(function (el) {
      el.setAttribute("title", t(el.getAttribute("data-i18n-title")));
    });

    // Document title + description depend on the page.
    var titleKey = isHome ? "meta.title" : page + ".metaTitle";
    var descKey = isHome ? "meta.description" : page + ".metaDesc";
    if (lookup(currentLang, titleKey) != null) doc.title = t(titleKey);
    var descEl = $('meta[name="description"]');
    if (descEl && lookup(currentLang, descKey) != null) descEl.setAttribute("content", t(descKey));
    var ogLocale = $('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute("content", currentLang === "bn" ? "bn_BD" : "en_US");

    // Language buttons (header, mobile drawer, footer)
    $all("[data-lang]").forEach(function (btn) {
      var on = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });

    // Links whose destination includes localized text (WhatsApp greeting)
    resolveLinks();
    hydrateLinks();

    renderDynamicText();
    syncMenuLabel();
  }

  function setLang(lang) {
    lang = lang === "bn" ? "bn" : "en";
    if (lang === currentLang) return;
    storeSet(STORE_LANG, lang);
    applyLanguage(lang);
  }

  /* ------------------------------------------------------------------ *
   * Configuration → links
   * ------------------------------------------------------------------ */
  var SOCIAL_BASE = {
    x: "https://x.com/",
    instagram: "https://www.instagram.com/",
    youtube: "https://www.youtube.com/@",
    linkedin: "https://www.linkedin.com/in/",
    github: "https://github.com/"
  };
  var links = { whatsapp: null, telegram: null, email: null, download: null, social: {} };

  function cleanHandle(v) {
    var s = clean(v);
    if (!s || isPh(s)) return "";
    s = s.replace(/^https?:\/\/(www\.)?(x|twitter|instagram|youtube|linkedin|github)\.com\//i, "");
    s = s.replace(/^@/, "").replace(/^in\//, "").replace(/\/+$/, "");
    return /^[A-Za-z0-9._-]{2,60}$/.test(s) ? s : "";
  }

  function resolveLinks() {
    var c = cfg.contact || {};
    var s = cfg.social || {};
    var app = cfg.app || {};

    links.whatsapp = null;
    var wa = clean(c.whatsapp);
    if (!isPh(wa)) {
      var digits = wa.replace(/\D/g, "");
      if (digits.length >= 7 && digits.length <= 15) {
        links.whatsapp = "https://wa.me/" + digits + "?text=" + encodeURIComponent(t("contact.whatsapp.message"));
      }
    }

    links.telegram = null;
    var tg = clean(c.telegram);
    if (!isPh(tg)) {
      tg = tg.replace(/^https?:\/\/(t\.me|telegram\.me)\//i, "").replace(/^@/, "").replace(/[/?#].*$/, "");
      if (/^[A-Za-z0-9_]{3,40}$/.test(tg)) links.telegram = "https://t.me/" + tg;
    }

    links.email = null;
    var em = clean(c.email);
    if (!isPh(em) && isEmail(em)) links.email = em;

    links.download = null;
    var apk = clean(app.apkUrl);
    if (!isPh(apk)) {
      var safe = /^https?:\/\/[^\s]+$/i.test(apk) || /^(\.{1,2}\/|\/)?[A-Za-z0-9._~%/-]+\.apk(\?[^\s]*)?$/i.test(apk);
      if (safe) links.download = apk;
    }

    links.social = {};
    Object.keys(SOCIAL_BASE).forEach(function (key) {
      var handle = cleanHandle(s[key]);
      links.social[key] = handle ? SOCIAL_BASE[key] + handle : null;
    });
  }

  function hydrateLinks() {
    $all("[data-contact]").forEach(function (a) {
      var type = a.getAttribute("data-contact");
      var url = links[type];
      if (url) {
        a.setAttribute("href", type === "email" ? "mailto:" + url : url);
        a.classList.add("is-configured");
        a.classList.remove("is-placeholder");
        a.removeAttribute("aria-haspopup");
        if (type === "whatsapp" || type === "telegram") {
          a.setAttribute("target", "_blank");
          a.setAttribute("rel", "noopener noreferrer");
        } else {
          a.removeAttribute("target");
          if (type === "email") a.removeAttribute("rel");
        }
      } else {
        a.setAttribute("href", homePrefix + "#contact");
        a.classList.add("is-placeholder");
        a.classList.remove("is-configured");
        a.removeAttribute("target");
        a.setAttribute("aria-haspopup", "dialog");
      }
    });

    $all("[data-social]").forEach(function (a) {
      var key = a.getAttribute("data-social");
      var url = links.social[key];
      if (url) {
        a.setAttribute("href", url);
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noopener noreferrer");
        a.classList.add("is-configured");
        a.classList.remove("is-placeholder");
        a.removeAttribute("aria-haspopup");
      } else {
        a.setAttribute("href", homePrefix + "#contact");
        a.removeAttribute("target");
        a.classList.add("is-placeholder");
        a.classList.remove("is-configured");
        a.setAttribute("aria-haspopup", "dialog");
      }
    });

    $all("[data-download]").forEach(function (a) {
      if (links.download) {
        a.setAttribute("href", links.download);
        a.classList.add("is-configured");
        a.classList.remove("is-placeholder");
        a.removeAttribute("aria-haspopup");
        if (/^https?:\/\//i.test(links.download)) {
          a.setAttribute("rel", "noopener noreferrer");
        } else {
          a.setAttribute("download", "");
        }
      } else {
        a.setAttribute("href", homePrefix + "#app");
        a.classList.add("is-placeholder");
        a.classList.remove("is-configured");
        a.removeAttribute("download");
        a.setAttribute("aria-haspopup", "dialog");
      }
    });
  }

  /* ------------------------------------------------------------------ *
   * Configuration → text placeholders
   * ------------------------------------------------------------------ */
  function hydrateConfig() {
    $all("[data-config]").forEach(function (el) {
      var v = getPath(cfg, el.getAttribute("data-config"));
      el.textContent = Array.isArray(v) ? v.join(", ") : (v == null ? "" : String(v));
    });

    $all('[data-when="placeholder"]').forEach(function (el) {
      var show;
      if (el.hasAttribute("data-config-path")) {
        show = isPh(getPath(cfg, el.getAttribute("data-config-path")));
      } else if (el.getAttribute("data-config-group") === "social") {
        var social = cfg.social || {};
        show = Object.keys(SOCIAL_BASE).some(function (k) { return isPh(social[k]); });
      } else {
        show = true;
      }
      el.hidden = !show;
    });

    $all("[data-config-wrap]").forEach(function (el) {
      var ph = isPh(getPath(cfg, el.getAttribute("data-config-wrap")));
      el.classList.toggle("is-placeholder", ph);
      el.classList.toggle("is-configured", !ph);
    });
  }

  function renderReleaseNotes() {
    var list = $("#release-notes-list");
    if (!list) return;
    var notes = (cfg.app && Array.isArray(cfg.app.releaseNotes)) ? cfg.app.releaseNotes : [];
    var cleaned = notes.map(function (n) { return clean(n); }).filter(Boolean);
    if (!cleaned.length) cleaned = (notes.length ? notes : ["[RELEASE_NOTE_1]", "[RELEASE_NOTE_2]"]).map(clean).filter(Boolean);

    list.textContent = "";
    cleaned.forEach(function (note) {
      var li = doc.createElement("li");
      var code = doc.createElement("code");
      code.textContent = note;
      li.appendChild(code);
      if (isPh(note)) {
        li.appendChild(doc.createTextNode(" "));
        var tag = doc.createElement("span");
        tag.className = "ph-tag";
        tag.textContent = t("common.placeholder");
        li.appendChild(tag);
      }
      list.appendChild(li);
    });
  }

  function renderLegalMeta() {
    $all("[data-legal-effective]").forEach(function (el) {
      var date = getPath(cfg, "legal.effectiveDate");
      el.textContent = t("legal.effective", { date: isPh(date) ? "[EFFECTIVE_DATE]" : clean(date) });
    });
  }

  /**
   * Sync canonical / Open Graph / structured-data URLs with config.siteUrl.
   * While siteUrl is still a placeholder, canonical + og:url + JSON-LD are
   * removed (so crawlers never see "[YOUR_WEBSITE_URL]" or a bogus relative
   * canonical) and social images fall back to the bundled relative asset.
   */
  function hydrateHeadUrls() {
    var site = clean(cfg.siteUrl).replace(/\/+$/, "");
    var configured = !isPh(site) && /^https?:\/\/[^\s]+$/i.test(site);

    $all('link[rel="canonical"], meta[property="og:url"]').forEach(function (el) {
      var attr = el.hasAttribute("href") ? "href" : "content";
      var v = el.getAttribute(attr) || "";
      if (v.indexOf("[YOUR_WEBSITE_URL]") === -1) return;
      if (configured) el.setAttribute(attr, v.split("[YOUR_WEBSITE_URL]").join(site));
      else if (el.parentNode) el.parentNode.removeChild(el);
    });

    $all('meta[property="og:image"], meta[name="twitter:image"]').forEach(function (el) {
      var v = el.getAttribute("content") || "";
      if (v.indexOf("[YOUR_WEBSITE_URL]") === -1) return;
      el.setAttribute("content", configured ? v.split("[YOUR_WEBSITE_URL]").join(site) : v.replace("[YOUR_WEBSITE_URL]/", ""));
    });

    $all('script[type="application/ld+json"]').forEach(function (s) {
      if (s.textContent.indexOf("[YOUR_WEBSITE_URL]") === -1) return;
      if (configured) s.textContent = s.textContent.split("[YOUR_WEBSITE_URL]").join(site);
      else if (s.parentNode) s.parentNode.removeChild(s);
    });
  }

  /* ------------------------------------------------------------------ *
   * Modal dialog (placeholder notices + copy-ready feedback)
   * ------------------------------------------------------------------ */
  var dialog = $("#info-dialog");
  var dialogLastFocus = null;
  var dialogCopyState = { text: "", copiedLabel: "" };

  var PLACEHOLDER_DIALOG = {
    whatsapp: { bodyKey: "dialog.wa", icon: "#i-whatsapp" },
    telegram: { bodyKey: "dialog.tg", icon: "#i-send" },
    email: { bodyKey: "dialog.email", icon: "#i-mail" },
    social: { bodyKey: "dialog.social", icon: "#i-globe" },
    download: { bodyKey: "dialog.download", icon: "#i-download" }
  };

  function setDialogIcon(href) {
    var use = dialog ? $("#dialog-icon use", dialog) : null;
    if (use) use.setAttribute("href", href);
  }

  function openDialog(opts) {
    if (!dialog) return;
    if (dialog.open) dialog.close();
    dialogLastFocus = doc.activeElement;

    $("#dialog-title", dialog).textContent = opts.title || "";
    $("#dialog-body", dialog).textContent = opts.body || "";
    setDialogIcon(opts.icon || "#i-info");

    var copyWrap = $("#dialog-copy-wrap", dialog);
    dialogCopyState.text = opts.copyText || "";
    dialogCopyState.copiedLabel = opts.copiedLabel || t("dialog.copied");
    if (copyWrap) copyWrap.hidden = !opts.copyText;
    if (opts.copyText) {
      $("#dialog-copy-text", dialog).textContent = opts.copyText;
      $("#dialog-copy-label", dialog).textContent = opts.copyLabel || t("dialog.copy");
    }

    var action = $("#dialog-action", dialog);
    if (action) {
      action.setAttribute("href", opts.actionHref || (homePrefix + "#contact"));
      var span = $("span", action);
      if (span) span.textContent = opts.actionLabel || t("dialog.contact");
    }

    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    doc.body.classList.add("modal-open");

    var closeBtn = $(".modal-close", dialog);
    if (closeBtn) closeBtn.focus();
  }

  function closeDialog(restoreFocus) {
    if (!dialog) return;
    var wasOpen = !!dialog.open;
    if (typeof dialog.close === "function" && dialog.open) dialog.close();
    else dialog.removeAttribute("open");
    // Some WebViews close the dialog without delivering the async "close" event,
    // so clean up synchronously (onDialogClosed is idempotent).
    if (wasOpen) onDialogClosed(restoreFocus !== false);
  }

  function onDialogClosed(restoreFocus) {
    doc.body.classList.remove("modal-open");
    if (restoreFocus !== false && dialogLastFocus && typeof dialogLastFocus.focus === "function" && doc.contains(dialogLastFocus)) {
      dialogLastFocus.focus();
    }
    dialogLastFocus = null;
  }

  function openPlaceholderDialog(type) {
    var info = PLACEHOLDER_DIALOG[type] || {};
    openDialog({
      title: t("dialog.placeholderTitle"),
      body: t(info.bodyKey || "dialog.placeholderGeneric"),
      icon: info.icon || "#i-info",
      actionHref: homePrefix + "#contact",
      actionLabel: t("dialog.contact")
    });
  }

  function openFeedbackDialog(subject, body) {
    openDialog({
      title: t("dialog.feedbackTitle"),
      body: t("dialog.feedbackBody"),
      icon: "#i-mail",
      copyText: "Subject: " + subject + "\n\n" + body,
      copyLabel: t("dialog.feedbackCopy"),
      copiedLabel: t("dialog.feedbackCopied"),
      actionHref: homePrefix + "#contact",
      actionLabel: t("dialog.contact")
    });
  }

  function initDialog() {
    if (!dialog) return;
    $all("[data-dialog-close]", dialog).forEach(function (btn) {
      btn.addEventListener("click", function () { closeDialog(true); });
    });
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) closeDialog(true); // backdrop click
    });
    dialog.addEventListener("cancel", function (e) {
      e.preventDefault();
      closeDialog(true);
    });
    dialog.addEventListener("close", function () {
      // Native close (e.g. form[method=dialog]); skip if another dialog reopened meanwhile.
      if (!dialog.open) onDialogClosed(true);
    });

    var action = $("#dialog-action", dialog);
    if (action) {
      action.addEventListener("click", function () {
        // Close without restoring focus so the browser can follow the link / scroll.
        closeDialog(false);
      });
    }

    var copyBtn = $("#dialog-copy", dialog);
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var text = dialogCopyState.text;
        if (!text) return;
        copyToClipboard(text).then(function (ok) {
          if (ok) {
            $("#dialog-copy-label", dialog).textContent = dialogCopyState.copiedLabel;
            showToast(dialogCopyState.copiedLabel);
          } else {
            showToast(t("dialog.copyFailed"));
            selectNodeText($("#dialog-copy-text", dialog));
          }
        });
      });
    }
  }

  /* ------------------------------------------------------------------ *
   * Clipboard + toast
   * ------------------------------------------------------------------ */
  function legacyCopy(text) {
    try {
      var ta = doc.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      ta.style.opacity = "0";
      doc.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      var ok = doc.execCommand("copy");
      doc.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  function copyToClipboard(text) {
    return new Promise(function (resolve) {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(
          function () { resolve(true); },
          function () { resolve(legacyCopy(text)); }
        );
      } else {
        resolve(legacyCopy(text));
      }
    });
  }

  function selectNodeText(node) {
    if (!node || !window.getSelection || !doc.createRange) return;
    try {
      var range = doc.createRange();
      range.selectNodeContents(node);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    } catch (e) { /* ignore */ }
  }

  var toastEl = $("#toast");
  var toastTimer = 0;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toastEl.classList.remove("is-visible"); }, 3000);
  }

  /* ------------------------------------------------------------------ *
   * Header, mobile menu, scroll spy, back-to-top
   * ------------------------------------------------------------------ */
  var header = $("#site-header");
  var menuToggle = $("#menu-toggle");
  var mobileMenu = $("#mobile-menu");
  var toTop = $("#to-top");
  var menuOpen = false;
  var scrollTicking = false;

  function syncMenuLabel() {
    if (!menuToggle) return;
    menuToggle.setAttribute("aria-label", t(menuOpen ? "a11y.closeMenu" : "a11y.openMenu"));
  }

  function openMenu() {
    if (!mobileMenu || !menuToggle) return;
    menuOpen = true;
    mobileMenu.classList.add("is-open");
    mobileMenu.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
    doc.body.classList.add("menu-open");
    syncMenuLabel();
    var firstLink = $(".mobile-link", mobileMenu);
    if (firstLink) window.setTimeout(function () { if (menuOpen) firstLink.focus(); }, 180);
  }

  function closeMenu(restoreFocus) {
    if (!mobileMenu || !menuToggle || !menuOpen) return;
    menuOpen = false;
    mobileMenu.classList.remove("is-open");
    mobileMenu.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    doc.body.classList.remove("menu-open");
    syncMenuLabel();
    if (restoreFocus) menuToggle.focus();
  }

  function onScroll() {
    var y = window.pageYOffset || root.scrollTop || 0;
    if (header) header.classList.toggle("is-scrolled", y > 24);
    if (toTop) toTop.classList.toggle("is-visible", y > 640);
    scrollTicking = false;
  }

  function initHeader() {
    if (header) {
      if (!isHome) header.classList.add("is-solid");
      header.classList.toggle("is-scrolled", (window.pageYOffset || 0) > 24);
    }
    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener("click", function () {
        if (menuOpen) closeMenu(true); else openMenu();
      });
    }
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuOpen) closeMenu(true);
    });
    doc.addEventListener("click", function (e) {
      if (!menuOpen) return;
      var tgt = e.target;
      if (!tgt || !tgt.closest) return;
      if (mobileMenu.contains(tgt) && tgt.closest("a")) closeMenu(false);
      else if (!mobileMenu.contains(tgt) && !tgt.closest("#menu-toggle")) closeMenu(false);
    });
    window.addEventListener("scroll", function () {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(onScroll);
      }
    }, { passive: true });
    window.addEventListener("resize", function () {
      if (menuOpen && window.innerWidth > 1120) closeMenu(false);
    }, { passive: true });
    onScroll();
  }

  function initScrollSpy() {
    if (!isHome || !("IntersectionObserver" in window)) return;
    var ids = ["features", "neural", "about", "app", "roadmap", "faq", "contact"];
    var navLinks = $all(".primary-nav .nav-link");
    var sections = ids.map(function (id) { return doc.getElementById(id); }).filter(Boolean);
    if (!sections.length || !navLinks.length) return;

    var visible = {};
    function setCurrent(id) {
      navLinks.forEach(function (link) {
        var match = link.getAttribute("href") === "#" + id;
        link.classList.toggle("is-current", match);
        if (match) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { visible[entry.target.id] = entry.isIntersecting; });
      var current = "";
      ids.forEach(function (id) { if (visible[id]) current = id; });
      setCurrent(current);
    }, { rootMargin: "-42% 0px -52% 0px", threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }

  function initToTop() {
    if (!toTop) return;
    toTop.addEventListener("click", function () {
      var reduce = prefersReducedMotion();
      try {
        window.scrollTo({ top: 0, left: 0, behavior: reduce ? "auto" : "smooth" });
      } catch (e) {
        window.scrollTo(0, 0);
      }
      if (window.history && history.replaceState && window.location.hash) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
      var brand = $(".site-header .brand");
      if (reduce && brand) brand.focus();
    });
  }

  /* ------------------------------------------------------------------ *
   * Scroll reveal
   * ------------------------------------------------------------------ */
  function initReveal() {
    var items = $all("[data-reveal]");
    if (!items.length) return;
    if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    items.forEach(function (el) { io.observe(el); });
  }

  function isInViewport(el, ratio) {
    var r = el.getBoundingClientRect();
    var vh = window.innerHeight || root.clientHeight;
    return r.top < vh * (ratio || 0.94) && r.bottom > 0;
  }

  /* ------------------------------------------------------------------ *
   * Feature filters
   * ------------------------------------------------------------------ */
  var filterBtns = $all("[data-filter]");
  var featureCards = $all("#features-grid [data-status]");
  var filterStatusEl = $("#filter-status");
  var activeFilter = "all";
  var shownFeatures = featureCards.length;

  function updateFilterStatus() {
    if (!filterStatusEl) return;
    filterStatusEl.textContent = t("features.showing", {
      shown: num(shownFeatures),
      total: num(featureCards.length)
    });
  }

  function applyFilter(filter) {
    activeFilter = filter;
    var shown = 0;
    featureCards.forEach(function (card) {
      var match = filter === "all" || card.getAttribute("data-status") === filter;
      card.classList.toggle("is-hidden", !match);
      if (match) {
        shown += 1;
        if (isInViewport(card)) card.classList.add("is-visible");
      }
    });
    shownFeatures = shown;
    filterBtns.forEach(function (btn) {
      var on = btn.getAttribute("data-filter") === filter;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    updateFilterStatus();
  }

  function syncFilterCounts() {
    filterBtns.forEach(function (btn) {
      var countEl = $("[data-count]", btn);
      if (countEl) countEl.textContent = num(countEl.getAttribute("data-count"));
    });
  }

  function initFilters() {
    if (!filterBtns.length || !featureCards.length) return;
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = btn.getAttribute("data-filter") || "all";
        if (next !== activeFilter) applyFilter(next);
      });
    });
    syncFilterCounts();
    updateFilterStatus();
  }

  /* ------------------------------------------------------------------ *
   * App showcase tabs
   * ------------------------------------------------------------------ */
  var previewTabs = $all("[data-preview]");
  var previewScreens = $all("[data-screen]");
  var previewPanel = $("#preview-panel");
  var previewTitle = $("#preview-title");
  var previewDesc = $("#preview-desc");
  var previewCount = $("#preview-count");
  var previewFloat = $('.phone-float [data-i18n="app.previewOf"]');
  var activePreview = "chat";
  if (previewTabs.length) {
    var initialTab = previewTabs.filter(function (tb) { return tb.classList.contains("is-active"); })[0];
    if (initialTab) activePreview = initialTab.getAttribute("data-preview") || "chat";
  }

  function renderPreviewCopy() {
    if (!previewTabs.length) return;
    var idx = 0;
    previewTabs.forEach(function (tb, i) { if (tb.getAttribute("data-preview") === activePreview) idx = i; });
    var n = pad2(idx + 1);
    var total = pad2(previewTabs.length);
    if (previewTitle) previewTitle.textContent = t("app.tabs." + activePreview + ".title");
    if (previewDesc) previewDesc.textContent = t("app.tabs." + activePreview + ".desc");
    if (previewCount) previewCount.textContent = num(n) + " / " + num(total);
    if (previewFloat) previewFloat.textContent = t("app.previewOf", { n: num(n), total: num(total) });
  }

  function selectPreview(name, focusTab) {
    if (!previewTabs.length) return;
    var exists = previewTabs.some(function (tb) { return tb.getAttribute("data-preview") === name; });
    if (!exists) return;
    activePreview = name;
    previewTabs.forEach(function (tab) {
      var on = tab.getAttribute("data-preview") === name;
      tab.classList.toggle("is-active", on);
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.tabIndex = on ? 0 : -1;
      if (on) {
        if (previewPanel) previewPanel.setAttribute("aria-labelledby", tab.id);
        if (focusTab) tab.focus();
      }
    });
    previewScreens.forEach(function (screen) {
      var on = screen.getAttribute("data-screen") === name;
      screen.hidden = !on;
      screen.classList.toggle("is-active", on);
    });
    renderPreviewCopy();
  }

  function initPreview() {
    if (!previewTabs.length) return;
    previewTabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () { selectPreview(tab.getAttribute("data-preview")); });
      tab.addEventListener("keydown", function (e) {
        var next = index;
        if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (index + 1) % previewTabs.length;
        else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (index - 1 + previewTabs.length) % previewTabs.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = previewTabs.length - 1;
        else return;
        e.preventDefault();
        selectPreview(previewTabs[next].getAttribute("data-preview"), true);
      });
    });
    selectPreview(activePreview, false);
  }

  /* ------------------------------------------------------------------ *
   * Neural agent explorer
   * ------------------------------------------------------------------ */
  var AGENT_ICONS = {
    chat: "#i-chat",
    voice: "#i-mic",
    memory: "#i-memory",
    tasks: "#i-tasks",
    tools: "#i-tools",
    apps: "#i-smartphone",
    whatsapp: "#i-whatsapp",
    vision: "#i-eye"
  };
  var agentBtns = $all(".agent-node[data-agent]");
  var agentDetail = $("#agent-detail");
  var agentIndexEl = $("#agent-index");
  var agentStatusEl = $("#agent-status");
  var agentStatusText = $("#agent-status-text");
  var agentIconUse = $("#agent-icon use");
  var agentNameEl = $("#agent-name");
  var agentRoleEl = $("#agent-role");
  var agentDescEl = $("#agent-desc");
  var motionBtn = $("#brain-motion");
  var motionLabel = $("#brain-motion-label");
  var activeAgent = 0;
  if (agentBtns.length) {
    var initialAgent = agentBtns.filter(function (b) { return b.classList.contains("is-active"); })[0];
    if (initialAgent) activeAgent = Number(initialAgent.getAttribute("data-index")) || 0;
  }

  function selectAgent(index, focusBtn) {
    if (!agentBtns.length) return;
    var count = agentBtns.length;
    index = ((Number(index) % count) + count) % count;
    activeAgent = index;
    agentBtns.forEach(function (btn, i) {
      var on = i === index;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      if (on && focusBtn) btn.focus();
    });

    var btn = agentBtns[index];
    var id = btn.getAttribute("data-agent");
    var status = lookup(currentLang, "agents." + id + ".status") || lookup("en", "agents." + id + ".status") || "available";
    var isAvailable = status === "available";
    if (agentNameEl) agentNameEl.textContent = t("agents." + id + ".name");
    if (agentRoleEl) agentRoleEl.textContent = t("agents." + id + ".role");
    if (agentDescEl) agentDescEl.textContent = t("agents." + id + ".desc");
    if (agentIndexEl) agentIndexEl.textContent = t("neural.nodeOf", { n: num(pad2(index + 1)), total: num(pad2(count)) });
    if (agentStatusEl) agentStatusEl.className = "status " + (isAvailable ? "status--available" : "status--soon");
    if (agentStatusText) agentStatusText.textContent = t(isAvailable ? "status.available" : "status.soon");
    if (agentIconUse) agentIconUse.setAttribute("href", AGENT_ICONS[id] || "#i-info");
    if (agentDetail) agentDetail.classList.toggle("is-soon", !isAvailable);
    if (window.AiraNeural && typeof window.AiraNeural.setActive === "function") window.AiraNeural.setActive(index);
  }

  function syncMotionButton() {
    if (!motionBtn) return;
    var neural = window.AiraNeural;
    var paused = !!(neural && typeof neural.isPaused === "function" && neural.isPaused());
    motionBtn.setAttribute("aria-pressed", paused ? "true" : "false");
    if (motionLabel) motionLabel.textContent = t(paused ? "neural.play" : "neural.pause");
  }

  function initNeural() {
    if (!agentBtns.length) return;
    agentBtns.forEach(function (btn, i) {
      btn.addEventListener("click", function () { selectAgent(i, false); });
      btn.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % agentBtns.length;
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + agentBtns.length) % agentBtns.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = agentBtns.length - 1;
        if (next == null) return;
        e.preventDefault();
        selectAgent(next, true);
      });
    });

    if (motionBtn) {
      if (!window.AiraNeural) {
        motionBtn.hidden = true;
      } else {
        motionBtn.addEventListener("click", function () {
          var neural = window.AiraNeural;
          var nextPaused = !neural.isPaused();
          neural.setPaused(nextPaused);
          storeSet(STORE_MOTION, nextPaused ? "paused" : "playing");
          syncMotionButton();
        });
        if (Array.isArray(window.AiraNeural._listeners)) {
          window.AiraNeural._listeners.push(syncMotionButton);
        }
      }
    }

    selectAgent(activeAgent, false);
    syncMotionButton();
  }

  /* ------------------------------------------------------------------ *
   * FAQ accordion
   * ------------------------------------------------------------------ */
  var faqButtons = $all(".faq-q");
  function setFaqOpen(btn, open) {
    var item = btn.closest(".faq-item");
    var panel = doc.getElementById(btn.getAttribute("aria-controls"));
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    if (item) item.classList.toggle("is-open", open);
    if (panel) panel.hidden = !open;
  }

  function initFaq() {
    if (!faqButtons.length) return;
    faqButtons.forEach(function (btn, i) {
      btn.addEventListener("click", function () {
        var isOpen = btn.getAttribute("aria-expanded") === "true";
        // Single-open accordion keeps the list compact on small screens.
        faqButtons.forEach(function (other) {
          if (other !== btn) setFaqOpen(other, false);
        });
        setFaqOpen(btn, !isOpen);
      });
      btn.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowDown") next = (i + 1) % faqButtons.length;
        else if (e.key === "ArrowUp") next = (i - 1 + faqButtons.length) % faqButtons.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = faqButtons.length - 1;
        if (next == null) return;
        e.preventDefault();
        faqButtons[next].focus();
      });
    });
  }

  /* ------------------------------------------------------------------ *
   * Feedback form
   * ------------------------------------------------------------------ */
  var feedbackForm = $("#feedback-form");
  var fbName = $("#fb-name");
  var fbEmail = $("#fb-email");
  var fbTopic = $("#fb-topic");
  var fbMessage = $("#fb-message");
  var fbCount = $("#fb-count");
  var fbStatus = $("#fb-status");
  var fbSubmit = $("#fb-submit");
  var TOPIC_KEYS = {
    general: "topicGeneral",
    feature: "topicFeature",
    bug: "topicBug",
    website: "topicFeedback"
  };
  var fbTouched = false;

  function fieldWrapper(input) { return input ? input.closest(".form-field") : null; }

  function setFieldError(input, message) {
    if (!input) return false;
    var wrap = fieldWrapper(input);
    var errEl = doc.getElementById(input.id + "-error");
    var has = !!message;
    if (wrap) wrap.classList.toggle("has-error", has);
    if (errEl) {
      errEl.textContent = message || "";
      errEl.hidden = !has;
    }
    input.setAttribute("aria-invalid", has ? "true" : "false");
    return !has;
  }

  function validateField(input) {
    if (!input) return true;
    if (input === fbName) {
      var name = clean(fbName.value);
      return setFieldError(fbName, name.length >= 2 ? "" : t("contact.feedback.errName"));
    }
    if (input === fbEmail) {
      var email = clean(fbEmail.value);
      return setFieldError(fbEmail, isEmail(email) ? "" : t("contact.feedback.errEmail"));
    }
    if (input === fbTopic) {
      var topic = fbTopic.value;
      return setFieldError(fbTopic, TOPIC_KEYS[topic] ? "" : t("contact.feedback.errTopic"));
    }
    if (input === fbMessage) {
      var msg = fbMessage.value.trim();
      if (msg.length < 10) return setFieldError(fbMessage, t("contact.feedback.errMessage"));
      if (msg.length > 1000) return setFieldError(fbMessage, t("contact.feedback.errMessageLong"));
      return setFieldError(fbMessage, "");
    }
    return true;
  }

  function updateCharCount() {
    if (!fbCount || !fbMessage) return;
    fbCount.textContent = num(fbMessage.value.length) + " / " + num(1000);
  }

  function refreshFeedbackErrors() {
    if (!feedbackForm) return;
    [fbName, fbEmail, fbTopic, fbMessage].forEach(function (input) {
      var wrap = fieldWrapper(input);
      if (wrap && wrap.classList.contains("has-error")) validateField(input);
    });
    if (fbStatus) {
      fbStatus.textContent = "";
      fbStatus.classList.remove("is-error");
    }
    updateCharCount();
  }

  function initFeedback() {
    if (!feedbackForm) return;
    var fields = [fbName, fbEmail, fbTopic, fbMessage];

    fields.forEach(function (input) {
      if (!input) return;
      var evt = input === fbTopic ? "change" : "input";
      input.addEventListener(evt, function () {
        if (input === fbMessage) updateCharCount();
        if (fbTouched || (fieldWrapper(input) && fieldWrapper(input).classList.contains("has-error"))) {
          validateField(input);
        }
      });
      input.addEventListener("blur", function () {
        if (fbTouched || clean(input.value)) validateField(input);
      });
    });

    updateCharCount();

    feedbackForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!fbName || !fbEmail || !fbTopic || !fbMessage) return;
      fbTouched = true;

      var firstInvalid = null;
      fields.forEach(function (input) {
        var valid = validateField(input);
        if (!valid && !firstInvalid) firstInvalid = input;
      });
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      var topic = fbTopic.value;
      var topicLabel = t("contact.feedback." + (TOPIC_KEYS[topic] || "topicGeneral"));
      var name = clean(fbName.value);
      var email = clean(fbEmail.value);
      var message = fbMessage.value.trim();
      var subject = t("contact.feedback.mailSubject", { topic: topicLabel });
      var body = [
        t("contact.feedback.mailName") + ": " + name,
        t("contact.feedback.mailEmail") + ": " + email,
        t("contact.feedback.mailTopic") + ": " + topicLabel,
        "",
        t("contact.feedback.mailMessage") + ":",
        message
      ].join("\n");

      if (links.email) {
        if (fbStatus) {
          fbStatus.textContent = t("contact.feedback.opening");
          fbStatus.classList.remove("is-error");
        }
        var mailto = "mailto:" + links.email +
          "?subject=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(body);
        window.location.href = mailto;
        if (fbSubmit) fbSubmit.focus();
      } else {
        openFeedbackDialog(subject, body);
      }
    });
  }

  /* ------------------------------------------------------------------ *
   * Global click delegation: language buttons + placeholder links
   * ------------------------------------------------------------------ */
  function initDelegatedClicks() {
    doc.addEventListener("click", function (e) {
      var target = e.target;
      if (!target || !target.closest) return;

      var langBtn = target.closest("[data-lang]");
      if (langBtn) {
        setLang(langBtn.getAttribute("data-lang"));
        return;
      }

      var contactEl = target.closest("[data-contact]");
      if (contactEl) {
        var cType = contactEl.getAttribute("data-contact");
        if (!links[cType]) {
          e.preventDefault();
          openPlaceholderDialog(cType);
        }
        return;
      }

      var socialEl = target.closest("[data-social]");
      if (socialEl) {
        var sKey = socialEl.getAttribute("data-social");
        if (!links.social[sKey]) {
          e.preventDefault();
          openPlaceholderDialog("social");
        }
        return;
      }

      var downloadEl = target.closest("[data-download]");
      if (downloadEl) {
        if (!links.download) {
          e.preventDefault();
          openPlaceholderDialog("download");
        }
      }
    });
  }

  /* ------------------------------------------------------------------ *
   * Dynamic text re-rendered on boot and on every language change
   * ------------------------------------------------------------------ */
  function renderDynamicText() {
    syncFilterCounts();
    updateFilterStatus();
    renderPreviewCopy();
    selectAgent(activeAgent, false);
    syncMotionButton();
    renderLegalMeta();
    renderReleaseNotes();
    updateCharCount();
    refreshFeedbackErrors();

    var year = new Date().getFullYear();
    $all("[data-year]").forEach(function (el) {
      el.textContent = t("footer.rights", { year: num(year) });
    });
  }

  /* ------------------------------------------------------------------ *
   * Boot
   * ------------------------------------------------------------------ */
  function boot() {
    try {
      hydrateConfig();
      initDialog();
      initDelegatedClicks();
      initHeader();
      initReveal();
      initScrollSpy();
      initFilters();
      initPreview();
      initNeural();
      initFaq();
      initFeedback();
      initToTop();

      // Stored motion preference (set by the user on the Neural Core panel).
      if (window.AiraNeural && typeof window.AiraNeural.setPaused === "function") {
        var storedMotion = storeGet(STORE_MOTION);
        if (storedMotion === "paused") window.AiraNeural.setPaused(true);
        else if (storedMotion === "playing") window.AiraNeural.setPaused(false);
      }
      renderDynamicText();
      hydrateHeadUrls();

      // First language pass (also resolves localized links + meta).
      applyLanguage(currentLang);

      // Late layout measurement once fonts are ready.
      if (document.fonts && document.fonts.ready && window.AiraNeural && typeof window.AiraNeural.refresh === "function") {
        document.fonts.ready.then(function () { window.AiraNeural.refresh(); }).catch(function () {});
      }
    } catch (err) {
      // Never leave content hidden behind reveal styles if something went wrong.
      root.classList.remove("js");
      if (window.console && console.error) console.error("AIRA boot error:", err);
    }

    root.classList.add("is-ready");
    window.__airaReady = true;
  }

  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", boot, { once: true });
  else boot();
})();
