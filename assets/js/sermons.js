/* Christ Throne Allen — Sermons page (featured player + message library).
   To add a new sermon, put it at the TOP of the SERMONS list: the first item is featured as the latest. */
(() => {
  "use strict";

  const SERMONS = [
    { id: "sLZ5BytE3P4", title: "Enforcing Victory Through Spiritual Authority", speaker: "Pastor Dr. Femi Taiwo" },
    { id: "0c19AAJPUV8", title: "Winning the Invisible Battles", speaker: "Pastor Dr. Femi Taiwo" },
    { id: "0sCJsGQ4Vc8", title: "The Power of Qavah", speaker: "" },
    { id: "rrEC1RvtyIg", title: "Recover All", speaker: "Pastor Dr. Femi Taiwo" },
    { id: "dZ88ykqDcGQ", title: "Reigning Over Every Giant", speaker: "Pastor Dr. Femi Taiwo" },
    { id: "or8IzMuRAJY", title: "The Principle of Reciprocity", speaker: "Pastor Dr. Femi Taiwo" },
  ];

  const $ = (s, el = document) => el.querySelector(s);
  const thumb = (id, size = "maxresdefault") => `https://i.ytimg.com/vi/${id}/${size}.jpg`;
  const watchUrl = (id) => `https://www.youtube.com/watch?v=${id}`;
  const escape = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const frameHost = $(".player");
  const grid = $("#sermon-grid");
  const empty = $("#sermon-empty");
  const search = $("#sermon-search");
  let current = 0;

  /* ---------- Featured player (loads YouTube only when played) ---------- */
  const renderFeature = (i, { autoplay = false } = {}) => {
    current = i;
    const s = SERMONS[i];
    $("#feature-label").textContent = i === 0 ? "Latest message" : "Now playing";
    $("#feature-title").textContent = s.title;
    $("#feature-by").textContent = s.speaker || "Christ Throne Allen";
    $("#feature-yt").href = watchUrl(s.id);

    if (autoplay) {
      frameHost.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${s.id}?autoplay=1&rel=0&modestbranding=1"
        title="${escape(s.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen></iframe>`;
    } else {
      frameHost.innerHTML = `<button class="player__frame" type="button" aria-label="Play: ${escape(s.title)}">
          <img src="${thumb(s.id)}" alt="" />
          <span class="player__play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m8 5 11 7-11 7z" fill="currentColor"/></svg></span>
        </button>`;
      $(".player__frame", frameHost).addEventListener("click", () => renderFeature(current, { autoplay: true }));
    }
    markActive();
  };

  /* ---------- Library ---------- */
  const card = (s, i) => `
    <button class="sermon-card" type="button" data-index="${i}" aria-label="Play ${escape(s.title)}">
      <span class="sermon-card__media">
        <img src="${thumb(s.id, "hqdefault")}" alt="" loading="lazy" width="480" height="360" />
        <span class="sermon-card__play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m8 5 11 7-11 7z" fill="currentColor"/></svg></span>
        ${i === 0 ? '<span class="sermon-card__tag">Latest</span>' : ""}
      </span>
      <span class="sermon-card__body">
        <span class="sermon-card__title">${escape(s.title)}</span>
        <span class="sermon-card__by">${escape(s.speaker || "Christ Throne Allen")}</span>
      </span>
    </button>`;

  const renderGrid = () => {
    const q = search.value.trim().toLowerCase();
    const items = SERMONS.map((s, i) => ({ s, i })).filter(({ s }) => !q || `${s.title} ${s.speaker}`.toLowerCase().includes(q));
    grid.innerHTML = items.map(({ s, i }) => card(s, i)).join("");
    empty.hidden = items.length > 0;
    markActive();
  };

  const markActive = () => {
    grid.querySelectorAll(".sermon-card").forEach((c) => {
      const on = +c.dataset.index === current;
      c.classList.toggle("is-active", on);
      c.setAttribute("aria-current", on ? "true" : "false");
    });
  };

  grid.addEventListener("click", (e) => {
    const c = e.target.closest(".sermon-card");
    if (!c) return;
    renderFeature(+c.dataset.index, { autoplay: true });
    $("#player").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  search.addEventListener("input", renderGrid);

  /* ---------- Share ---------- */
  const shareBtn = $("#feature-share");
  shareBtn.addEventListener("click", async () => {
    const s = SERMONS[current];
    const data = { title: s.title, text: `${s.title} | Christ Throne Allen`, url: watchUrl(s.id) };
    const label = $("span", shareBtn);
    try {
      if (navigator.share) { await navigator.share(data); return; }
      await navigator.clipboard.writeText(data.url);
      label.textContent = "Link copied";
    } catch {
      label.textContent = "Copy failed";
    }
    setTimeout(() => (label.textContent = "Share"), 2000);
  });

  renderFeature(0);
  renderGrid();
})();
