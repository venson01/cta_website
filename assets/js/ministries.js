/* Christ Throne Allen — Ministries page (directory, detail dialog, volunteer form).
   Shared header / reveal behaviour lives in site.js. */
(() => {
  "use strict";

  const IMG = (id, w = 900, h = 600) =>
    `https://static.wixstatic.com/media/9115b2_${id}~mv2.jpg/v1/fill/w_${w},h_${h},al_c,q_85,enc_auto/${id}.jpg`;

  const CATEGORIES = {
    grow: "Discipleship & Community",
    worship: "Worship & Creative Arts",
    care: "Care & Hospitality",
    ops: "Operations",
  };

  const ICONS = {
    book: '<path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2.5z"/><path d="M8 7h7M8 11h5"/>',
    people: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.2A5 5 0 0 1 21 19"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    heart: '<path d="M12 20s-7.5-4.6-9.3-9.4A4.8 4.8 0 0 1 12 6.8a4.8 4.8 0 0 1 9.3 3.8C19.5 15.4 12 20 12 20z"/>',
    building: '<path d="M4 21V9l8-5 8 5v12"/><path d="M9 21v-6h6v6M3 21h18"/>',
    hand: '<path d="M7 11V5.5a1.5 1.5 0 0 1 3 0V10M10 9V4.5a1.5 1.5 0 0 1 3 0V10M13 9.5V5.5a1.5 1.5 0 0 1 3 0v6"/><path d="M16 10.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-.5a6 6 0 0 1-4.6-2.2L4 15.2a1.6 1.6 0 0 1 2.4-2L7 14"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
    mask: '<path d="M4 5c5 2 11 2 16 0v6a8 8 0 0 1-16 0z"/><path d="M8.5 10h1.5M14 10h1.5M9 14.5c1.8 1.4 4.2 1.4 6 0"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    pray: '<path d="M12 3v7M8.5 21l1.5-7 2-4 2 4 1.5 7"/><path d="M6 21h12"/>',
    child: '<circle cx="12" cy="6" r="2.8"/><path d="M12 9v6M8 12l4-1.5 4 1.5M9.5 21l2.5-6 2.5 6"/>',
    door: '<path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M3 21h18"/><circle cx="14.5" cy="12" r=".9" fill="currentColor"/>',
    shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    av: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/><path d="m10 8 4 2.5-4 2.5z"/>',
  };

  const MINISTRIES = [
    {
      name: "Christ Throne Institute", cat: "grow", icon: "book", img: "735a76c7c15e447494f842e869a88278",
      summary: "Our discipleship school, equipping every member to grow from newcomer to fruitful disciple of Christ.",
      lead: "The Institute is responsible for the spiritual development of the church family. It teaches the fundamentals new members need to become disciples of Christ, and turns our mission and vision into a clear discipleship plan.",
      listTitle: "Classes offered",
      list: ["Membership Class (Belong)", "Foundation Class", "Discipleship Class", "Freedom Class", "Leadership Class"],
    },
    {
      name: "Small Groups", cat: "grow", icon: "people", img: "7115faef3f4d43edac96ef7ca4ae0e08",
      summary: "Smaller communities for friendship, accountability and studying the Word together.",
      lead: "Small Groups divide our larger church into smaller circles of people with common interests and similar life challenges, building networks, friendships and deeper relationships while studying God's Word.",
      listTitle: "Our groups",
      list: ["Men of Valor", "Women Arise", "Next Gen (Young Adults)", "Kingdom Ambassadors (Children, ages 2–18)"],
    },
    {
      name: "Children's Church", cat: "grow", icon: "child", img: "402e5972566f4e9caf1b709b38ca3a5a",
      summary: "Raising the next generation to know, love and follow Jesus from their earliest years.",
      lead: "Children's Church, home of Kingdom Ambassadors, translates the mission and vision of the church into a dedicated plan for children aged 2–18, using the RCCG curriculum.",
      list: ["Translate the church's mission and vision into a children's church plan", "Develop and administer the children's curriculum", "Create a safe, joyful environment for children to encounter God"],
    },
    {
      name: "Prayer Team", cat: "grow", icon: "pray", img: "67614687e9664ef79d455bf7f5835200",
      summary: "Standing in the gap for our pastor, our leaders and our church family.",
      lead: "The Prayer Team intercedes for the pastor and church leadership and keeps prayer at the heart of everything we do.",
      list: ["Stand in the gap for the pastor and church leadership", "Maintain the spiritual focus and integrity of the prayer ministry", "Develop programs that help members minister to God in prayer"],
    },
    {
      name: "Music Ministry", cat: "worship", icon: "music", img: "a4c4059d78d542449e8fb16404880fef",
      summary: "Worshipping God through music and leading the congregation into high praise.",
      lead: "The Music Ministry seeks to worship God through music and to lead people into high praise every time we gather.",
      list: ["Maintain the spiritual focus and integrity of the music ministry", "Align worship with the church's current spiritual theme", "Develop programs that let members minister to God in praise and worship"],
    },
    {
      name: "Dance Group", cat: "worship", icon: "spark", img: "be08590b2ef1483292073e26fdb7dd34",
      summary: "Expressing worship through movement and leading people into creative, liberated praise.",
      lead: "The Dance Group worships God through dance, leading people into high praise and encouraging creativity and liberty in worship.",
      list: ["Lead the congregation into high praise through dance", "Encourage creativity and freedom in worship", "Develop programs that allow members to minister through dance"],
    },
    {
      name: "Drama Group", cat: "worship", icon: "mask", img: "db0a2defcdb943d59601c2ed3ba968e5",
      summary: "Bringing the words of Jesus to life through acting, song and storytelling.",
      lead: "The Drama Group uses acting, singing and dancing to illustrate situations Christians face, making God's Word vivid and memorable.",
      list: ["Teach the words of Jesus through the performing arts", "Engage audiences with dynamic characters and storylines", "Foster an open, heartfelt connection to God's Word"],
    },
    {
      name: "Audio / Visual", cat: "worship", icon: "av", img: "782ddf967196449485bc5661540d0b27",
      summary: "Making sure God's Word and our praise are clearly seen and heard, in the sanctuary and online.",
      lead: "The Audio/Visual team is responsible for the setup, maintenance, coordination and operation of audio, visual and lighting technology for every service and livestream.",
      list: ["Keep the church's sound clear and excellent", "Set up, maintain and operate audio, video and lighting", "Deliver a quality experience in the sanctuary and online"],
    },
    {
      name: "Outreach", cat: "care", icon: "globe", img: "42bc2a33dcf9416d9468a715ab4d00d5",
      summary: "Sharing the love of Christ with the less privileged across the Dallas Metroplex.",
      lead: "Outreach promotes diversity and serves the less privileged through kindness and compassion, carrying the love of Christ beyond our walls.",
      list: ["Serve the less privileged with kindness and compassion", "Run charitable, educational and community development activities", "Build bridges across cultures in the Dallas Metroplex"],
    },
    {
      name: "Hospitality & Membership", cat: "care", icon: "heart", img: "593999f4f5eb4ffabd5636c263743901",
      summary: "Welcoming every guest and helping them become active, growing members of the family.",
      lead: "Hospitality & Membership builds the systems that move guests into active, growing membership and makes everyone feel at home.",
      list: ["Help guests become active, growing members", "Provide warm hospitality to members and guests", "Partner with pastors and ministers to meet members' welfare needs"],
    },
    {
      name: "Ushers & Greeters", cat: "care", icon: "door", img: "c03bbc4c09f448e1b6967396f3ea2455",
      summary: "The first smile you see. Serving the congregation with warmth, order and excellence.",
      lead: "Ushers & Greeters serve the congregation and maintain decency and order before, during and after worship.",
      list: ["Greet members and guests with a warm welcome", "Seat guests and assist throughout the service", "Maintain decency and order in the sanctuary"],
    },
    {
      name: "Protocol", cat: "care", icon: "shield", img: "7e0fa26480a44131b430f5099fbd5987",
      summary: "Serving our pastor and guest ministers with honor, discretion and spiritual sensitivity.",
      lead: "The Protocol team serves the under-shepherd of the house and visiting ministers, ensuring they can minister without distraction.",
      list: ["Be spiritually sensitive to the needs of pastors and guest ministers", "Coordinate the care of visiting ministers", "Develop every leader within the department"],
    },
    {
      name: "Service & Events", cat: "ops", icon: "calendar", img: "e8cf069089a64bee9a69e9cbb413dc90",
      summary: "Planning the gatherings and celebrations that draw people to Christ.",
      lead: "Service & Events organizes the programs, meetings and events that advance spiritual transformation and attract people to Christ.",
      listTitle: "Signature events",
      list: ["Sermon series", "Church Picnic", "Praise Night", "Easter Fun", "International Sunday", "Christmas celebrations"],
    },
    {
      name: "Volunteer Management", cat: "ops", icon: "hand", img: "f291e871f0e34eda9671e1e22943d115",
      summary: "Helping every member find their place to serve, and keeping every team well supported.",
      lead: "Volunteer Management connects new members to serving opportunities and keeps our volunteers engaged and equipped.",
      list: ["Move new members into meaningful serving roles", "Keep volunteers engaged, encouraged and growing", "Ensure every department is adequately staffed"],
    },
    {
      name: "Facilities", cat: "ops", icon: "building", img: "68ed8e5827e040d38830efb2c4c7893c",
      summary: "Stewarding the building and spaces where our church family gathers and grows.",
      lead: "Facilities plans for the acquisition, maintenance and care of church equipment, facilities and premises.",
      list: ["Maintain the building, furniture and signage", "Coordinate the use of facilities with the church office", "Keep the sanctuary clean, equipped and ready for worship"],
    },
  ];

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const icon = (key) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[key]}</svg>`;
  const escape = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Directory ---------- */
  const grid = $("#ministry-grid");
  const countEl = $("#results-count");
  const emptyEl = $("#empty");
  const searchEl = $("#search");
  let filter = "all";

  const cardHTML = (m, i) => `
    <button class="card" type="button" data-index="${i}" style="animation-delay:${Math.min(i, 8) * 40}ms" aria-label="${escape(m.name)}: learn more">
      <div class="card__media">
        <img src="${IMG(m.img)}" alt="" loading="lazy" width="900" height="600" />
      </div>
      <div class="card__body">
        <span class="card__icon">${icon(m.icon)}</span>
        <span class="card__cat">${CATEGORIES[m.cat]}</span>
        <h3 class="card__title">${escape(m.name)}</h3>
        <p class="card__text">${escape(m.summary)}</p>
        <span class="card__more">Learn more <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
      </div>
    </button>`;

  const render = () => {
    const q = searchEl.value.trim().toLowerCase();
    const items = MINISTRIES
      .map((m, i) => ({ m, i }))
      .filter(({ m }) => filter === "all" || m.cat === filter)
      .filter(({ m }) => !q || [m.name, m.summary, m.lead, ...m.list].join(" ").toLowerCase().includes(q));

    grid.innerHTML = items.map(({ m, i }) => cardHTML(m, i)).join("");
    emptyEl.hidden = items.length > 0;
    countEl.textContent = `Showing ${items.length} of ${MINISTRIES.length} ministries`;
  };

  $$(".chip").forEach((chip) =>
    chip.addEventListener("click", () => {
      $$(".chip").forEach((c) => { c.classList.remove("is-active"); c.setAttribute("aria-selected", "false"); });
      chip.classList.add("is-active");
      chip.setAttribute("aria-selected", "true");
      filter = chip.dataset.filter;
      render();
    })
  );

  let t;
  searchEl.addEventListener("input", () => { clearTimeout(t); t = setTimeout(render, 120); });
  $("#reset").addEventListener("click", () => {
    searchEl.value = "";
    $('.chip[data-filter="all"]').click();
    searchEl.focus();
  });

  /* ---------- Modal ---------- */
  const modal = $("#modal");
  let lastFocus = null;
  let current = null;

  const openModal = (i) => {
    const m = MINISTRIES[i];
    current = m;
    lastFocus = document.activeElement;
    $("#modal-img").src = IMG(m.img, 800, 1000);
    $("#modal-img").alt = m.name;
    $("#modal-cat").textContent = CATEGORIES[m.cat];
    $("#modal-title").textContent = m.name;
    $("#modal-lead").textContent = m.lead;
    $("#modal-sub").textContent = m.listTitle || "What we do";
    $("#modal-list").innerHTML = m.list.map((x) => `<li>${escape(x)}</li>`).join("");
    if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
    document.body.classList.add("modal-open");
  };
  const closeModal = () => {
    modal.close ? modal.close() : modal.removeAttribute("open");
  };
  modal.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  });

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card) openModal(+card.dataset.index);
  });
  $("#modal-close").addEventListener("click", closeModal);
  $("#modal-done").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  $("#modal-join").addEventListener("click", (e) => {
    e.preventDefault();
    const name = current && current.name;
    closeModal();
    goToForm(name);
  });

  /* ---------- Join form ---------- */
  const form = $("#join-form");
  const pick = $("#pick");
  pick.innerHTML = MINISTRIES.map((m) =>
    `<label><input type="checkbox" name="ministries" value="${escape(m.name)}" /><span>${escape(m.name)}</span></label>`
  ).join("");

  const goToForm = (name) => {
    if (name) {
      const box = $$('input[name="ministries"]', pick).find((b) => b.value === name);
      if (box) box.checked = true;
    }
    $("#join").scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => $("#f-name").focus({ preventScroll: true }), 600);
  };
  $$("[data-prefill]").forEach((a) =>
    a.addEventListener("click", (e) => { e.preventDefault(); goToForm(a.dataset.prefill); })
  );

  const setInvalid = (el, bad) => el.closest(".field").classList.toggle("is-invalid", bad);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#f-name");
    const email = $("#f-email");
    const chosen = $$('input[name="ministries"]:checked', pick);
    const badName = !name.value.trim();
    const badEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    setInvalid(name, badName);
    setInvalid(email, badEmail);
    pick.closest(".field").classList.toggle("is-invalid", chosen.length === 0);
    if (badName) return name.focus();
    if (badEmail) return email.focus();
    if (!chosen.length) return chosen;

    // TODO: connect to the church's form backend (e.g. Wix Forms, Formspree, or a CRM such as Planning Center).
    $("#success-name").textContent = name.value.trim().split(" ")[0];
    const ok = $("#form-success");
    ok.hidden = false;
    ok.focus();
  });
  $$("input", form).forEach((el) => el.addEventListener("input", () => el.closest(".field").classList.remove("is-invalid")));
  $("#form-again").addEventListener("click", () => {
    form.reset();
    $("#form-success").hidden = true;
    $("#f-name").focus();
  });

  render();
})();
