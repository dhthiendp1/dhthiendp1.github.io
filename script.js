/**
 * Space Calibration Lab — Portfolio Controller
 * Clean vanilla JS, zero external runtime dependencies.
 * Reads structured VI/EN content from window.PORTFOLIO_DATA (data/portfolio-data.js).
 */
(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const state = {
    lang: getInitialLang(),
    motionPaused: false,
    signalOffset: 0.42,
    lightboxItems: [],
    lightboxIndex: 0,
    carouselTimers: [],
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

  function getInitialLang() {
    try {
      const saved = localStorage.getItem('portfolio-lang');
      if (saved === 'vi' || saved === 'en') return saved;
    } catch (_) {
      /* ignore storage errors */
    }
    return 'vi';
  }

  function t(val) {
    if (val == null) return '';
    if (typeof val === 'string') return val;
    return val[state.lang] ?? val.vi ?? val.en ?? '';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function resolvePath(obj, path) {
    return path.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), obj);
  }

  /* ----------------------------------------------------------------------
   * Orbital Calibration Tick Scale (SVG)
   * -------------------------------------------------------------------- */
  function buildTickScale() {
    const group = document.getElementById('tick-scale');
    if (!group) return;
    const ns = 'http://www.w3.org/2000/svg';
    const cx = 200;
    const cy = 200;
    const outerR = 168;
    const total = 72;

    const frag = document.createDocumentFragment();
    for (let i = 0; i < total; i++) {
      const angleDeg = (i * 360) / total;
      const rad = (angleDeg * Math.PI) / 180;
      const isMajor = i % 6 === 0;
      const innerR = isMajor ? outerR - 11 : outerR - 5;

      const line = document.createElementNS(ns, 'line');
      line.setAttribute('x1', (cx + Math.cos(rad) * innerR).toFixed(2));
      line.setAttribute('y1', (cy + Math.sin(rad) * innerR).toFixed(2));
      line.setAttribute('x2', (cx + Math.cos(rad) * outerR).toFixed(2));
      line.setAttribute('y2', (cy + Math.sin(rad) * outerR).toFixed(2));
      line.setAttribute('stroke', isMajor ? 'rgba(34,211,238,0.68)' : 'rgba(148,197,255,0.28)');
      line.setAttribute('stroke-width', isMajor ? '1.6' : '1');
      frag.appendChild(line);
    }
    group.appendChild(frag);
  }

  /* ----------------------------------------------------------------------
   * Theme Switcher (Ocean Dark default + Light Lab)
   * -------------------------------------------------------------------- */
  function applyTheme(theme) {
    const meta = document.querySelector('meta[name="color-scheme"]');
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    if (meta) meta.content = isDark ? 'dark' : 'light';
  }

  function initTheme() {
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', () => {
        const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
        applyTheme(next);
        try {
          localStorage.setItem('color-scheme', next);
        } catch (_) {
          /* ignore */
        }
      });
    }

    window.addEventListener('storage', (event) => {
      if (event.key === 'color-scheme' && (event.newValue === 'light' || event.newValue === 'dark')) {
        applyTheme(event.newValue);
      }
    });
  }

  /* ----------------------------------------------------------------------
   * Pause / Resume Ambient Motion (WCAG 2.2.2)
   * -------------------------------------------------------------------- */
  function updateMotionButton() {
    const btn = document.getElementById('motion-toggle');
    if (!btn) return;
    const ui = DATA.ui[state.lang].hero;
    const icon = btn.querySelector('i');
    const label = document.getElementById('motion-toggle-label');
    if (icon) {
      icon.className = state.motionPaused ? 'fas fa-play' : 'fas fa-pause';
    }
    if (label) {
      label.textContent = state.motionPaused ? ui.resumeMotion : ui.pauseMotion;
    }
  }

  function initMotionControl() {
    if (prefersReducedMotion.matches) {
      state.motionPaused = true;
      document.body.classList.add('motion-paused');
    }

    const btn = document.getElementById('motion-toggle');
    if (btn) {
      btn.addEventListener('click', () => {
        state.motionPaused = !state.motionPaused;
        document.body.classList.toggle('motion-paused', state.motionPaused);
        updateMotionButton();
      });
    }
  }

  /* ----------------------------------------------------------------------
   * Subtle Desktop Parallax on Orbital Calibration Rig
   * -------------------------------------------------------------------- */
  function initParallax() {
    const stage = document.getElementById('orbital-stage');
    const panel = document.querySelector('.hero-visual-panel');
    if (!stage || !panel || isTouchDevice) return;

    panel.addEventListener('pointermove', (e) => {
      if (state.motionPaused || prefersReducedMotion.matches) return;
      const rect = panel.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      stage.style.setProperty('--tilt-x', `${(-y * 8).toFixed(2)}deg`);
      stage.style.setProperty('--tilt-y', `${(x * 8).toFixed(2)}deg`);
    });

    panel.addEventListener('pointerleave', () => {
      stage.style.setProperty('--tilt-x', '0deg');
      stage.style.setProperty('--tilt-y', '0deg');
    });
  }

  /* ----------------------------------------------------------------------
   * Optional "Calibrate Signal" Micro-Interaction
   * -------------------------------------------------------------------- */
  function buildWavePath(phaseOffset, amplitudeScale) {
    const width = 360;
    const midY = 34;
    const freq = (Math.PI * 2 * 2.5) / width;
    const amp = 14 * amplitudeScale;
    const pts = [];
    for (let x = 0; x <= width; x += 4) {
      const y = midY + Math.sin(x * freq + phaseOffset * 3.1) * amp;
      pts.push(`${x === 0 ? 'M' : 'L'}${x},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }

  function renderSignalScope() {
    const refPath = document.getElementById('signal-ref-path');
    const livePath = document.getElementById('signal-live-path');
    const readout = document.getElementById('signal-readout');
    const status = document.getElementById('signal-status');
    const slider = document.getElementById('signal-slider');
    if (!refPath || !livePath || !readout || !status || !slider) return;

    const ui = DATA.ui[state.lang].signalLab;
    const offset = state.signalOffset;
    const absOff = Math.abs(offset);

    refPath.setAttribute('d', buildWavePath(0, 1));
    livePath.setAttribute('d', buildWavePath(offset, 1 + absOff * 0.45));

    slider.value = offset.toFixed(2);
    readout.textContent = `${offset >= 0 ? '+' : ''}${offset.toFixed(2)}`;

    status.classList.remove('locked', 'calibrating', 'drifting');
    if (absOff <= 0.08) {
      status.classList.add('locked');
      status.textContent = ui.locked;
      livePath.setAttribute('stroke', '#34d399');
    } else if (absOff <= 0.25) {
      status.classList.add('calibrating');
      status.textContent = ui.calibrating;
      livePath.setAttribute('stroke', '#22d3ee');
    } else {
      status.classList.add('drifting');
      status.textContent = ui.drifting;
      livePath.setAttribute('stroke', '#fbbf24');
    }
  }

  function initSignalLab() {
    const slider = document.getElementById('signal-slider');
    const snapBtn = document.getElementById('signal-snap-btn');
    const resetBtn = document.getElementById('signal-reset-btn');

    if (slider) {
      slider.addEventListener('input', (e) => {
        state.signalOffset = parseFloat(e.target.value) || 0;
        renderSignalScope();
      });
    }

    if (snapBtn) {
      snapBtn.addEventListener('click', () => {
        state.signalOffset = 0;
        renderSignalScope();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.signalOffset = 0.42;
        renderSignalScope();
      });
    }

    renderSignalScope();
  }

  /* ----------------------------------------------------------------------
   * Native Lightbox Modal (<dialog>)
   * -------------------------------------------------------------------- */
  function openLightbox(items, startIndex = 0) {
    const dialog = document.getElementById('lightbox-dialog');
    if (!dialog || !items || !items.length) return;
    state.lightboxItems = items;
    state.lightboxIndex = startIndex;
    updateLightboxSlide();
    if (!dialog.open) {
      dialog.showModal();
    }
  }

  function updateLightboxSlide() {
    const img = document.getElementById('lightbox-img');
    const title = document.getElementById('lightbox-title');
    const counter = document.getElementById('lightbox-counter');
    const prevBtn = document.getElementById('lightbox-prev-btn');
    const nextBtn = document.getElementById('lightbox-next-btn');

    const item = state.lightboxItems[state.lightboxIndex];
    if (!item || !img) return;

    img.src = item.src;
    img.alt = item.caption || '';
    if (title) title.textContent = item.caption || '';
    if (counter) counter.textContent = `${state.lightboxIndex + 1} / ${state.lightboxItems.length}`;

    const multi = state.lightboxItems.length > 1;
    if (prevBtn) prevBtn.style.visibility = multi ? 'visible' : 'hidden';
    if (nextBtn) nextBtn.style.visibility = multi ? 'visible' : 'hidden';
  }

  function stepLightbox(delta) {
    if (!state.lightboxItems.length) return;
    const len = state.lightboxItems.length;
    state.lightboxIndex = (state.lightboxIndex + delta + len) % len;
    updateLightboxSlide();
  }

  function initLightbox() {
    const dialog = document.getElementById('lightbox-dialog');
    const closeBtn = document.getElementById('lightbox-close-btn');
    const prevBtn = document.getElementById('lightbox-prev-btn');
    const nextBtn = document.getElementById('lightbox-next-btn');
    if (!dialog) return;

    closeBtn?.addEventListener('click', () => dialog.close());
    prevBtn?.addEventListener('click', () => stepLightbox(-1));
    nextBtn?.addEventListener('click', () => stepLightbox(1));

    // Light dismiss when clicking outside modal frame
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) {
        dialog.close();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (!dialog.open) return;
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });
  }

  /* ----------------------------------------------------------------------
   * Render Portfolio Sections from PORTFOLIO_DATA
   * -------------------------------------------------------------------- */
  function clearCarouselTimers() {
    state.carouselTimers.forEach((id) => clearInterval(id));
    state.carouselTimers = [];
  }

  function renderAbout() {
    const ui = DATA.ui[state.lang].about;
    const grid = document.getElementById('about-grid');
    if (!grid) return;

    setText('about-kicker', ui.kicker);
    setText('about-title', ui.title);
    setText('about-subtitle', ui.subtitle);

    grid.innerHTML = `
      <article class="surface-card bento-card hover-lift">
        <div class="bento-icon"><i class="fas fa-crosshairs" aria-hidden="true"></i></div>
        <h3 class="card-title">${escapeHtml(ui.shortTermTitle)}</h3>
        <p class="card-text">${escapeHtml(ui.shortTermBody)}</p>
      </article>
      <article class="surface-card bento-card hover-lift">
        <div class="bento-icon nebula"><i class="fas fa-route" aria-hidden="true"></i></div>
        <h3 class="card-title">${escapeHtml(ui.longTermTitle)}</h3>
        <p class="card-text">${escapeHtml(ui.longTermBody)}</p>
      </article>
    `;
  }

  function renderSolutions() {
    const ui = DATA.ui[state.lang].solutions;
    const grid = document.getElementById('solutions-grid');
    if (!grid) return;

    setText('solutions-kicker', ui.kicker);
    setText('solutions-title', ui.title);
    setText('solutions-subtitle', ui.subtitle);
    setText('solutions-privacy-note', ui.privacyNote);

    grid.innerHTML = DATA.solutions
      .map((sol) => {
        const detailItems = (t(sol.details) || [])
          .map((d) => `<li>${escapeHtml(d)}</li>`)
          .join('');
        const stackChips = (sol.stack || [])
          .map((s) => `<span class="chip">${escapeHtml(s)}</span>`)
          .join('');

        return `
          <article class="surface-card solution-card hover-lift">
            <div class="solution-meta">
              <span class="code-pill">${escapeHtml(sol.code)}</span>
              <span class="tag-subtle">${escapeHtml(t(sol.tag))}</span>
            </div>
            <h3 class="card-title" style="margin:0;">${escapeHtml(t(sol.title))}</h3>
            <div class="psr-list">
              <div class="psr-item">
                <span class="psr-label">${escapeHtml(ui.labelProblem)}</span>
                <p>${escapeHtml(t(sol.problem))}</p>
              </div>
              <div class="psr-item">
                <span class="psr-label">${escapeHtml(ui.labelSolution)}</span>
                <p>${escapeHtml(t(sol.solution))}</p>
              </div>
              <div class="psr-item">
                <span class="psr-label">${escapeHtml(ui.labelResult)}</span>
                <p>${escapeHtml(t(sol.result))}</p>
              </div>
            </div>
            <div class="chip-row">${stackChips}</div>
            <details class="details-panel">
              <summary>${escapeHtml(ui.expandLabel)}</summary>
              <div class="details-body">
                <ul>${detailItems}</ul>
              </div>
            </details>
          </article>
        `;
      })
      .join('');
  }

  function renderProjects() {
    clearCarouselTimers();
    const ui = DATA.ui[state.lang].projects;
    const container = document.getElementById('projects-stack');
    if (!container) return;

    setText('projects-kicker', ui.kicker);
    setText('projects-title', ui.title);
    setText('projects-subtitle', ui.subtitle);

    container.innerHTML = DATA.projects
      .map((proj) => {
        const slides = proj.images
          .map(
            (img, idx) => `
              <div class="carousel-slide ${idx === 0 ? 'active' : ''}">
                <img src="${escapeHtml(img.src)}" alt="${escapeHtml(t(img.caption))}" loading="lazy" data-project="${escapeHtml(proj.id)}" data-index="${idx}">
              </div>`
          )
          .join('');

        const hasMultiple = proj.images.length > 1;
        const tasks = (t(proj.tasks) || []).map((task) => `<li>${escapeHtml(task)}</li>`).join('');
        const tags = (proj.tags || []).map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`).join('');

        return `
          <article class="surface-card project-card">
            <div class="carousel" id="carousel-${escapeHtml(proj.id)}">
              ${slides}
              <span class="carousel-badge">${escapeHtml(t(proj.badge))}</span>
              <button type="button" class="carousel-zoom" data-zoom-project="${escapeHtml(proj.id)}" aria-label="${escapeHtml(ui.labelViewLarger)}">
                <i class="fas fa-expand" aria-hidden="true"></i>
                <span>${escapeHtml(ui.labelViewLarger)}</span>
              </button>
              ${
                hasMultiple
                  ? `
                    <button type="button" class="carousel-btn prev" data-carousel-prev="${escapeHtml(proj.id)}" aria-label="${escapeHtml(ui.prevSlide)}">
                      <i class="fas fa-chevron-left" aria-hidden="true"></i>
                    </button>
                    <button type="button" class="carousel-btn next" data-carousel-next="${escapeHtml(proj.id)}" aria-label="${escapeHtml(ui.nextSlide)}">
                      <i class="fas fa-chevron-right" aria-hidden="true"></i>
                    </button>
                  `
                  : ''
              }
            </div>
            <div class="project-body">
              <div class="solution-meta">
                <span class="code-pill">${escapeHtml(proj.code)}</span>
                <span class="tag-subtle">${escapeHtml(t(proj.subtitle))}</span>
              </div>
              <h3 class="card-title" style="margin:0;font-size:1.38rem;">${escapeHtml(t(proj.title))}</h3>
              <p class="card-text">${escapeHtml(t(proj.description))}</p>
              <div class="project-tasks">
                <h4>${escapeHtml(ui.labelTasks)}</h4>
                <ul>${tasks}</ul>
              </div>
              <div class="chip-row">${tags}</div>
            </div>
          </article>
        `;
      })
      .join('');

    DATA.projects.forEach((proj) => initProjectCarousel(proj));
  }

  function initProjectCarousel(proj) {
    const el = document.getElementById(`carousel-${proj.id}`);
    if (!el) return;
    const slides = el.querySelectorAll('.carousel-slide');
    if (!slides.length) return;

    let current = 0;
    let startX = 0;
    let paused = false;

    const show = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('active', i === current));
    };

    const lightboxItems = proj.images.map((im) => ({
      src: im.src,
      caption: t(im.caption),
    }));

    el.querySelectorAll('img').forEach((img) => {
      img.addEventListener('click', () => {
        openLightbox(lightboxItems, current);
      });
    });

    el.querySelector(`[data-zoom-project="${proj.id}"]`)?.addEventListener('click', () => {
      openLightbox(lightboxItems, current);
    });

    el.querySelector(`[data-carousel-prev="${proj.id}"]`)?.addEventListener('click', () => show(current - 1));
    el.querySelector(`[data-carousel-next="${proj.id}"]`)?.addEventListener('click', () => show(current + 1));

    el.addEventListener('touchstart', (e) => {
      startX = e.changedTouches[0].screenX;
    }, { passive: true });

    el.addEventListener('touchend', (e) => {
      const endX = e.changedTouches[0].screenX;
      if (startX - endX > 45) show(current + 1);
      else if (endX - startX > 45) show(current - 1);
    }, { passive: true });

    el.addEventListener('mouseenter', () => { paused = true; });
    el.addEventListener('mouseleave', () => { paused = false; });

    if (slides.length > 1) {
      const timer = setInterval(() => {
        if (!paused && !state.motionPaused && !prefersReducedMotion.matches) {
          show(current + 1);
        }
      }, 4500);
      state.carouselTimers.push(timer);
    }
  }

  function renderExperienceAndEducation() {
    const ui = DATA.ui[state.lang].experience;
    setText('experience-kicker', ui.kicker);
    setText('experience-title', ui.title);
    setText('experience-subtitle', ui.subtitle);
    setText('exp-heading', ui.expHeading);
    setText('edu-heading', ui.eduHeading);

    const expEl = document.getElementById('experience-timeline');
    if (expEl) {
      expEl.innerHTML = DATA.experience
        .map((item) => {
          const tags = (t(item.highlights) || [])
            .map((h) => `<span class="chip">${escapeHtml(h)}</span>`)
            .join('');
          return `
            <div class="timeline-item">
              <span class="timeline-period">${escapeHtml(t(item.period))}</span>
              <h4 class="timeline-title">${escapeHtml(t(item.role))}</h4>
              <p class="timeline-org">${escapeHtml(t(item.org))}</p>
              <p class="card-text" style="font-size:0.9rem;margin-bottom:12px;">${escapeHtml(t(item.description))}</p>
              <div class="chip-row">${tags}</div>
            </div>
          `;
        })
        .join('');
    }

    const eduEl = document.getElementById('education-timeline');
    if (eduEl) {
      eduEl.innerHTML = DATA.education
        .map(
          (item) => `
            <div class="timeline-item">
              <span class="timeline-period">${escapeHtml(item.period)} · ${escapeHtml(item.meta)}</span>
              <h4 class="timeline-title">${escapeHtml(t(item.degree))}</h4>
              <p class="timeline-org">${escapeHtml(t(item.org))}</p>
              <p class="card-text" style="font-size:0.9rem;">${escapeHtml(t(item.description))}</p>
            </div>
          `
        )
        .join('');
    }
  }

  function renderSkills() {
    const ui = DATA.ui[state.lang].skills;
    const grid = document.getElementById('skills-grid');
    if (!grid) return;

    setText('skills-kicker', ui.kicker);
    setText('skills-title', ui.title);
    setText('skills-subtitle', ui.subtitle);

    grid.innerHTML = DATA.skills
      .map((skill) => {
        let body = '';
        if (skill.meters) {
          body += `<div class="skill-meter-list">
            ${skill.meters
              .map(
                (m) => `
                  <div>
                    <div class="skill-meter-head">
                      <span>${escapeHtml(m.name)}</span>
                      <span>${escapeHtml(m.level)}</span>
                    </div>
                    <div class="meter-track"><div class="meter-fill" style="width:${m.percent}%"></div></div>
                  </div>`
              )
              .join('')}
          </div>`;
        }
        if (skill.chips) {
          body += `<div class="chip-row" style="margin-bottom:16px;">${skill.chips
            .map((c) => `<span class="chip">${escapeHtml(c)}</span>`)
            .join('')}</div>`;
        }
        if (skill.bullets) {
          body += `<ul class="check-list">${(t(skill.bullets) || [])
            .map((b) => `<li><i class="fas fa-check" aria-hidden="true"></i><span>${escapeHtml(b)}</span></li>`)
            .join('')}</ul>`;
        }
        if (skill.summary) {
          body += `<p class="card-text" style="font-size:0.88rem;">${escapeHtml(t(skill.summary))}</p>`;
        }

        return `
          <article class="surface-card bento-card hover-lift">
            <div class="bento-icon"><i class="fas ${escapeHtml(skill.icon)}" aria-hidden="true"></i></div>
            <h3 class="card-title">${escapeHtml(t(skill.title))}</h3>
            ${body}
          </article>
        `;
      })
      .join('');
  }

  function renderCertificationsAndAwards() {
    const ui = DATA.ui[state.lang].certifications;
    setText('certs-kicker', ui.kicker);
    setText('certs-title', ui.title);
    setText('certs-subtitle', ui.subtitle);
    setText('awards-heading', ui.awardsHeading);
    setText('certs-heading', ui.certsHeading);
    setText('gallery-heading', ui.galleryHeading);
    setText('gallery-note', ui.galleryNote);

    const awardsGrid = document.getElementById('awards-grid');
    if (awardsGrid) {
      const awardLightboxItems = DATA.awards.map((a) => ({
        src: a.src,
        caption: `${t(a.title)} (${a.date}) — ${t(a.detail)}`,
      }));

      awardsGrid.innerHTML = DATA.awards
        .map(
          (a, idx) => `
            <button type="button" class="award-card hover-lift" data-award-idx="${idx}">
              <div class="award-thumb">
                <img src="${escapeHtml(a.src)}" alt="${escapeHtml(t(a.title))}" loading="lazy">
              </div>
              <div>
                <h4 class="award-title">${escapeHtml(t(a.title))}</h4>
                <p class="award-meta">${escapeHtml(t(a.detail))} · ${escapeHtml(a.date)}</p>
                <span class="code-pill">${escapeHtml(t(a.badge))}</span>
              </div>
            </button>
          `
        )
        .join('');

      awardsGrid.querySelectorAll('[data-award-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          openLightbox(awardLightboxItems, parseInt(btn.getAttribute('data-award-idx'), 10) || 0);
        });
      });
    }

    const certsGrid = document.getElementById('certs-grid');
    if (certsGrid) {
      certsGrid.innerHTML = DATA.certifications
        .map(
          (c) => `
            <div class="cert-card hover-lift">
              <i class="${escapeHtml(c.icon)} cert-icon" aria-hidden="true"></i>
              <div class="cert-title">${escapeHtml(c.title)}</div>
              <div class="cert-issuer">${escapeHtml(c.issuer)} · ${escapeHtml(c.date)}</div>
            </div>
          `
        )
        .join('');
    }

    const galleryGrid = document.getElementById('gallery-grid');
    if (galleryGrid) {
      const realItems = DATA.labGallery
        .filter((g) => g.src)
        .map((g) => ({ src: g.src, caption: `${t(g.title)} — ${t(g.caption)}` }));

      galleryGrid.innerHTML = DATA.labGallery
        .map((g) => {
          if (g.src) {
            return `
              <div class="gallery-slot has-image hover-lift" data-gallery-src="${escapeHtml(g.src)}" role="button" tabindex="0">
                <img src="${escapeHtml(g.src)}" alt="${escapeHtml(t(g.title))}" loading="lazy">
                <div class="gallery-slot-caption">
                  <div class="gallery-slot-title">${escapeHtml(t(g.title))}</div>
                  <p class="gallery-slot-desc">${escapeHtml(t(g.caption))}</p>
                </div>
              </div>
            `;
          }
          return `
            <div class="gallery-slot">
              <span class="gallery-slot-code">${escapeHtml(g.slot)} · ${escapeHtml(ui.pendingImage)}</span>
              <i class="fas fa-images" style="font-size:1.35rem;color:var(--accent-cyan-text);" aria-hidden="true"></i>
              <h4 class="gallery-slot-title">${escapeHtml(t(g.title))}</h4>
              <p class="gallery-slot-desc">${escapeHtml(t(g.caption))}</p>
            </div>
          `;
        })
        .join('');

      galleryGrid.querySelectorAll('[data-gallery-src]').forEach((card) => {
        const src = card.getAttribute('data-gallery-src');
        const idx = realItems.findIndex((i) => i.src === src);
        const handler = () => openLightbox(realItems, Math.max(0, idx));
        card.addEventListener('click', handler);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handler();
          }
        });
      });
    }
  }

  function renderContact() {
    const ui = DATA.ui[state.lang].contact;
    const p = DATA.profile;
    setText('contact-kicker', ui.kicker);
    setText('contact-title', ui.title);
    setText('contact-subtitle', ui.subtitle);
    setText('footer-copyright', ui.copyright);

    const list = document.getElementById('contact-info-list');
    if (list) {
      list.innerHTML = `
        <a href="mailto:${escapeHtml(p.email)}" class="contact-row">
          <i class="fas fa-envelope" aria-hidden="true"></i>
          <span>${escapeHtml(p.email)}</span>
        </a>
        <div class="contact-row">
          <i class="fas fa-phone" aria-hidden="true"></i>
          <span>${escapeHtml(p.phoneDisplay)}</span>
        </div>
        <div class="contact-row">
          <i class="fas fa-location-dot" aria-hidden="true"></i>
          <span>${escapeHtml(t(p.location))}</span>
        </div>
      `;
    }
  }

  function renderAll() {
    const ui = DATA.ui[state.lang];
    const p = DATA.profile;

    document.documentElement.lang = state.lang;
    document.title =
      state.lang === 'vi'
        ? `${p.fullName} | Space Calibration Lab — Portfolio Kỹ Thuật`
        : `${p.fullName} | Space Calibration Lab — Engineering Portfolio`;

    // Brand & static data-i18n labels
    setText('brand-name', p.brandName);
    setText('brand-sub', p.brandTag);
    setText('lang-label', state.lang.toUpperCase());

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const value = resolvePath(ui, el.getAttribute('data-i18n'));
      if (typeof value === 'string') el.textContent = value;
    });

    // Hero
    setText('hero-eyebrow', ui.hero.eyebrow);
    setText('hero-greeting', ui.hero.greeting);
    setText('hero-name', p.fullName);
    setText('hero-role', t(p.role));
    setText('hero-intro', t(p.heroIntro));
    setText('hero-telemetry-role', ui.hero.telemetryRole);
    setText('hero-current-focus', t(p.currentFocus));
    setText('rig-caption', ui.hero.planetCaption);
    updateMotionButton();

    // Signal Lab text
    setText('signal-title', ui.signalLab.title);
    setText('signal-subtitle', ui.signalLab.subtitle);
    setText('signal-slider-label', ui.signalLab.sliderLabel);
    setText('signal-nominal', ui.signalLab.nominal);
    setText('signal-snap-btn', ui.signalLab.snap);
    setText('signal-reset-btn', ui.signalLab.reset);
    renderSignalScope();

    // Lightbox labels
    setText('lightbox-close-label', ui.lightbox.close);
    setText('lightbox-prev-label', ui.lightbox.prev);
    setText('lightbox-next-label', ui.lightbox.next);

    // Dynamic sections
    renderAbout();
    renderSolutions();
    renderProjects();
    renderExperienceAndEducation();
    renderSkills();
    renderCertificationsAndAwards();
    renderContact();
  }

  /* ----------------------------------------------------------------------
   * Language Switcher, CV Button, Menu & Scroll Spy
   * -------------------------------------------------------------------- */
  function initControls() {
    document.getElementById('lang-toggle')?.addEventListener('click', () => {
      state.lang = state.lang === 'vi' ? 'en' : 'vi';
      try {
        localStorage.setItem('portfolio-lang', state.lang);
      } catch (_) {
        /* ignore */
      }
      renderAll();
    });

    document.getElementById('hero-cta-cv')?.addEventListener('click', () => {
      if (DATA.profile.cvUrl) {
        window.open(DATA.profile.cvUrl, '_blank', 'noopener,noreferrer');
      } else {
        alert(DATA.ui[state.lang].hero.cvAlert);
      }
    });

    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (menuBtn && mobileMenu) {
      menuBtn.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
      });
      mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          mobileMenu.classList.remove('open');
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('back-to-top');
    const sections = document.querySelectorAll('section[id], footer[id]');
    const navLinks = document.querySelectorAll('.nav-links .nav-link');

    backToTop?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion.matches ? 'auto' : 'smooth' });
    });

    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY;
        navbar?.classList.toggle('scrolled', y > 24);
        backToTop?.classList.toggle('visible', y > 360);

        let currentId = 'home';
        sections.forEach((sec) => {
          if (y >= sec.offsetTop - 160) {
            currentId = sec.id;
          }
        });

        navLinks.forEach((link) => {
          const href = link.getAttribute('href');
          link.classList.toggle('active', href === `#${currentId}`);
        });
      },
      { passive: true }
    );
  }

  /* ----------------------------------------------------------------------
   * Boot
   * -------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    buildTickScale();
    initTheme();
    initMotionControl();
    initParallax();
    initSignalLab();
    initLightbox();
    initControls();
    renderAll();
  });
})();