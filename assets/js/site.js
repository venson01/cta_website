/* Christ Throne Allen — shared behaviour for every page */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- Sticky header ---------- */
  const header = $(".site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Mobile navigation ---------- */
  const toggle = $(".nav-toggle");
  const nav = $(".nav");
  if (toggle && nav) {
    const setNav = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      nav.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", () => setNav(toggle.getAttribute("aria-expanded") !== "true"));
    $$(".nav a").forEach((a) => a.addEventListener("click", () => setNav(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setNav(false); });
  }

  /* ---------- Reveal on scroll ---------- */
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      }), { threshold: 0.15, rootMargin: "0px 0px -40px 0px" })
    : null;
  $$(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("is-visible")));

  /* ---------- Simple validated forms (data-simple-form) ---------- */
  $$("form[data-simple-form]").forEach((form) => {
    const success = $(".form__success", form);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let firstBad = null;
      $$("[required]", form).forEach((el) => {
        const v = el.value.trim();
        const bad = !v || (el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
        el.closest(".field").classList.toggle("is-invalid", bad);
        if (bad && !firstBad) firstBad = el;
      });
      if (firstBad) return firstBad.focus();
      // TODO: connect to the church's form backend (e.g. Formspree, Wix Forms or Planning Center).
      const nameEl = $("[name=name]", form);
      const slot = $("[data-first-name]", form);
      if (nameEl && slot) slot.textContent = nameEl.value.trim().split(" ")[0];
      if (success) { success.hidden = false; success.focus(); }
    });
    $$("input, textarea", form).forEach((el) =>
      el.addEventListener("input", () => el.closest(".field")?.classList.remove("is-invalid"))
    );
    $("[data-form-reset]", form)?.addEventListener("click", () => {
      form.reset();
      if (success) success.hidden = true;
      $("input", form)?.focus();
    });
  });

  /* ---------- Expand / collapse all (data-expand="#accordion") ---------- */
  $$("[data-expand]").forEach((btn) => {
    const group = $(btn.dataset.expand);
    if (!group) return;
    const items = $$("details", group);
    const sync = () => {
      const allOpen = items.every((d) => d.open);
      btn.textContent = allOpen ? "Collapse all" : "Expand all";
      btn.setAttribute("aria-expanded", String(allOpen));
    };
    btn.addEventListener("click", () => {
      const open = !items.every((d) => d.open);
      items.forEach((d) => (d.open = open));
      sync();
    });
    items.forEach((d) => d.addEventListener("toggle", sync));
    sync();
  });

  /* ---------- Copy to clipboard (data-copy="#element") ---------- */
  $$("[data-copy]").forEach((btn) => {
    const label = btn.textContent;
    btn.addEventListener("click", async () => {
      const src = $(btn.dataset.copy);
      if (!src) return;
      try {
        await navigator.clipboard.writeText(src.textContent.trim());
        btn.textContent = "Copied";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(src);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        btn.textContent = "Selected";
      }
      setTimeout(() => (btn.textContent = label), 2000);
    });
  });

  /* ---------- Pre-select a form topic (data-set-topic / ?topic=) ---------- */
  const chooseTopic = (select, value) => {
    if (!select || ![...select.options].some((o) => o.value === value)) return false;
    select.value = value;
    return true;
  };
  $$("[data-set-topic]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const select = $(btn.dataset.target);
      if (!chooseTopic(select, btn.dataset.setTopic)) return;
      const form = select.closest("form");
      form.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => $("textarea", form)?.focus({ preventScroll: true }), 500);
    });
  });
  const topicParam = new URLSearchParams(location.search).get("topic");
  if (topicParam) $$("select[name=topic]").forEach((s) => chooseTopic(s, topicParam));

  /* ---------- Footer year ---------- */
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
})();
