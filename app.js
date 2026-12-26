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
    database: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg>`,
    layers: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>`,
    search: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    shield: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>`,
    github: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.79-.25.79-.55v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.42.36.78 1.07.78 2.15v3.19c0 .3.21.66.8.55A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`,
    linkedin: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`,
    mail: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    phone: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    arrowUpRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`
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
    toastTimer = setTimeout(() => { el.hidden = true; }, 2500);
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

  function applyAvatarFallback(imgEl) {
    if (!imgEl) return;
    imgEl.src = cfg.avatarUrl || "assets/anime-avatar.jpg";
    imgEl.addEventListener("error", () => {
      if (cfg.avatarFallbackUrl && !imgEl.dataset.fallbackApplied) {
        imgEl.dataset.fallbackApplied = "1";
        imgEl.src = cfg.avatarFallbackUrl;
      }
    });
  }

  function hydrate() {
    document.title = `${cfg.name} — ${cfg.role} (.NET · Azure · Databricks)`;
    $("#brandName").textContent = cfg.shortName || cfg.name;
    $("#heroEyebrow").textContent = cfg.heroEyebrow || "";
    $("#heroGreeting").textContent = cfg.heroGreeting || `Hi, I'm ${cfg.shortName},`;
    $("#heroRoleStroke").textContent = cfg.heroRoleStroke || cfg.role;
    $("#heroHeadlineHighlight").textContent = cfg.heroHeadlineHighlight || "";
    $("#heroSummary").textContent = cfg.heroSummary || "";

    applyAvatarFallback($("#heroAvatarImg"));
    applyAvatarFallback($("#aboutAvatarImg"));

    // Optional resume button
    const resumeBtn = $("#heroResumeBtn");
    if (cfg.resumeUrl) {
      resumeBtn.href = cfg.resumeUrl;
      resumeBtn.hidden = false;
      resumeBtn.setAttribute("download", "Sai-Pavan-Nichanametla-Resume.pdf");
    }

    // Left social rail
    const railItems = [
      { label: "GitHub", href: cfg.githubUrl, icon: ICONS.github },
      { label: "LinkedIn", href: cfg.linkedinUrl, icon: ICONS.linkedin },
      { label: "Email", href: cfg.email ? `mailto:${cfg.email}` : "", icon: ICONS.mail, self: true },
      { label: "Phone", href: cfg.phone ? `tel:${cfg.phone.replace(/\s+/g, "")}` : "", icon: ICONS.phone, self: true }
    ].filter((r) => r.href);

    $("#socialRail").innerHTML = railItems
      .map(
        (r) =>
          `<a href="${escapeHtml(r.href)}" aria-label="${escapeHtml(r.label)}" title="${escapeHtml(r.label)}" ${r.self ? "" : 'target="_blank" rel="noopener noreferrer"'}>${r.icon}</a>`
      )
      .join("");

    // Hero social chips
    const socialChips = [
      { label: "GitHub", href: cfg.githubUrl, icon: ICONS.github },
      { label: "LinkedIn", href: cfg.linkedinUrl, icon: ICONS.linkedin },
      { label: cfg.phone, href: cfg.phone ? `tel:${cfg.phone.replace(/\s+/g, "")}` : "", icon: ICONS.phone, self: true }
    ].filter((s) => s.href);
    $("#heroSocials").innerHTML = socialChips
      .map(
        (s) =>
          `<a class="social-chip" href="${escapeHtml(s.href)}" ${s.self ? "" : 'target="_blank" rel="noopener noreferrer"'}>${s.icon}<span>${escapeHtml(s.label)}</span>${s.self ? "" : ICONS.arrowUpRight}</a>`
      )
      .join("");

    // ID Badge + About
    $("#idBadgeOrg").textContent = cfg.currentCompanyTag || "ENGINEER";
    $("#idBadgeName").textContent = cfg.name;
    $("#idBadgeRole").textContent = cfg.role;
    $("#idBadgeLocation").textContent = cfg.location;
    $("#idBadgeCode").textContent = cfg.badgeId || "SP-2026-IN";

    $("#aboutTitle").textContent = cfg.aboutTitle || "";
    $("#aboutParagraphs").innerHTML = (cfg.aboutParagraphs || [])
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");
    $("#aboutHighlights").innerHTML = (cfg.aboutHighlights || [])
      .map((h) => `<span class="domain-chip">${escapeHtml(h)}</span>`)
      .join("");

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

    // Engineering Principles Pinboard
    $("#principlesTitle").textContent = cfg.principlesTitle || "";
    $("#principlesSubtitle").textContent = cfg.principlesSubtitle || "";
    $("#pinboardGrid").innerHTML = (cfg.principles || [])
      .map(
        (p) => `
        <article class="pin-card tone-${escapeHtml(p.tone || "white")}" style="--tilt:${escapeHtml(p.tilt || "0deg")}">
          <span class="pin-dot" aria-hidden="true"></span>
          <div class="pin-step">${escapeHtml(p.step)}</div>
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.description)}</p>
        </article>`
      )
      .join("");

    // Specializations 2×2
    $("#specGrid").innerHTML = (cfg.specializations || [])
      .map(
        (s) => `
        <article class="card spec-card reveal">
          <div class="spec-top">
            <div class="spec-icon">${ICONS[s.icon] || ICONS.layers}</div>
            <span class="spec-badge">${escapeHtml(s.badge)}</span>
          </div>
          <h3>${escapeHtml(s.title)}</h3>
          <p>${escapeHtml(s.description)}</p>
          <div class="spec-foot">${escapeHtml(s.footer)} →</div>
        </article>`
      )
      .join("");

    // Marquee
    const ms = cfg.marqueeSkills || [];
    $("#marqueeTrack").innerHTML = [...ms, ...ms]
      .map((s) => `<span class="marquee-chip">${escapeHtml(s)}</span>`)
      .join("");

    // Skills 2×2 Progress Cards
    $("#skillGroups").innerHTML = (cfg.skillGroups || [])
      .map(
        (g) => `
        <article class="card reveal">
          <div class="skill-card-head">
            <h3>${escapeHtml(g.name)}</h3>
            <span class="skill-pct">${Number(g.level) || 85}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" data-level="${Number(g.level) || 85}"></div>
          </div>
          <div class="tag-cloud">
            ${(g.items || []).map((it) => `<span class="tech-tag">${escapeHtml(it)}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");

    // Experience
    $("#experienceList").innerHTML = (cfg.experience || [])
      .map(
        (job) => `
        <article class="exp-card reveal">
          <div class="exp-head">
            <span class="exp-period">${escapeHtml(job.period)}</span>
            <span class="spec-badge">${escapeHtml(job.tag || "ROLE")}</span>
          </div>
          <h3 class="exp-role">${escapeHtml(job.role)}</h3>
          <div class="exp-company">${escapeHtml(job.company)} · ${escapeHtml(job.location)}</div>
          <p class="exp-summary">${escapeHtml(job.summary)}</p>
          <div class="exp-label">Key Deliverables</div>
          <ul class="exp-bullets">
            ${(job.highlights || []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>
          <div class="exp-label">Tech Stack &amp; Tools</div>
          <div class="tag-cloud">
            ${(job.tags || []).map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");

    // Projects + Filters
    renderProjectFilters();
    renderProjects("All");
    $("#exploreAllReposBtn").href = cfg.githubUrl;

    // Education & Highlights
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
        (c) => `
        <div class="cred-item">
          <div class="cred-title">${escapeHtml(c.title)}</div>
          <div class="cred-meta">${escapeHtml(c.issuer)} · ${escapeHtml(c.year)}</div>
        </div>`
      )
      .join("");

    // Contact direct pills
    $("#ctaEmailText").textContent = cfg.email;
    $("#ctaPhoneText").textContent = cfg.phone;
    $("#ctaPhoneLink").href = `tel:${(cfg.phone || "").replace(/\s+/g, "")}`;
    if (cfg.linkedinUrl) {
      $("#ctaLinkedIn").href = cfg.linkedinUrl;
      $("#ctaLinkedIn").hidden = false;
    }

    // Footer
    $("#wordmarkFirst").textContent = cfg.wordmarkFirst || "sai pavan";
    $("#wordmarkLast").textContent = cfg.wordmarkLast || "nichanametla";
    $("#footerCopyright").textContent = `© ${new Date().getFullYear()} ${cfg.name}.`;
    $("#footerEmail").textContent = cfg.email;
    $("#footerEmail").href = `mailto:${cfg.email}`;
    $("#footerRepo").href = `${cfg.githubUrl}/saipavannichanametla.github.io`;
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
        const isFeatured = p.featured && category === "All";
        return `
        <article class="project-card ${isFeatured ? "is-featured" : ""}">
          <span class="project-watermark" aria-hidden="true">${escapeHtml(p.num || "")}</span>
          <div class="project-meta">
            <span class="project-pill ${isFeatured ? "project-pill-flagship" : ""}">${escapeHtml(p.status || p.category)}</span>
            <span class="project-pill">${escapeHtml(p.category)}</span>
          </div>
          <h3 class="project-title">${escapeHtml(p.title)}</h3>
          <p class="project-desc">${escapeHtml(p.description)}</p>
          <div class="project-highlights">
            ${(p.highlights || []).map((h) => `<span>${escapeHtml(h)}</span>`).join("")}
          </div>
          <div class="tag-cloud">
            ${(p.stack || []).map((s) => `<span class="tech-tag">${escapeHtml(s)}</span>`).join("")}
          </div>
          ${
            p.githubUrl || p.liveUrl
              ? `<div class="project-links">
                  ${p.githubUrl ? `<a class="btn btn-sm btn-outline" href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.github}<span>View Code</span></a>` : ""}
                  ${p.liveUrl ? `<a class="btn btn-sm btn-yellow" href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer"><span>Live Site</span>${ICONS.arrowUpRight}</a>` : ""}
                </div>`
              : ""
          }
        </article>`;
      })
      .join("");
  }

  // Live Clock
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
      el.textContent = `${time} · Bangalore`;
    } catch {
      el.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }
  }

  // Rotating Role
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
      }, 280);
    }, 3200);
  }

  // Observers (eager reveal + counters + skill bars)
  function setupObservers() {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px -10px 0px" }
    );
    $$(".reveal").forEach((el) => revealObs.observe(el));

    // Safety sweep guarantees zero permanently hidden sections
    const sweep = () => {
      $$(".reveal:not(.is-visible)").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 1.15) {
          el.classList.add("is-visible");
          revealObs.unobserve(el);
        }
      });
    };
    window.addEventListener("scroll", sweep, { passive: true });
    window.addEventListener("hashchange", () => setTimeout(sweep, 220));
    setTimeout(sweep, 350);

    // Count-up stats
    const statObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.target || 0);
          const decimals = Number(el.dataset.decimals || 0);
          const suffix = el.dataset.suffix || "";
          const start = performance.now();
          const duration = 850;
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
      { threshold: 0.2 }
    );
    $$(".stat-num").forEach((el) => statObs.observe(el));

    // Progress bars
    const barObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const fill = entry.target;
          fill.style.width = `${fill.dataset.level || 85}%`;
          barObs.unobserve(fill);
        });
      },
      { threshold: 0.2 }
    );
    $$(".progress-fill").forEach((el) => barObs.observe(el));
  }

  // Scroll Progress + Active Nav Highlight
  function setupScrollUI() {
    const bar = $("#scrollProgressBar");
    const links = $$(".nav-links a");
    const sections = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);

    function onScroll() {
      const top = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.width = `${height > 0 ? Math.min((top / height) * 100, 100) : 0}%`;

      let current = "";
      sections.forEach((s) => {
        if (top >= s.offsetTop - 160) current = s.id;
      });
      links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Theme Toggle (Light ↔ Dark)
  function toggleTheme() {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    const meta = $("#themeColorMeta");
    if (meta) meta.setAttribute("content", next === "dark" ? "#0d0d0b" : "#ffffff");
    try { localStorage.setItem("portfolio-theme", next); } catch {}
    showToast(`Switched to ${next} mode`);
  }

  // Contact Form & Copy Buttons
  function setupContact() {
    $("#heroCopyEmail").addEventListener("click", () => copyText(cfg.email, `Copied ${cfg.email}`));
    $("#ctaCopyEmail").addEventListener("click", () => copyText(cfg.email, `Copied ${cfg.email}`));
    $("#contactCopyMsg").addEventListener("click", () => {
      const name = $("#senderName").value.trim() || "Hiring Team";
      const company = $("#senderCompany").value.trim();
      const msg = $("#senderMessage").value.trim() || "Hi Sai Pavan, I'd love to discuss an engineering opportunity!";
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

  // Command Palette (⌘K)
  const cmdModal = $("#cmdModal");
  const cmdInput = $("#cmdInput");
  const cmdList = $("#cmdList");
  let selectedIdx = 0;
  let filteredCmds = [];

  function getCommands() {
    return [
      { label: "Jump to About & ID Badge", group: "Navigate", run: () => (location.hash = "#about") },
      { label: "Jump to Engineering Process", group: "Navigate", run: () => (location.hash = "#process") },
      { label: "Jump to Technical Stack", group: "Navigate", run: () => (location.hash = "#skills") },
      { label: "Jump to Work Experience", group: "Navigate", run: () => (location.hash = "#experience") },
      { label: "Jump to Featured Projects", group: "Navigate", run: () => (location.hash = "#projects") },
      { label: "Jump to Education", group: "Navigate", run: () => (location.hash = "#education") },
      { label: "Jump to Contact Form", group: "Navigate", run: () => (location.hash = "#contact") },
      { label: `Copy Email (${cfg.email})`, group: "Action", run: () => copyText(cfg.email, `Copied ${cfg.email}`) },
      { label: `Copy Phone (${cfg.phone})`, group: "Action", run: () => copyText(cfg.phone, `Copied ${cfg.phone}`) },
      { label: "Toggle Light / Dark Mode", group: "Theme", run: toggleTheme },
      ...(cfg.linkedinUrl ? [{ label: "Open LinkedIn Profile", group: "Links", run: () => window.open(cfg.linkedinUrl, "_blank", "noopener") }] : []),
      ...(cfg.resumeUrl ? [{ label: "Download Resume (PDF)", group: "Links", run: () => window.open(cfg.resumeUrl, "_blank", "noopener") }] : []),
      { label: "Open GitHub Profile", group: "Links", run: () => window.open(cfg.githubUrl, "_blank", "noopener") }
    ];
  }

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
    cmdModal.addEventListener("click", (e) => { if (e.target === cmdModal) closeCmd(); });
    cmdInput.addEventListener("input", () => { selectedIdx = 0; renderCommands(); });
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
      } else if (e.key === "Escape" && !cmdModal.hidden) {
        closeCmd();
      }
    });
  }

  // Mobile Menu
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

  // Boot
  hydrate();
  updateClock();
  setInterval(updateClock, 30000);
  startRoleRotation();
  setupObservers();
  setupScrollUI();
  $("#themeToggle").addEventListener("click", toggleTheme);
  setupContact();
  setupCommandPalette();
  setupMobileMenu();
})();
