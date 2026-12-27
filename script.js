/**
 * LEGO Tech Rocket Portfolio — Lightweight Interactive Engine
 * Uses existing window.PORTFOLIO_DATA (VI / EN), zero external dependencies.
 */
(() => {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const state = {
    lang: localStorage.getItem("portfolio_lang") === "en" ? "en" : "vi",
    motionPaused: false,
    activeStation: "launch",
    projectSlides: {},
    lightboxItems: [],
    lightboxIndex: 0,
  };

  const EXTRA_COPY = {
    vi: {
      brandTag: "LEGO TECH LAB",
      nav: { hub: "Ngã rẽ", solutions: "Giải pháp", projects: "Dự án", profile: "Hồ sơ", contact: "Liên hệ" },
      pause: "Tạm dừng",
      resume: "Chạy tiếp",
      eyebrow: "SECTOR 01 · LEGO TECH LAUNCHPAD",
      ctaLaunch: "Khởi hành tên lửa",
      scrollCue: "Cuộn chuột để tên lửa bay tới ngã rẽ đầu tiên",
      j1Kicker: "NGÃ RẼ 01 · FLIGHT FORK",
      j1Title: "Tên lửa đã tới ngã rẽ! Bạn muốn bay hướng nào?",
      j1Sub: "Chọn một bến đỗ bên dưới để bay thẳng tới đó, hoặc tiếp tục cuộn chuột để đi lần lượt qua cả thế giới LEGO.",
      fork1A: ["Giải pháp & Hiệu chuẩn", "Calibration Manager, tối ưu quy trình theo mô hình Vấn đề → Giải pháp → Kết quả.", "Bay tới Tuyến A →"],
      fork1B: ["Dự án & Robotics", "Smart Factory AI Cobot, Cánh tay robot 4 bậc tự do và mô hình 3D MEP/HVAC.", "Bay tới Tuyến B →"],
      fork1C: ["Hồ sơ & Thành tích", "Kinh nghiệm, học vấn UTC2, kỹ năng chuyên môn, 4 giải thưởng & chứng chỉ.", "Bay tới Tuyến C →"],
      switchA: "Đang ở Tuyến A · Muốn rẽ sang hướng khác?",
      switchB: "Đang ở Tuyến B · Muốn rẽ sang hướng khác?",
      j2Kicker: "NGÃ RẼ 02 · ORBITAL JUNCTION",
      j2Title: "Bạn muốn rẽ lại trạm nào hay hạ cánh ở Trạm Liên hệ?",
      j2Sub: "Mỗi chuyến bay đều mở — chọn nhanh hướng bay hoặc cuộn nhẹ xuống để kết nối trực tiếp.",
      fork2Home: "Bệ phóng đầu tiên",
      fork2Projects: "Sky Hangar · Dự án",
      fork2Contact: "Trạm Liên hệ",
      backTop: "Bay về bệ phóng",
      copiedEmail: "Đã sao chép email!",
      lbTitle: "Xem ảnh chi tiết",
      lbClose: "Đóng",
      lbPrev: "← Ảnh trước",
      lbNext: "Ảnh sau →",
      pendingSlot: "Sẵn sàng bổ sung ảnh thực tế",
      clickZoom: "Nhấn ảnh để phóng to",
      routeA: "Tuyến A · Giải pháp",
      routeB: "Tuyến B · Dự án",
      routeC: "Tuyến C · Hồ sơ",
      backFork1: "Quay lại Ngã rẽ 1",
    },
    en: {
      brandTag: "LEGO TECH LAB",
      nav: { hub: "Forks", solutions: "Solutions", projects: "Projects", profile: "Profile", contact: "Contact" },
      pause: "Pause",
      resume: "Resume",
      eyebrow: "SECTOR 01 · LEGO TECH LAUNCHPAD",
      ctaLaunch: "Launch Rocket",
      scrollCue: "Scroll down to fly the rocket to the first fork",
      j1Kicker: "FORK 01 · FLIGHT FORK",
      j1Title: "Rocket reached the fork! Where would you like to fly?",
      j1Sub: "Pick any destination pad to jump directly there, or keep scrolling through the entire LEGO world.",
      fork1A: ["Solutions & Calibration", "Calibration Manager & workflow optimization in Problem → Solution → Result format.", "Fly to Route A →"],
      fork1B: ["Projects & Robotics", "Smart Factory AI Cobot, 4-DOF Robotic Arm, and 3D MEP/HVAC CAD models.", "Fly to Route B →"],
      fork1C: ["Profile & Achievements", "Experience, UTC2 education, technical skills, 4 awards & certifications.", "Fly to Route C →"],
      switchA: "Currently on Route A · Switch to another branch?",
      switchB: "Currently on Route B · Switch to another branch?",
      j2Kicker: "FORK 02 · ORBITAL JUNCTION",
      j2Title: "Revisit a station or dock at the Contact Hub?",
      j2Sub: "Every flight path stays open — pick a shortcut or scroll down to connect directly.",
      fork2Home: "Back to Launchpad",
      fork2Projects: "Sky Hangar · Projects",
      fork2Contact: "Comms Dock · Contact",
      backTop: "Fly to top",
      copiedEmail: "Email copied to clipboard!",
      lbTitle: "Image Preview",
      lbClose: "Close",
      lbPrev: "← Previous",
      lbNext: "Next →",
      pendingSlot: "Photo slot ready for upload",
      clickZoom: "Click image to zoom",
      routeA: "Route A · Solutions",
      routeB: "Route B · Projects",
      routeC: "Route C · Profile",
      backFork1: "Back to Fork 1",
    },
  };

  const t = (val) => {
    if (val && typeof val === "object" && ("vi" in val || "en" in val)) {
      return val[state.lang] ?? val.vi ?? val.en ?? "";
    }
    return val ?? "";
  };

  const esc = (str) =>
    String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-show"), 2200);
  }

  /* ------------------------------------------------------------------------
     Renderers
     ------------------------------------------------------------------------ */
  function renderStaticText() {
    const ui = DATA.ui[state.lang];
    const ex = EXTRA_COPY[state.lang];
    document.documentElement.lang = state.lang;

    $("#brand-name").textContent = DATA.profile.brandName;
    $("#brand-tag").textContent = ex.brandTag;

    $$("[data-nav]").forEach((btn) => {
      const key = btn.dataset.nav;
      if (ex.nav[key]) btn.textContent = ex.nav[key];
    });

    $("#motion-label").textContent = state.motionPaused ? ex.resume : ex.pause;

    $("#hero-eyebrow").textContent = ex.eyebrow;
    $("#hero-greeting").textContent = ui.hero.greeting;
    $("#hero-name").textContent = DATA.profile.fullName;
    $("#hero-role").textContent = t(DATA.profile.role);
    $("#hero-intro").textContent = t(DATA.profile.heroIntro);
    $("#cta-launch").textContent = ex.ctaLaunch;
    $("#cta-cv-label").textContent = ui.hero.ctaCv;
    $("#telemetry-role-label").textContent = ui.hero.telemetryRole;
    $("#telemetry-focus").textContent = t(DATA.profile.currentFocus);
    $("#scroll-cue-text").textContent = ex.scrollCue;

    $("#j1-kicker").textContent = ex.j1Kicker;
    $("#j1-title").textContent = ex.j1Title;
    $("#j1-subtitle").textContent = ex.j1Sub;
    [$("#fork1-a-title"), $("#fork1-a-desc"), $("#fork1-a-cta")].forEach((el, i) => (el.textContent = ex.fork1A[i]));
    [$("#fork1-b-title"), $("#fork1-b-desc"), $("#fork1-b-cta")].forEach((el, i) => (el.textContent = ex.fork1B[i]));
    [$("#fork1-c-title"), $("#fork1-c-desc"), $("#fork1-c-cta")].forEach((el, i) => (el.textContent = ex.fork1C[i]));

    $("#about-kicker").textContent = ui.about.kicker;
    $("#about-title").textContent = ui.about.title;
    $("#about-subtitle").textContent = ui.about.subtitle;
    $("#short-term-title").textContent = ui.about.shortTermTitle;
    $("#short-term-body").textContent = ui.about.shortTermBody;
    $("#long-term-title").textContent = ui.about.longTermTitle;
    $("#long-term-body").textContent = ui.about.longTermBody;
    $("#solutions-title").textContent = ui.solutions.title;
    $("#solutions-note").textContent = ui.solutions.privacyNote;
    $("#switch-from-a").textContent = ex.switchA;

    $("#projects-kicker").textContent = ui.projects.kicker;
    $("#projects-title").textContent = ui.projects.title;
    $("#projects-subtitle").textContent = ui.projects.subtitle;
    $("#switch-from-b").textContent = ex.switchB;

    $("#profile-kicker").textContent = ui.experience.kicker;
    $("#exp-heading").textContent = ui.experience.expHeading;
    $("#edu-heading").textContent = ui.experience.eduHeading;
    $("#skills-heading").textContent = ui.skills.title;
    $("#skills-subtitle").textContent = ui.skills.subtitle;
    $("#awards-heading").textContent = ui.certifications.awardsHeading;
    $("#certs-subtitle").textContent = ui.certifications.subtitle;
    $("#certs-heading").textContent = ui.certifications.certsHeading;
    $("#gallery-heading").textContent = ui.certifications.galleryHeading;
    $("#gallery-note").textContent = ui.certifications.galleryNote;

    $("#j2-kicker").textContent = ex.j2Kicker;
    $("#j2-title").textContent = ex.j2Title;
    $("#j2-subtitle").textContent = ex.j2Sub;
    $("#fork2-home").textContent = ex.fork2Home;
    $("#fork2-projects").textContent = ex.fork2Projects;
    $("#fork2-contact").textContent = ex.fork2Contact;

    $("#contact-kicker").textContent = ui.contact.kicker;
    $("#contact-title").textContent = ui.contact.title;
    $("#contact-subtitle").textContent = ui.contact.subtitle;
    $("#contact-copyright").textContent = ui.contact.copyright;
    $("#back-top-label").textContent = ex.backTop;

    $("#lightbox-title").textContent = ex.lbTitle;
    $("#lightbox-close").textContent = ex.lbClose;
    $("#lightbox-prev").textContent = ex.lbPrev;
    $("#lightbox-next").textContent = ex.lbNext;

    // Update switch button labels
    $$("#branch-solutions .switch-actions button").forEach((b) => {
      if (b.dataset.jump === "branch-projects") b.textContent = ex.routeB;
      if (b.dataset.jump === "branch-profile") b.textContent = ex.routeC;
      if (b.dataset.jump === "junction-1") b.textContent = ex.backFork1;
    });
    $$("#branch-projects .switch-actions button").forEach((b) => {
      if (b.dataset.jump === "branch-solutions") b.textContent = ex.routeA;
      if (b.dataset.jump === "branch-profile") b.textContent = ex.routeC;
      if (b.dataset.jump === "junction-1") b.textContent = ex.backFork1;
    });
  }

  function renderSolutions() {
    const ui = DATA.ui[state.lang].solutions;
    const grid = $("#solutions-grid");
    grid.innerHTML = DATA.solutions
      .map(
        (sol) => `
      <article class="lego-card solution-card">
        <span class="card-tag tag--mint">${esc(sol.code)} · ${esc(t(sol.tag))}</span>
        <h4>${esc(t(sol.title))}</h4>
        <div class="psr-list">
          <div class="psr-item"><strong>${esc(ui.labelProblem)}</strong><span>${esc(t(sol.problem))}</span></div>
          <div class="psr-item"><strong>${esc(ui.labelSolution)}</strong><span>${esc(t(sol.solution))}</span></div>
          <div class="psr-item"><strong>${esc(ui.labelResult)}</strong><span>${esc(t(sol.result))}</span></div>
        </div>
        <details class="sol-details">
          <summary>${esc(ui.expandLabel)}</summary>
          <ul>${t(sol.details).map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
        </details>
        <div class="chip-row">${sol.stack.map((s) => `<span class="mini-chip">${esc(s)}</span>`).join("")}</div>
      </article>`
      )
      .join("");
  }

  function renderProjects() {
    const ui = DATA.ui[state.lang].projects;
    const grid = $("#projects-grid");
    grid.innerHTML = DATA.projects
      .map((p) => {
        const idx = state.projectSlides[p.id] ?? 0;
        const img = p.images[idx] || p.images[0];
        const multi = p.images.length > 1;
        return `
      <article class="lego-card project-card">
        <div class="project-media" data-project-id="${esc(p.id)}">
          <img src="${esc(img.src)}" alt="${esc(t(img.caption))}" loading="lazy" decoding="async"
               data-lb-group="project:${esc(p.id)}" data-lb-index="${idx}" title="${esc(ui.labelViewLarger)}">
          ${
            multi
              ? `<div class="media-controls">
                  <button type="button" data-slide-dir="-1" data-slide-project="${esc(p.id)}" aria-label="${esc(ui.prevSlide)}">←</button>
                  <span class="media-counter">${idx + 1} / ${p.images.length}</span>
                  <button type="button" data-slide-dir="1" data-slide-project="${esc(p.id)}" aria-label="${esc(ui.nextSlide)}">→</button>
                </div>`
              : ""
          }
        </div>
        <div class="project-body">
          <span class="card-tag ${p.featured ? "tag--butter" : "tag--sky"}">${esc(p.code)} · ${esc(t(p.badge))}</span>
          <h3>${esc(t(p.title))}</h3>
          <p class="project-sub">${esc(t(p.subtitle))}</p>
          <p class="project-desc">${esc(t(p.description))}</p>
          <ul class="project-tasks">${t(p.tasks).map((task) => `<li>${esc(task)}</li>`).join("")}</ul>
          <div class="chip-row">${p.tags.map((tag) => `<span class="mini-chip">${esc(tag)}</span>`).join("")}</div>
        </div>
      </article>`;
      })
      .join("");
  }

  function renderProfile() {
    $("#experience-list").innerHTML = DATA.experience
      .map(
        (exp) => `
      <article class="lego-card">
        <span class="card-tag tag--lavender">${esc(t(exp.period))}</span>
        <h4>${esc(t(exp.role))}</h4>
        <div class="meta-line">${esc(t(exp.org))}</div>
        <p>${esc(t(exp.description))}</p>
        <div class="chip-row" style="margin-top:10px">${t(exp.highlights).map((h) => `<span class="mini-chip">${esc(h)}</span>`).join("")}</div>
      </article>`
      )
      .join("");

    $("#education-list").innerHTML = DATA.education
      .map(
        (edu) => `
      <article class="lego-card">
        <span class="card-tag tag--sky">${esc(edu.period)} · ${esc(edu.meta)}</span>
        <h4>${esc(t(edu.degree))}</h4>
        <div class="meta-line">${esc(t(edu.org))}</div>
        <p>${esc(t(edu.description))}</p>
      </article>`
      )
      .join("");

    $("#skills-grid").innerHTML = DATA.skills
      .map((sk) => {
        let body = "";
        if (sk.meters) {
          body = `<div class="meter-list">${sk.meters
            .map(
              (m) => `
            <div class="meter-row">
              <div class="meter-head"><span>${esc(m.name)}</span><span>${esc(m.level)}</span></div>
              <div class="meter-track"><div class="meter-fill" style="width:${Number(m.percent)}%"></div></div>
            </div>`
            )
            .join("")}</div>`;
        } else if (sk.chips) {
          body = `<div class="chip-row">${sk.chips.map((c) => `<span class="mini-chip">${esc(c)}</span>`).join("")}</div>`;
        } else if (sk.bullets) {
          body = `<ul>${t(sk.bullets).map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`;
        }
        return `
      <article class="lego-card">
        <h4>${esc(t(sk.title))}</h4>
        ${body}
        ${sk.summary ? `<p>${esc(t(sk.summary))}</p>` : ""}
      </article>`;
      })
      .join("");

    $("#awards-grid").innerHTML = DATA.awards
      .map(
        (aw, i) => `
      <article class="lego-card award-card">
        <button type="button" class="award-thumb" data-lb-group="awards" data-lb-index="${i}" aria-label="${esc(t(aw.title))}">
          <img src="${esc(aw.src)}" alt="${esc(t(aw.title))}" loading="lazy" decoding="async">
        </button>
        <span class="card-tag tag--butter" style="margin:0">${esc(t(aw.badge))} · ${esc(aw.date)}</span>
        <h4>${esc(t(aw.title))}</h4>
        <p>${esc(t(aw.detail))}</p>
      </article>`
      )
      .join("");

    $("#certs-grid").innerHTML = DATA.certifications
      .map(
        (c) => `
      <article class="lego-card cert-card">
        <span class="card-tag tag--lavender" style="margin:0">${esc(c.date)}</span>
        <h4>${esc(c.title)}</h4>
        <p>${esc(c.issuer)}</p>
      </article>`
      )
      .join("");

    const ex = EXTRA_COPY[state.lang];
    $("#gallery-grid").innerHTML = DATA.labGallery
      .map(
        (g) => `
      <article class="gallery-slot">
        <span class="card-tag tag--mint" style="margin:0;align-self:flex-start">${esc(g.slot)}</span>
        <h4>${esc(t(g.title))}</h4>
        <p>${esc(t(g.caption))}</p>
        <small style="color:var(--ink-soft);font-weight:700">${esc(ex.pendingSlot)}</small>
      </article>`
      )
      .join("");
  }

  function renderContact() {
    const ui = DATA.ui[state.lang].contact;
    const p = DATA.profile;
    $("#contact-grid").innerHTML = `
      <button type="button" class="contact-tile" id="copy-email-btn">
        <small>${esc(ui.emailLabel)}</small>
        <strong>${esc(p.email)}</strong>
      </button>
      <div class="contact-tile">
        <small>${esc(ui.phoneLabel)}</small>
        <strong>${esc(p.phoneDisplay)}</strong>
      </div>
      <div class="contact-tile">
        <small>${esc(ui.locationLabel)}</small>
        <strong>${esc(t(p.location))}</strong>
      </div>
      <a class="contact-tile" href="${esc(p.linkedin)}" target="_blank" rel="noopener noreferrer">
        <small>${esc(ui.linkedinLabel)}</small>
        <strong>in/dhthiendp1 ↗</strong>
      </a>
      <a class="contact-tile" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">
        <small>${esc(ui.githubLabel)}</small>
        <strong>github.com/dhthiendp1 ↗</strong>
      </a>
      <div class="contact-tile" style="background:var(--butter-top);border-color:rgba(211,170,60,0.45)">
        <small>STATUS</small>
        <strong>${esc(t(p.statusLabel))}</strong>
      </div>`;

    const copyBtn = $("#copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(p.email);
          showToast(EXTRA_COPY[state.lang].copiedEmail);
        } catch {
          showToast(p.email);
        }
      });
    }
  }

  function renderAll() {
    renderStaticText();
    renderSolutions();
    renderProjects();
    renderProfile();
    renderContact();
    updateRocketStatusText();
  }

  /* ------------------------------------------------------------------------
     Rocket Flight & Active Station Tracking
     ------------------------------------------------------------------------ */
  const rocketStage = $("#lego-rocket-stage");
  const rocketStatus = $("#rocket-status");
  const sections = Array.from($$(".world-slide"));

  function updateRocketStatusText() {
    const activeSec = sections.find((s) => s.dataset.station === state.activeStation);
    if (!activeSec || !rocketStatus) return;
    rocketStatus.textContent =
      state.lang === "en" ? activeSec.dataset.statusEn || "" : activeSec.dataset.statusVi || "";
  }

  function setActiveStation(stationId) {
    state.activeStation = stationId;
    const sec = sections.find((s) => s.dataset.station === stationId);
    if (sec && rocketStage) {
      rocketStage.dataset.pose = sec.dataset.rocketState || "launch";
    }
    updateRocketStatusText();

    $$(".map-dot").forEach((dot) => {
      dot.classList.toggle("is-active", dot.dataset.jump === stationId);
    });

    $$(".nav-pill").forEach((pill) => {
      pill.classList.toggle("is-active", pill.dataset.jump === stationId);
    });
  }

  const stationObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) {
        const id = visible[0].target.dataset.station;
        if (id && id !== state.activeStation) setActiveStation(id);
      }
    },
    { threshold: [0.2, 0.45, 0.7], rootMargin: "-15% 0px -25% 0px" }
  );
  sections.forEach((s) => stationObserver.observe(s));
  setActiveStation("launch");

  /* ------------------------------------------------------------------------
     Lightbox (Native <dialog closedby="any"> + fallback)
     ------------------------------------------------------------------------ */
  const dialog = $("#lightbox");
  const lbImg = $("#lightbox-img");
  const lbCap = $("#lightbox-caption");
  const lbCounter = $("#lightbox-counter");

  function openLightbox(items, index) {
    if (!dialog || !items.length) return;
    state.lightboxItems = items;
    state.lightboxIndex = index;
    updateLightbox();
    dialog.showModal();
  }

  function updateLightbox() {
    const item = state.lightboxItems[state.lightboxIndex];
    if (!item) return;
    lbImg.src = item.src;
    lbImg.alt = item.caption;
    lbCap.textContent = item.caption;
    lbCounter.textContent = `${state.lightboxIndex + 1} / ${state.lightboxItems.length}`;
  }

  $("#lightbox-prev").addEventListener("click", () => {
    const len = state.lightboxItems.length;
    if (!len) return;
    state.lightboxIndex = (state.lightboxIndex - 1 + len) % len;
    updateLightbox();
  });

  $("#lightbox-next").addEventListener("click", () => {
    const len = state.lightboxItems.length;
    if (!len) return;
    state.lightboxIndex = (state.lightboxIndex + 1) % len;
    updateLightbox();
  });

  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") $("#lightbox-prev").click();
    if (e.key === "ArrowRight") $("#lightbox-next").click();
  });

  dialog.addEventListener("close", () => {
    dialog.returnValue = "";
  });

  // Fallback for browsers without <dialog closedby> support
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (e) => {
      pressedOutside = outside(e);
    });
    dialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && outside(e)) dialog.close();
    });
  }

  /* ------------------------------------------------------------------------
     Event Delegation (Jump navigation, Carousels, Lightbox triggers)
     ------------------------------------------------------------------------ */
  document.addEventListener("click", (e) => {
    const jumpEl = e.target.closest("[data-jump]");
    if (jumpEl) {
      e.preventDefault();
      const target = document.getElementById(jumpEl.dataset.jump);
      if (target) {
        target.scrollIntoView({
          behavior: state.motionPaused || matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
          block: "start",
        });
      }
      return;
    }

    const slideBtn = e.target.closest("[data-slide-project]");
    if (slideBtn) {
      const pid = slideBtn.dataset.slideProject;
      const dir = Number(slideBtn.dataset.slideDir);
      const proj = DATA.projects.find((p) => p.id === pid);
      if (!proj) return;
      const cur = state.projectSlides[pid] ?? 0;
      state.projectSlides[pid] = (cur + dir + proj.images.length) % proj.images.length;
      renderProjects();
      return;
    }

    const lbTrigger = e.target.closest("[data-lb-group]");
    if (lbTrigger) {
      const group = lbTrigger.dataset.lbGroup;
      const idx = Number(lbTrigger.dataset.lbIndex) || 0;
      if (group === "awards") {
        openLightbox(
          DATA.awards.map((a) => ({ src: a.src, caption: `${t(a.title)} (${a.date})` })),
          idx
        );
      } else if (group.startsWith("project:")) {
        const pid = group.slice("project:".length);
        const proj = DATA.projects.find((p) => p.id === pid);
        if (proj) {
          openLightbox(
            proj.images.map((im) => ({ src: im.src, caption: t(im.caption) })),
            idx
          );
        }
      }
    }
  });

  // Language Toggle
  $("#lang-toggle").addEventListener("click", () => {
    state.lang = state.lang === "vi" ? "en" : "vi";
    localStorage.setItem("portfolio_lang", state.lang);
    renderAll();
  });

  // Motion Pause/Resume Toggle (WCAG 2.2.2)
  $("#motion-toggle").addEventListener("click", () => {
    state.motionPaused = !state.motionPaused;
    document.body.classList.toggle("motion-paused", state.motionPaused);
    const ex = EXTRA_COPY[state.lang];
    $("#motion-label").textContent = state.motionPaused ? ex.resume : ex.pause;
    $("#motion-icon").innerHTML = state.motionPaused
      ? '<polygon points="6,4 20,12 6,20"></polygon>'
      : '<rect x="6" y="4" width="4" height="16" rx="1"></rect><rect x="14" y="4" width="4" height="16" rx="1"></rect>';
  });

  // CV Button
  $("#cta-cv").addEventListener("click", () => {
    if (DATA.profile.cvUrl) {
      window.open(DATA.profile.cvUrl, "_blank", "noopener,noreferrer");
    } else {
      showToast(DATA.ui[state.lang].hero.cvAlert);
    }
  });

  /* ------------------------------------------------------------------------
     Progressive Fallbacks for Scroll-Driven Animations
     ------------------------------------------------------------------------ */
  const prefersReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Progress bar JS fallback when native scroll() timeline is unsupported
  if (!CSS.supports("animation-timeline", "scroll()") && !prefersReduced) {
    const progressEl = $("#scroll-progress");
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progressEl.style.transform = `scaleX(${ratio})`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }

  // Reveal-on-scroll JS fallback when view-timeline is unsupported
  if (!CSS.supports("(animation-timeline: view()) and (animation-range: entry)") && !prefersReduced) {
    const revealEls = $$(".reveal-item");
    revealEls.forEach((el) => el.classList.add("reveal-fallback"));
    const revObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revObs.observe(el));
  }

  // Initial paint
  renderAll();
})();
