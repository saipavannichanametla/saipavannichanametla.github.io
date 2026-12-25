/* ============================================================
   PORTFOLIO INTERACTIVITY & CONFIG HYDRATION
   Reads window.PORTFOLIO_CONFIG from config.js
   ============================================================ */
(function () {
  "use strict";

  const cfg = window.PORTFOLIO_CONFIG || {};
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const ICONS = {
    layers: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>`,
    search: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/></svg>`,
    sparkles: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>`,
    github: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.79-.25.79-.55v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.42.36.78 1.07.78 2.15v3.19c0 .3.21.66.8.55A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`,
    linkedin: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`,
    phone: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    arrowUpRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`,
    file: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>`
  };

  function escapeHtml(str = "") {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(successMsg);
    }
  }

  // ── Hydrate Content from config.js ──────────────────────────
  function hydrate() {
    document.title = `${cfg.name} — ${cfg.role} | Portfolio`;

    $("#brandInitials").textContent = cfg.initials || "SP";
    $("#brandName").textContent = cfg.shortName || cfg.name;
    $("#footerInitials").textContent = cfg.initials || "SP";
    $("#footerCopyright").textContent = `© ${new Date().getFullYear()} ${cfg.name}. Built for speed & clarity.`;

    $("#heroEyebrow").textContent = cfg.heroEyebrow || "Open to opportunities";
    $("#heroHeadlineLine1").textContent = cfg.heroHeadlineLine1 || "Building fast,";
    $("#heroHeadlineAccent").textContent = cfg.heroHeadlineAccent || "reliable software";
    $("#heroHeadlineLine2").textContent = cfg.heroHeadlineLine2 || "that scales with purpose.";
    $("#heroRole").textContent = cfg.role || "Software Engineer";
    $("#heroSummary").textContent = cfg.heroSummary || "";

    // Hero social chips
    const socialItems = [
      { label: "LinkedIn", href: cfg.linkedinUrl, icon: ICONS.linkedin },
      { label: "GitHub", href: cfg.githubUrl, icon: ICONS.github }
    ];
    if (cfg.phone) {
      socialItems.push({ label: cfg.phone, href: `tel:${cfg.phone.replace(/\s+/g, "")}`, icon: ICONS.phone, self: true });
    }
    if (cfg.resumeUrl) {
      socialItems.push({ label: "Resume PDF", href: cfg.resumeUrl, icon: ICONS.file });
    }
    $("#heroSocials").innerHTML = socialItems
      .filter((s) => s.href)
      .map(
        (s) =>
          `<a class="social-chip" href="${escapeHtml(s.href)}" ${s.self ? "" : 'target="_blank" rel="noopener noreferrer"'}>${s.icon}<span>${escapeHtml(s.label)}</span>${s.self ? "" : ICONS.arrowUpRight}</a>`
      )
      .join("");

    // About
    $("#aboutTitle").textContent = cfg.aboutTitle || "";
    $("#aboutParagraphs").innerHTML = (cfg.aboutParagraphs || [])
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");
    $("#aboutLocation").textContent = cfg.location || "";
    $("#aboutExp").textContent = cfg.experienceLabel || "";

    // Availability
    const av = cfg.availability || {};
    $("#availStatus").textContent = av.status || "Open to Work";
    $("#availNotice").textContent = av.noticePeriod || "";
    $("#availBadgeDetail").textContent = av.badgeDetail || "";
    $("#availWorkMode").textContent = av.workMode || "";
    $("#targetRoles").innerHTML = (av.targetRoles || [])
      .map((r) => `<span class="role-pill">${escapeHtml(r)}</span>`)
      .join("");

    // Stats (animated on scroll)
    $("#statsGrid").innerHTML = (cfg.stats || [])
      .map(
        (s) => `
        <div class="stat-box">
          <div class="stat-num" data-target="${Number(s.value) || 0}" data-suffix="${escapeHtml(s.suffix || "")}" data-decimals="${Number(s.decimals) || 0}">0${escapeHtml(s.suffix || "")}</div>
          <div class="stat-label">${escapeHtml(s.label)}</div>
          <div class="stat-note">${escapeHtml(s.note || "")}</div>
        </div>`
      )
      .join("");

    // Currently Exploring
    $("#exploreList").innerHTML = (cfg.currentlyExploring || [])
      .map(
        (e) => `
        <div class="explore-item">
          <div class="explore-item-title">${escapeHtml(e.title)}</div>
          <div class="explore-item-tag">${escapeHtml(e.tag)}</div>
        </div>`
      )
      .join("");

    // Quick Links
    const qLinks = [
      { label: "LinkedIn", href: cfg.linkedinUrl },
      { label: "GitHub", href: cfg.githubUrl },
      { label: "Email Me", href: cfg.email ? `mailto:${cfg.email}` : "" },
      { label: "Portfolio Repo", href: `${cfg.githubUrl}/saipavannichanametla.github.io` }
    ];
    if (cfg.resumeUrl) qLinks.push({ label: "Download Resume", href: cfg.resumeUrl });
    $("#quickLinks").innerHTML = qLinks
      .filter((q) => q.href)
      .map(
        (q) =>
          `<a class="quick-link" href="${escapeHtml(q.href)}" ${q.href.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener noreferrer"'}><span>${escapeHtml(q.label)}</span>${ICONS.arrowUpRight}</a>`
      )
      .join("");

    // Marquee (duplicated for seamless loop)
    const skills = cfg.marqueeSkills || [];
    const marqueeHtml = [...skills, ...skills]
      .map((s) => `<span class="marquee-chip">${escapeHtml(s)}</span>`)
      .join("");
    $("#marqueeTrack").innerHTML = marqueeHtml;

    // Capabilities
    $("#capabilitiesGrid").innerHTML = (cfg.capabilities || [])
      .map(
        (c) => `
        <article class="bento-card cap-card spotlight reveal">
          <div class="cap-icon">${ICONS[c.icon] || ICONS.sparkles}</div>
          <h3>${escapeHtml(c.title)}</h3>
          <p>${escapeHtml(c.description)}</p>
        </article>`
      )
      .join("");

    // Skill groups
    $("#skillGroups").innerHTML = (cfg.skillGroups || [])
      .map(
        (g) => `
        <div>
          <div class="skill-group-title">${escapeHtml(g.name)}</div>
          <div class="tag-cloud">
            ${(g.items || []).map((item) => `<span class="tech-tag">${escapeHtml(item)}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");

    // Experience Timeline
    $("#experienceTimeline").innerHTML = (cfg.experience || [])
      .map(
        (job) => `
        <article class="timeline-item bento-card spotlight reveal">
          <span class="timeline-dot" aria-hidden="true"></span>
          <div class="timeline-head">
            <div>
              <h3 class="timeline-role">${escapeHtml(job.role)}</h3>
              <div class="timeline-company">${escapeHtml(job.company)} · ${escapeHtml(job.location || "")}</div>
            </div>
            <span class="timeline-period">${escapeHtml(job.period)}</span>
          </div>
          <p class="timeline-summary">${escapeHtml(job.summary)}</p>
          <ul class="timeline-bullets">
            ${(job.highlights || []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>
          <div class="tag-cloud">
            ${(job.tags || []).map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");

    // Projects + Filters
    renderProjectFilters();
    renderProjects("All");

    // Education & Certifications
    $("#educationList").innerHTML = (cfg.education || [])
      .map(
        (ed) => `
        <div class="cred-item">
          <div class="cred-title">${escapeHtml(ed.degree)}</div>
          <div class="cred-meta">${escapeHtml(ed.institution)} · ${escapeHtml(ed.period)}</div>
          ${ed.detail ? `<div class="cred-detail">${escapeHtml(ed.detail)}</div>` : ""}
        </div>`
      )
      .join("");

    $("#certificationList").innerHTML = (cfg.certifications || [])
      .map(
        (cert) => `
        <div class="cred-item">
          <div class="cred-title">${escapeHtml(cert.title)}</div>
          <div class="cred-meta">${escapeHtml(cert.issuer)} · ${escapeHtml(cert.year)}</div>
        </div>`
      )
      .join("");

    // CTA & Modal email/phone/LinkedIn links
    const ctaLinkedIn = $("#ctaLinkedIn");
    if (cfg.linkedinUrl) {
      ctaLinkedIn.href = cfg.linkedinUrl;
      ctaLinkedIn.hidden = false;
    } else {
      ctaLinkedIn.hidden = true;
    }
    if (cfg.email) {
      $("#modalCopyEmail").textContent = cfg.email;
      $("#ctaEmailText").textContent = cfg.email;
    }
    if (cfg.phone) {
      const wrap = $("#modalPhoneWrap");
      const link = $("#modalPhoneLink");
      wrap.hidden = false;
      link.textContent = cfg.phone;
      link.href = `tel:${cfg.phone.replace(/\s+/g, "")}`;
    }
    if (cfg.githubUrl) {
      $("#footerRepo").href = `${cfg.githubUrl}/saipavannichanametla.github.io`;
    }
  }

  function renderProjectFilters() {
    const categories = ["All", ...new Set((cfg.projects || []).map((p) => p.category))];
    $("#projectFilters").innerHTML = categories
      .map(
        (cat, idx) =>
          `<button class="filter-btn ${idx === 0 ? "active" : ""}" role="tab" aria-selected="${idx === 0}" data-filter="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
      )
      .join("");

    $$(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$(".filter-btn").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderProjects(btn.dataset.filter);
      });
    });
  }

  function renderProjects(category) {
    const list = (cfg.projects || []).filter((p) => category === "All" || p.category === category);
    $("#projectsGrid").innerHTML = list
      .map((p) => {
        const cleanWords = (p.title || "PR")
          .replace(/[^a-zA-Z0-9\s]/g, " ")
          .trim()
          .split(/\s+/)
          .filter(Boolean);
        let initials = "PR";
        if (cleanWords.length >= 2 && cleanWords[0].length > 1) {
          initials = (cleanWords[0][0] + cleanWords[1][0]).toUpperCase();
        } else if (cleanWords.length >= 1) {
          const caps = cleanWords[0].match(/[A-Z]/g);
          initials = (caps && caps.length >= 2 ? caps.slice(0, 2).join("") : cleanWords[0].slice(0, 2)).toUpperCase();
        }
        // Better monogram for CamelCase titles like "GitDemo (.NET / C#)"
        if (cleanWords[0] && /^[A-Z][a-z]+[A-Z]/.test(cleanWords[0])) {
          initials = cleanWords[0].match(/[A-Z]/g).slice(0, 2).join("");
        }
        const isFeatured = p.featured && category === "All";
        return `
        <article class="bento-card project-card spotlight ${isFeatured ? "is-featured" : ""}">
          <div class="project-visual accent-${escapeHtml(p.accent || "indigo")}">
            <div class="visual-top">
              <span class="visual-badge">${escapeHtml(p.category)}</span>
              <span class="visual-badge">${escapeHtml(p.status || "Project")}</span>
            </div>
            <div class="visual-glyph">${escapeHtml(initials)}</div>
          </div>
          <div class="project-body">
            <h3 class="project-title">${escapeHtml(p.title)}</h3>
            <p class="project-desc">${escapeHtml(p.description)}</p>
            <div class="project-highlights">
              ${(p.highlights || []).map((h) => `<span>✓ ${escapeHtml(h)}</span>`).join("")}
            </div>
            <div class="tag-cloud">
              ${(p.stack || []).map((s) => `<span class="tech-tag">${escapeHtml(s)}</span>`).join("")}
            </div>
            <div class="project-links">
              ${p.liveUrl ? `<a class="btn btn-sm btn-primary" href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Live Demo ${ICONS.arrowUpRight}</a>` : ""}
              ${p.githubUrl ? `<a class="btn btn-sm btn-secondary" href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.github}<span>View Code</span></a>` : ""}
            </div>
          </div>
        </article>`;
      })
      .join("");
    bindSpotlight();
  }

  // ── Live Clock ──────────────────────────────────────────────
  function updateClock() {
    const el = $("#liveClock");
    if (!el) return;
    try {
      const tz = cfg.timezone || "Asia/Kolkata";
      const time = new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      }).format(new Date());
      const tzShort = tz.includes("/") ? tz.split("/")[1].replace(/_/g, " ") : tz;
      el.textContent = `${time} · ${tzShort}`;
    } catch {
      el.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }
  }

  // ── Rotating Role Text ──────────────────────────────────────
  function startRoleRotation() {
    const roles = cfg.rotatingRoles || [];
    const el = $("#rotatingRole");
    if (!el || roles.length <= 1) return;
    let idx = 0;
    el.textContent = roles[0];
    setInterval(() => {
      el.classList.add("is-switching");
      setTimeout(() => {
        idx = (idx + 1) % roles.length;
        el.textContent = roles[idx];
        el.classList.remove("is-switching");
      }, 300);
    }, 3200);
  }

  // ── Spotlight Pointer Glow ──────────────────────────────────
  function bindSpotlight() {
    $$(".spotlight").forEach((card) => {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = "1";
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  // ── Scroll Reveals & Animated Counters ──────────────────────
  function setupObservers() {
    // Make above-the-fold hero elements immediately visible
    $$(".hero .reveal").forEach((el) => el.classList.add("is-visible"));

    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );
    $$(".reveal").forEach((el) => revealObs.observe(el));

    // Safety sweep: ensure sections passed via hash jumps or fast scroll never stay hidden
    const sweepVisible = () => {
      $$(".reveal:not(.is-visible)").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.15) {
          el.classList.add("is-visible");
          revealObs.unobserve(el);
        }
      });
    };
    window.addEventListener("scroll", sweepVisible, { passive: true });
    window.addEventListener("hashchange", () => setTimeout(sweepVisible, 250));
    setTimeout(sweepVisible, 400);

    const statObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.target || 0);
          const decimals = Number(el.dataset.decimals || 0);
          const suffix = el.dataset.suffix || "";
          const duration = 900;
          const start = performance.now();
          function tick(now) {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = target * eased;
            el.textContent = `${decimals > 0 ? val.toFixed(decimals) : Math.round(val)}${suffix}`;
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
          statObs.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    $$(".stat-num").forEach((el) => statObs.observe(el));
  }

  // ── Scroll Progress & Active Nav Highlight ──────────────────
  function setupScrollUI() {
    const bar = $("#scrollProgressBar");
    const navLinks = $$(".nav-links a");
    const sections = navLinks.map((a) => $(a.getAttribute("href"))).filter(Boolean);

    function onScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.width = `${docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0}%`;

      let currentId = "";
      sections.forEach((sec) => {
        if (scrollTop >= sec.offsetTop - 180) currentId = sec.id;
      });
      navLinks.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // ── Theme Toggle ────────────────────────────────────────────
  function toggleTheme() {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("portfolio-theme", next); } catch {}
    showToast(`Switched to ${next} mode`);
  }

  // ── Contact Modal ───────────────────────────────────────────
  const contactModal = $("#contactModal");
  function openContact() {
    contactModal.hidden = false;
    contactModal.setAttribute("aria-hidden", "false");
    $("#mobileDrawer").hidden = true;
    $("#mobileMenuBtn").setAttribute("aria-expanded", "false");
    setTimeout(() => $("#senderName").focus(), 40);
  }
  function closeContact() {
    contactModal.hidden = true;
    contactModal.setAttribute("aria-hidden", "true");
  }

  function setupContact() {
    $$("[data-open-contact]").forEach((btn) => btn.addEventListener("click", openContact));
    $("#closeContactModal").addEventListener("click", closeContact);
    contactModal.addEventListener("click", (e) => {
      if (e.target === contactModal) closeContact();
    });

    $("#heroCopyEmail").addEventListener("click", () =>
      copyText(cfg.email, `Copied ${cfg.email}`)
    );
    $("#ctaCopyEmail").addEventListener("click", () =>
      copyText(cfg.email, `Copied ${cfg.email}`)
    );
    $("#modalCopyEmail").addEventListener("click", () =>
      copyText(cfg.email, `Copied ${cfg.email}`)
    );

    $("#copyIntroBtn").addEventListener("click", () => {
      const name = $("#senderName").value.trim() || "Hiring Team";
      const company = $("#senderCompany").value.trim();
      const msg = $("#senderMessage").value.trim() || "Hi, I'd love to connect about an engineering opportunity!";
      copyText(`From: ${name}${company ? ` (${company})` : ""}\n\n${msg}`, "Message copied to clipboard");
    });

    $("#contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#senderName").value.trim();
      const company = $("#senderCompany").value.trim();
      const msg = $("#senderMessage").value.trim();
      const subject = encodeURIComponent(`Opportunity inquiry from ${name}${company ? ` — ${company}` : ""}`);
      const body = encodeURIComponent(`${msg}\n\nBest,\n${name}${company ? `\n${company}` : ""}`);
      window.location.href = `mailto:${cfg.email}?subject=${subject}&body=${body}`;
      showToast("Opening your email client...");
    });
  }

  // ── Command Palette (⌘K / Ctrl+K) ───────────────────────────
  const cmdModal = $("#cmdModal");
  const cmdInput = $("#cmdInput");
  const cmdList = $("#cmdList");
  let selectedIdx = 0;

  function getCommands() {
    return [
      { label: "Jump to About", group: "Navigate", run: () => location.hash = "#about" },
      { label: "Jump to Capabilities & Skills", group: "Navigate", run: () => location.hash = "#skills" },
      { label: "Jump to Experience", group: "Navigate", run: () => location.hash = "#experience" },
      { label: "Jump to Featured Projects", group: "Navigate", run: () => location.hash = "#projects" },
      { label: "Jump to Education", group: "Navigate", run: () => location.hash = "#education" },
      { label: "Open Contact Modal", group: "Action", run: openContact },
      { label: `Copy Email (${cfg.email})`, group: "Action", run: () => copyText(cfg.email, `Copied ${cfg.email}`) },
      { label: "Toggle Light / Dark Theme", group: "Preferences", run: toggleTheme },
      ...(cfg.linkedinUrl ? [{ label: "Open LinkedIn Profile", group: "Links", run: () => window.open(cfg.linkedinUrl, "_blank", "noopener") }] : []),
      { label: "Open GitHub Profile", group: "Links", run: () => window.open(cfg.githubUrl, "_blank", "noopener") },
      ...(cfg.phone ? [{ label: `Copy Phone (${cfg.phone})`, group: "Action", run: () => copyText(cfg.phone, `Copied ${cfg.phone}`) }] : [])
    ];
  }

  let filteredCmds = [];
  function renderCommands() {
    const q = cmdInput.value.trim().toLowerCase();
    filteredCmds = getCommands().filter(
      (c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
    );
    if (selectedIdx >= filteredCmds.length) selectedIdx = 0;
    cmdList.innerHTML = filteredCmds.length
      ? filteredCmds
          .map(
            (c, i) => `
          <li class="cmd-item ${i === selectedIdx ? "selected" : ""}" role="option" aria-selected="${i === selectedIdx}" data-idx="${i}">
            <span>${escapeHtml(c.label)}</span>
            <span class="cmd-group">${escapeHtml(c.group)}</span>
          </li>`
          )
          .join("")
      : `<li class="cmd-item" aria-disabled="true"><span>No matching commands</span></li>`;

    $$(".cmd-item[data-idx]", cmdList).forEach((li) => {
      li.addEventListener("click", () => {
        const cmd = filteredCmds[Number(li.dataset.idx)];
        closeCmd();
        if (cmd) cmd.run();
      });
    });
  }

  function openCmd() {
    cmdModal.hidden = false;
    cmdModal.setAttribute("aria-hidden", "false");
    cmdInput.value = "";
    selectedIdx = 0;
    renderCommands();
    setTimeout(() => cmdInput.focus(), 30);
  }
  function closeCmd() {
    cmdModal.hidden = true;
    cmdModal.setAttribute("aria-hidden", "true");
  }

  function setupCommandPalette() {
    $("#cmdTrigger").addEventListener("click", openCmd);
    cmdModal.addEventListener("click", (e) => {
      if (e.target === cmdModal) closeCmd();
    });
    cmdInput.addEventListener("input", () => {
      selectedIdx = 0;
      renderCommands();
    });
    cmdInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        selectedIdx = (selectedIdx + 1) % Math.max(filteredCmds.length, 1);
        renderCommands();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        selectedIdx = (selectedIdx - 1 + Math.max(filteredCmds.length, 1)) % Math.max(filteredCmds.length, 1);
        renderCommands();
      } else if (e.key === "Enter" && filteredCmds[selectedIdx]) {
        e.preventDefault();
        const cmd = filteredCmds[selectedIdx];
        closeCmd();
        cmd.run();
      }
    });

    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        cmdModal.hidden ? openCmd() : closeCmd();
      } else if (e.key === "Escape") {
        if (!cmdModal.hidden) closeCmd();
        if (!contactModal.hidden) closeContact();
      }
    });
  }

  // ── Mobile Drawer ───────────────────────────────────────────
  function setupMobileMenu() {
    const btn = $("#mobileMenuBtn");
    const drawer = $("#mobileDrawer");
    btn.addEventListener("click", () => {
      const opening = drawer.hidden;
      drawer.hidden = !opening;
      btn.setAttribute("aria-expanded", String(opening));
    });
    $$("a", drawer).forEach((a) =>
      a.addEventListener("click", () => {
        drawer.hidden = true;
        btn.setAttribute("aria-expanded", "false");
      })
    );
  }

  // ── Boot ────────────────────────────────────────────────────
  hydrate();
  updateClock();
  setInterval(updateClock, 30000);
  startRoleRotation();
  bindSpotlight();
  setupObservers();
  setupScrollUI();
  $("#themeToggle").addEventListener("click", toggleTheme);
  setupContact();
  setupCommandPalette();
  setupMobileMenu();
})();
