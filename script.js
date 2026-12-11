(function () {
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS)
    ? window.PORTFOLIO_PROJECTS
    : [];

  const projectListEl = document.getElementById("project-list");
  const projectModalEl = document.getElementById("project-modal");
  const modalBodyEl = document.getElementById("modal-body");
  const modalIndexEl = document.getElementById("modal-index");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalBackBtn = document.getElementById("modal-back");
  const modalPrevBtn = document.getElementById("modal-prev");
  const modalNextBtn = document.getElementById("modal-next");

  const resumeModalEl = document.getElementById("resume-modal");
  const resumeCloseBtn = document.getElementById("resume-modal-close");
  const resumeTriggers = document.querySelectorAll("[data-open-resume]");

  const yearEl = document.getElementById("year");
  const navToggleBtn = document.querySelector(".nav-toggle");
  const mobileMenuEl = document.getElementById("mobile-menu");
  const scrollProgressEl = document.getElementById("scroll-progress");

  let activeProjectIndex = -1;
  let lastTriggerEl = null;

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderTagChips(tags) {
    return (tags || [])
      .map((tag) => {
        if (typeof tag === "string") {
          return `<span class="tag">${escapeHtml(tag)}</span>`;
        }
        const categoryClass = tag.category ? ` tag--${escapeHtml(tag.category)}` : "";
        return `<span class="tag${categoryClass}">${escapeHtml(tag.label)}</span>`;
      })
      .join("");
  }

  function renderProjectList() {
    if (!projectListEl) return;

    projectListEl.innerHTML = projects
      .map((project, idx) => {
        const accent = project.accent || "blue";
        const thumbClasses = ["project-thumb"];
        if (project.thumbnailLight) thumbClasses.push("is-light");
        if (project.thumbnailContain) thumbClasses.push("is-contain");
        const thumbStyle = project.thumbnailScale
          ? ` style="--thumb-scale: ${Number(project.thumbnailScale)}"`
          : "";
        const statusBadgeHtml = project.status
          ? `<span class="project-status-badge"><span class="project-status-dot" aria-hidden="true"></span>${escapeHtml(project.status)}</span>`
          : "";
        const tagsHtml = renderTagChips(project.tags);

        return `
          <button
            type="button"
            class="project-row reveal"
            role="listitem"
            data-project-index="${idx}"
            data-accent="${escapeHtml(accent)}"
            style="--stagger: ${idx * 60}ms"
            aria-label="Inspect project ${escapeHtml(project.number)}: ${escapeHtml(project.title)}"
          >
            <div class="${thumbClasses.join(" ")}">
              <img
                src="${escapeHtml(project.thumbnail)}"
                alt="${escapeHtml(project.thumbnailAlt || project.title)}"${thumbStyle}
                loading="lazy"
                decoding="async"
              />
              ${statusBadgeHtml}
            </div>
            <div class="project-card-body">
              <div class="project-card-meta">
                <span class="project-num">${escapeHtml(project.number)}</span>
                <div class="project-tags">${tagsHtml}</div>
              </div>
              <h3 class="project-title">${escapeHtml(project.title)}</h3>
              <p class="project-summary">${escapeHtml(project.summary)}</p>
            </div>
          </button>
        `;
      })
      .join("");

    projectListEl.addEventListener("click", (event) => {
      const row = event.target.closest(".project-row");
      if (!row) return;
      const idx = Number(row.dataset.projectIndex);
      if (!Number.isNaN(idx)) {
        openProjectModal(idx, row);
      }
    });
  }

  function renderProjectModalContent(index) {
    const project = projects[index];
    if (!project) return;

    activeProjectIndex = index;
    modalIndexEl.textContent = `${project.number} / ${String(projects.length).padStart(2, "0")}`;

    const tagsHtml = renderTagChips(project.tags);

    const highlightsHtml = (project.highlights || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    const atGlanceHtml = (project.atGlance || []).length
      ? `
        <section class="case-card">
          <h4 class="section-card-title">At a Glance</h4>
          <dl class="glance-grid">
            ${project.atGlance
              .map(
                (item) => `
                  <div class="glance-item">
                    <dt>${escapeHtml(item.label)}</dt>
                    <dd>${escapeHtml(item.value)}</dd>
                  </div>
                `
              )
              .join("")}
          </dl>
        </section>
      `
      : "";

    const subsystemsHtml = (project.subsystems || []).length
      ? `
        <section class="case-card">
          <h4 class="section-card-title">Engineering Breakdown</h4>
          <div class="subsystem-grid">
            ${project.subsystems
              .map(
                (sub) => `
                  <article class="subsystem-card">
                    <h5>${escapeHtml(sub.title)}</h5>
                    <p>${escapeHtml(sub.body)}</p>
                    ${
                      sub.specs
                        ? `<div class="subsystem-specs">${escapeHtml(sub.specs)}</div>`
                        : ""
                    }
                  </article>
                `
              )
              .join("")}
          </div>
        </section>
      `
      : "";

    const renderMediaCard = (item, figNum, isFull) => {
      const fullClass = isFull ? " is-full" : "";
      const lightClass = item.lightBackdrop ? " is-light" : "";
      const figLabel = `FIG. ${figNum}`;

      if (item.type === "video-link") {
        return `
          <figure class="media-card${fullClass}">
            <a
              class="media-stage media-stage--video-link"
              href="${escapeHtml(item.url)}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Watch ${escapeHtml(item.caption || project.title)} on YouTube"
            >
              <img
                src="${escapeHtml(item.thumb)}"
                alt="${escapeHtml(item.alt || item.caption || project.title)}"
                loading="lazy"
                decoding="async"
              />
              <span class="video-play-badge" aria-hidden="true">
                <span class="video-play-triangle"></span>
              </span>
            </a>
            <figcaption>
              <span class="fig-num">${figLabel}</span>
              ${escapeHtml(item.caption || "")}
              <a class="fig-yt-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
                Watch on YouTube ↗
              </a>
            </figcaption>
          </figure>
        `;
      }

      if (item.type === "youtube") {
        const embedUrl = `https://www.youtube.com/embed/${encodeURIComponent(item.videoId)}?rel=0`;
        const watchUrl = item.url || `https://youtu.be/${encodeURIComponent(item.videoId)}`;
        return `
          <figure class="media-card${fullClass}">
            <div class="media-stage media-stage--embed">
              <iframe
                src="${escapeHtml(embedUrl)}"
                title="${escapeHtml(item.caption || project.title)}"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
              ></iframe>
            </div>
            <figcaption>
              <span class="fig-num">${figLabel}</span>
              ${escapeHtml(item.caption || "")}
              <a class="fig-yt-link" href="${escapeHtml(watchUrl)}" target="_blank" rel="noopener noreferrer">
                Watch on YouTube ↗
              </a>
            </figcaption>
          </figure>
        `;
      }

      if (item.type === "video") {
        return `
          <figure class="media-card${fullClass}">
            <div class="media-stage">
              <video controls preload="metadata" playsinline>
                <source src="${escapeHtml(item.src)}" type="video/mp4" />
                Your browser does not support embedded MP4 playback.
              </video>
            </div>
            <figcaption>
              <span class="fig-num">${figLabel}</span>
              ${escapeHtml(item.caption || "")}
            </figcaption>
          </figure>
        `;
      }

      return `
        <figure class="media-card${fullClass}">
          <div class="media-stage${lightClass}">
            <img
              src="${escapeHtml(item.src)}"
              alt="${escapeHtml(item.alt || project.title)}"
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption>
            <span class="fig-num">${figLabel}</span>
            ${escapeHtml(item.caption || "")}
          </figcaption>
        </figure>
      `;
    };

    const mediaList = project.media || [];
    const hasGroups = mediaList.some((item) => Boolean(item.group));
    let gallerySectionBody = "";

    if (hasGroups) {
      const grouped = [];
      const groupMap = new Map();
      mediaList.forEach((item) => {
        const key = item.group || "Other";
        if (!groupMap.has(key)) {
          const entry = { title: key, items: [] };
          groupMap.set(key, entry);
          grouped.push(entry);
        }
        groupMap.get(key).items.push(item);
      });

      let runningFig = 0;
      gallerySectionBody = grouped
        .map((group) => {
          const cardsHtml = group.items
            .map((item, idxInGroup) => {
              runningFig += 1;
              const isFull =
                group.items.length === 1 || (group.items.length % 2 === 1 && idxInGroup === 0);
              return renderMediaCard(item, runningFig, isFull);
            })
            .join("");

          return `
            <div class="gallery-group">
              <div class="gallery-group-header">
                <h5 class="gallery-group-title">${escapeHtml(group.title)}</h5>
                <span class="gallery-group-count">${group.items.length}</span>
              </div>
              <div class="modal-gallery">${cardsHtml}</div>
            </div>
          `;
        })
        .join("");
    } else {
      const mediaHtml = mediaList
        .map((item, mediaIdx) => {
          const isFull = mediaList.length === 1 || (mediaList.length % 2 === 1 && mediaIdx === 0);
          return renderMediaCard(item, mediaIdx + 1, isFull);
        })
        .join("");
      gallerySectionBody = `<div class="modal-gallery">${mediaHtml}</div>`;
    }

    const bannerStyle = project.bannerTheme ? ` style="background: ${escapeHtml(project.bannerTheme)};"` : "";
    const bannerStatusHtml = project.status
      ? `<span class="project-status-badge project-status-badge--inline"><span class="project-status-dot" aria-hidden="true"></span>${escapeHtml(project.status)}</span>`
      : "";

    modalBodyEl.innerHTML = `
      <div class="case-banner"${bannerStyle}>
        <img
          class="case-banner-bg"
          src="${escapeHtml(project.thumbnail)}"
          alt=""
          aria-hidden="true"
        />
        <div class="case-banner-scrim" aria-hidden="true"></div>
        <div class="case-banner-content">
          <div class="modal-tags">${tagsHtml}</div>
          <h3 class="case-banner-title" id="modal-title">${escapeHtml(project.title)}</h3>
          <p class="case-banner-sub">${escapeHtml(project.subtitle || project.role || "")}</p>
          <div class="case-banner-meta">
            <span class="case-banner-date">${escapeHtml(project.timeline || "")}</span>
            ${bannerStatusHtml}
          </div>
        </div>
      </div>

      <div class="case-stack">
        <section class="case-card">
          <h4 class="section-card-title">Overview</h4>
          <p class="case-overview-text">${escapeHtml(project.overview || project.summary)}</p>
          <ul class="modal-highlights">${highlightsHtml}</ul>
        </section>

        <section class="case-card">
          <h4 class="section-card-title">Documentation &amp; Photos</h4>
          ${gallerySectionBody}
        </section>

        ${atGlanceHtml}
        ${subsystemsHtml}
      </div>
    `;

    modalBodyEl.scrollTop = 0;
  }

  function showBackdropModal(modalEl, triggerEl) {
    if (!modalEl) return;
    lastTriggerEl = triggerEl || document.activeElement;
    modalEl.hidden = false;
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => {
      modalEl.classList.add("is-visible");
    });
    const panel = modalEl.querySelector(".modal-panel");
    if (panel) panel.focus();
  }

  function hideBackdropModal(modalEl) {
    if (!modalEl || modalEl.hidden) return;
    modalEl.classList.remove("is-visible");
    document.body.classList.remove("modal-open");

    modalEl.querySelectorAll("video").forEach((video) => video.pause());

    window.setTimeout(() => {
      modalEl.hidden = true;
      if (modalEl === projectModalEl && modalBodyEl) {
        modalBodyEl.innerHTML = "";
      }
      if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
        lastTriggerEl.focus();
      }
    }, 220);
  }

  function openProjectModal(index, triggerEl) {
    if (!projectModalEl || !projects[index]) return;
    renderProjectModalContent(index);
    showBackdropModal(projectModalEl, triggerEl);
  }

  function openResumeModal(triggerEl) {
    if (!resumeModalEl) return;
    if (mobileMenuEl && !mobileMenuEl.hidden && navToggleBtn) {
      navToggleBtn.setAttribute("aria-expanded", "false");
      mobileMenuEl.hidden = true;
    }
    showBackdropModal(resumeModalEl, triggerEl);
  }

  function stepProjectModal(delta) {
    if (projects.length === 0 || activeProjectIndex < 0) return;
    const nextIndex = (activeProjectIndex + delta + projects.length) % projects.length;
    renderProjectModalContent(nextIndex);
  }

  function setupScrollAnimations() {
    const revealEls = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-in-view"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  function setupScrollProgress() {
    if (!scrollProgressEl) return;
    let ticking = false;

    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const maxScroll =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
      scrollProgressEl.style.transform = `scaleX(${ratio})`;
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", () => hideBackdropModal(projectModalEl));
  }
  if (modalBackBtn) {
    modalBackBtn.addEventListener("click", () => hideBackdropModal(projectModalEl));
  }
  if (modalPrevBtn) {
    modalPrevBtn.addEventListener("click", () => stepProjectModal(-1));
  }
  if (modalNextBtn) {
    modalNextBtn.addEventListener("click", () => stepProjectModal(1));
  }
  if (projectModalEl) {
    projectModalEl.addEventListener("click", (event) => {
      if (event.target === projectModalEl) {
        hideBackdropModal(projectModalEl);
      }
    });
  }

  resumeTriggers.forEach((btn) => {
    btn.addEventListener("click", () => openResumeModal(btn));
  });
  if (resumeCloseBtn) {
    resumeCloseBtn.addEventListener("click", () => hideBackdropModal(resumeModalEl));
  }
  if (resumeModalEl) {
    resumeModalEl.addEventListener("click", (event) => {
      if (event.target === resumeModalEl) {
        hideBackdropModal(resumeModalEl);
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    const resumeOpen = resumeModalEl && !resumeModalEl.hidden;
    const projectOpen = projectModalEl && !projectModalEl.hidden;

    if (event.key === "Escape") {
      if (resumeOpen) hideBackdropModal(resumeModalEl);
      if (projectOpen) hideBackdropModal(projectModalEl);
      return;
    }

    if (projectOpen) {
      if (event.key === "ArrowLeft") {
        stepProjectModal(-1);
      } else if (event.key === "ArrowRight") {
        stepProjectModal(1);
      }
    }
  });

  if (navToggleBtn && mobileMenuEl) {
    navToggleBtn.addEventListener("click", () => {
      const expanded = navToggleBtn.getAttribute("aria-expanded") === "true";
      navToggleBtn.setAttribute("aria-expanded", String(!expanded));
      mobileMenuEl.hidden = expanded;
    });

    mobileMenuEl.addEventListener("click", (event) => {
      if (event.target.tagName === "A") {
        navToggleBtn.setAttribute("aria-expanded", "false");
        mobileMenuEl.hidden = true;
      }
    });
  }

  const brandLinkEl = document.querySelector(".brand");
  if (brandLinkEl) {
    brandLinkEl.addEventListener("click", (event) => {
      event.preventDefault();
      if (projectModalEl && !projectModalEl.hidden) hideBackdropModal(projectModalEl);
      if (resumeModalEl && !resumeModalEl.hidden) hideBackdropModal(resumeModalEl);
      if (mobileMenuEl && !mobileMenuEl.hidden && navToggleBtn) {
        navToggleBtn.setAttribute("aria-expanded", "false");
        mobileMenuEl.hidden = true;
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", "#top");
      }
    });
  }

  renderProjectList();
  setupScrollAnimations();
  setupScrollProgress();
})();
