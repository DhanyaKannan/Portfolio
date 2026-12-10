/* ==========================================================================
   Dhanya Kannan — Portfolio Interactions & Content
   ========================================================================== */

/**
 * Optional profile photo path or URL for the center badge.
 * Leave empty ("") to display the "DK" monogram.
 * Example: const PROFILE_PHOTO_URL = "./photo.jpg";
 */
const PROFILE_PHOTO_URL = "./profile.jpg";

(() => {
  "use strict";

  const EMAIL_ADDRESS = "dhanyakannan276@gmail.com";
  const GITHUB_URL = "https://github.com/DhanyaKannan";
  const LINKEDIN_URL = "https://www.linkedin.com/in/dhanyakannan";
  const RESUME_PDF_URL = "./Resume-DhanyaK.pdf";
  const THEME_STORAGE_KEY = "portfolio-theme";

  const PROXIMITY_RADIUS = 150;
  const MAX_LEAN_PX = 16;

  /* ------------------------------------------------------------------------
     Portfolio Content Data (verbatim per specification)
     ------------------------------------------------------------------------ */
  const ABOUT_DATA = {
    introName: "Dhanya",
    introBefore: "Hi, I'm ",
    introAfter:
      ". A recent MCA (Master of Computer Applications) graduate with a strong passion for front-end web development and creating intuitive digital experiences.",
    paragraphTwo:
      "My journey has been filled with challenges and achievements, making me passionate about continuous learning and growth. I hold a BSC.COMPUTER SCIENCE(BSc.CS) degree. I'm always excited to take on new opportunities and contribute my skills to make a positive impact.",
    softSkills: ["Team collaboration", "Adaptability"]
  };

  const SKILL_GROUPS = [
    { name: "Frontend", items: ["HTML", "CSS", "JavaScript", "React.js", "Bootstrap"] },
    { name: "Backend", items: ["Node.js", "Express.js"] },
    { name: "Database", items: ["MongoDB Atlas", "Compass"] },
    { name: "Mobile", items: ["React Native (Expo)"] },
    { name: "Tools", items: ["VS Code", "Postman", "GitHub"] }
  ];

  const PROJECTS = [
    {
      id: "habitflow",
      title: "HabitFlow",
      date: "December 2026",
      description: "A mobile app for tracking daily habits.",
      whatIDid: "Built and published it on Google Play.",
      chips: [],
      linkLabel: "Open on Google Play ↗",
      linkUrl: "https://play.google.com/store/apps/details?id=com.dhanyakannan.habitflow",
      icon: "check"
    },
    {
      id: "tms-mobile",
      title: "TMS Mobile",
      date: "October 2026",
      description:
        "Android version of the Ticket Management System for creating and managing support tickets. Installed through an APK file.",
      whatIDid: "Adapted the existing TMS for Android.",
      chips: [],
      linkLabel: "",
      linkUrl: "",
      icon: "phone"
    },
    {
      id: "tms-web",
      title: "TMS Web",
      date: "March 2026",
      description: "Ticket system built with React.js, Node.js, Express.js and MongoDB Atlas.",
      whatIDid: "Designed an organized, user-friendly ticket flow.",
      chips: ["React.js", "Node.js", "Express.js", "MongoDB Atlas"],
      linkLabel: "Open live demo ↗",
      linkUrl: "https://tms009.rvscasmcafsd2k25.in/login",
      icon: "ticket"
    }
  ];

  const EDUCATION_ITEMS = [
    {
      degree: "Master of Computer Applications (MCA)",
      meta: "Pursuing · 92%",
      school: "RVS College of Arts and Science, Coimbatore"
    },
    {
      degree: "B.Sc. Computer Science",
      meta: "2024 · 85%",
      school: "RVS College of Arts and Science, Coimbatore"
    }
  ];

  const RESUME_SUMMARY =
    "MCA student with hands-on web and mobile development experience across the React and Node.js stack, with an app live on Google Play.";

  const SECTION_TITLES = {
    about: "About",
    skills: "Skills",
    projects: "Projects",
    education: "Education",
    resume: "Resume",
    contact: "Contact",
    list: "Portfolio Overview"
  };

  /* ------------------------------------------------------------------------
     State & DOM References
     ------------------------------------------------------------------------ */
  const radialMenu = document.getElementById("radial-menu");
  const centerBadge = document.getElementById("center-badge");
  const centerBadgeContent = document.getElementById("center-badge-content");
  const bubbleSlots = Array.from(document.querySelectorAll(".bubble-slot"));
  const bubbleBtns = Array.from(document.querySelectorAll(".bubble-btn"));
  const particleLayer = document.getElementById("particle-layer");

  const listViewBtn = document.getElementById("list-view-btn");
  const soundToggleBtn = document.getElementById("sound-toggle-btn");
  const soundToggleLabel = document.getElementById("sound-toggle-label");
  const soundIconOff = document.getElementById("sound-icon-off");
  const soundIconOn = document.getElementById("sound-icon-on");
  const themeToggleBtn = document.getElementById("theme-toggle-btn");
  const themeIconSun = document.getElementById("theme-icon-sun");
  const themeIconMoon = document.getElementById("theme-icon-moon");
  const themeColorMeta = document.getElementById("theme-color-meta");

  const panelOverlay = document.getElementById("panel-overlay");
  const panelCard = document.getElementById("panel-card");
  const panelTitle = document.getElementById("panel-title");
  const panelBody = document.getElementById("panel-body");
  const panelCloseBtn = document.getElementById("panel-close-btn");

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const colorSchemeQuery = window.matchMedia("(prefers-color-scheme: light)");

  let isMenuOpen = true;
  let soundEnabled = false;
  let audioCtx = null;
  let selectedProjectIndex = 0;
  let lastTriggerEl = null;
  let floatEnableTimer = null;
  let closePanelTimer = null;
  let pointerFramePending = false;
  let latestPointer = { x: 0, y: 0, active: false };

  const leanState = bubbleSlots.map(() => ({ x: 0, y: 0 }));

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function prefersReducedMotion() {
    return reducedMotionQuery.matches;
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function createProjectSvg(iconType) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.75");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    const addPath = (tag, attrs) => {
      const node = document.createElementNS(ns, tag);
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
      svg.appendChild(node);
    };

    if (iconType === "check") {
      addPath("path", { d: "M9 12l2 2 4-4" });
      addPath("circle", { cx: "12", cy: "12", r: "9" });
    } else if (iconType === "phone") {
      addPath("rect", { x: "7", y: "2", width: "10", height: "20", rx: "2" });
      addPath("line", { x1: "12", y1: "18", x2: "12.01", y2: "18" });
    } else if (iconType === "ticket") {
      addPath("rect", { x: "3", y: "5", width: "18", height: "14", rx: "2" });
      addPath("line", { x1: "3", y1: "10", x2: "21", y2: "10" });
      addPath("line", { x1: "8", y1: "15", x2: "13", y2: "15" });
    } else {
      addPath("rect", { x: "3", y: "4", width: "18", height: "16", rx: "2" });
      addPath("line", { x1: "3", y1: "9", x2: "21", y2: "9" });
      addPath("line", { x1: "9", y1: "20", x2: "9", y2: "9" });
    }

    return svg;
  }

  /* ------------------------------------------------------------------------
     Center Badge Photo Setup
     ------------------------------------------------------------------------ */
  function initCenterBadgePhoto() {
    const trimmed = typeof PROFILE_PHOTO_URL === "string" ? PROFILE_PHOTO_URL.trim() : "";
    if (!trimmed) return;

    const img = document.createElement("img");
    img.className = "center-badge-photo";
    img.src = trimmed;
    img.alt = "Dhanya Kannan";
    img.addEventListener("error", () => {
      centerBadge.replaceChildren(centerBadgeContent);
    });
    centerBadge.replaceChildren(img);
  }

  /* ------------------------------------------------------------------------
     Web Audio API Synthesized "Pop" (OFF by default)
     ------------------------------------------------------------------------ */
  function playPopSound(volume = 0.16) {
    if (!soundEnabled) return;

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    try {
      if (!audioCtx) {
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.045);
      osc.frequency.exponentialRampToValueAtTime(280, now + 0.09);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + 0.1);
    } catch (_err) {
      // Ignore audio errors when browser blocks playback
    }
  }

  function updateSoundToggleUI() {
    soundToggleBtn.setAttribute("aria-pressed", String(soundEnabled));
    soundToggleLabel.textContent = soundEnabled ? "Sound on" : "Sound off";
    soundIconOff.classList.toggle("is-hidden", soundEnabled);
    soundIconOn.classList.toggle("is-hidden", !soundEnabled);
  }

  /* ------------------------------------------------------------------------
     Theme (Dark / Light) Persistence & Toggle
     ------------------------------------------------------------------------ */
  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (_err) {
      // Ignore storage errors
    }
    return null;
  }

  function getPreferredTheme() {
    const saved = getSavedTheme();
    if (saved) return saved;
    return colorSchemeQuery.matches ? "light" : "dark";
  }

  function applyTheme(theme, persist = false) {
    const normalized = theme === "light" ? "light" : "dark";
    const isLight = normalized === "light";

    document.documentElement.setAttribute("data-theme", normalized);

    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", isLight ? "#FFF3F7" : "#0F172A");
    }

    if (themeIconSun && themeIconMoon && themeToggleBtn) {
      // Moon icon in light mode, Sun icon in dark mode
      themeIconMoon.classList.toggle("is-hidden", !isLight);
      themeIconSun.classList.toggle("is-hidden", isLight);
      const label = isLight ? "Switch to dark mode" : "Switch to light mode";
      themeToggleBtn.setAttribute("aria-label", label);
      themeToggleBtn.setAttribute("title", label);
    }

    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, normalized);
      } catch (_err) {
        // Ignore storage errors
      }
    }
  }

  /* ------------------------------------------------------------------------
     Particle Burst Effect
     ------------------------------------------------------------------------ */
  function spawnBurstParticles(x, y, count = 10, spread = 56) {
    if (prefersReducedMotion()) return;

    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const distance = spread * (0.55 + Math.random() * 0.65);
      const size = 5 + Math.random() * 7;
      const duration = 420 + Math.round(Math.random() * 220);

      const dot = document.createElement("span");
      dot.className = "burst-particle";
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.setProperty("--px", `${x}px`);
      dot.style.setProperty("--py", `${y}px`);
      dot.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
      dot.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
      dot.style.setProperty("--p-dur", `${duration}ms`);

      particleLayer.appendChild(dot);
      window.setTimeout(() => dot.remove(), duration + 40);
    }
  }

  /* ------------------------------------------------------------------------
     Radial Menu Open / Close & Load Fly-out
     ------------------------------------------------------------------------ */
  function setMenuOpen(open) {
    isMenuOpen = open;
    radialMenu.dataset.open = String(open);
    centerBadge.setAttribute("aria-expanded", String(open));

    window.clearTimeout(floatEnableTimer);

    if (open) {
      radialMenu.classList.add("is-open");
      if (!prefersReducedMotion()) {
        floatEnableTimer = window.setTimeout(() => {
          if (isMenuOpen) {
            radialMenu.classList.add("is-floating");
          }
        }, 880);
      }
    } else {
      radialMenu.classList.remove("is-floating", "is-open");
      resetAllLeans();
    }
  }

  /* ------------------------------------------------------------------------
     Pointer Proximity Lean (150px radius, up to 16px)
     ------------------------------------------------------------------------ */
  function applyLean(index, x, y) {
    const prev = leanState[index];
    if (Math.abs(prev.x - x) < 0.05 && Math.abs(prev.y - y) < 0.05) return;

    prev.x = x;
    prev.y = y;
    const leanEl = bubbleSlots[index].querySelector(".bubble-lean");
    if (leanEl) {
      leanEl.style.setProperty("--lx", `${x.toFixed(2)}px`);
      leanEl.style.setProperty("--ly", `${y.toFixed(2)}px`);
    }
  }

  function resetAllLeans() {
    bubbleSlots.forEach((_, idx) => applyLean(idx, 0, 0));
  }

  function updatePointerLeans() {
    pointerFramePending = false;

    if (!latestPointer.active || !isMenuOpen || !panelOverlay.hidden || prefersReducedMotion()) {
      resetAllLeans();
      return;
    }

    const px = latestPointer.x;
    const py = latestPointer.y;

    bubbleSlots.forEach((slot, idx) => {
      const orb = slot.querySelector(".bubble-orb");
      if (!orb) return;

      const rect = orb.getBoundingClientRect();
      const restingCx = rect.left + rect.width / 2 - leanState[idx].x;
      const restingCy = rect.top + rect.height / 2 - leanState[idx].y;

      const dx = px - restingCx;
      const dy = py - restingCy;
      const dist = Math.hypot(dx, dy);

      if (dist < PROXIMITY_RADIUS && dist > 0.5) {
        const factor = (1 - dist / PROXIMITY_RADIUS) * MAX_LEAN_PX;
        applyLean(idx, (dx / dist) * factor, (dy / dist) * factor);
      } else {
        applyLean(idx, 0, 0);
      }
    });
  }

  function schedulePointerLean() {
    if (pointerFramePending) return;
    pointerFramePending = true;
    window.requestAnimationFrame(updatePointerLeans);
  }

  /* ------------------------------------------------------------------------
     Section Content Builders
     ------------------------------------------------------------------------ */
  function buildAboutSection() {
    const frag = document.createDocumentFragment();

    const p1 = el("p", "panel-copy");
    p1.appendChild(document.createTextNode(ABOUT_DATA.introBefore));
    p1.appendChild(el("strong", "about-highlight", ABOUT_DATA.introName));
    p1.appendChild(document.createTextNode(ABOUT_DATA.introAfter));
    frag.appendChild(p1);

    frag.appendChild(el("p", "panel-copy", ABOUT_DATA.paragraphTwo));
    frag.appendChild(el("h3", "panel-subheading", "Soft skills"));

    const chips = el("div", "chip-list");
    ABOUT_DATA.softSkills.forEach((skill) => chips.appendChild(el("span", "chip", skill)));
    frag.appendChild(chips);
    return frag;
  }

  function buildSkillsSection() {
    const wrapper = el("div", "skill-groups");
    SKILL_GROUPS.forEach((group) => {
      const groupEl = el("div", "skill-group");
      groupEl.appendChild(el("h3", "skill-group-title", group.name));
      const chips = el("div", "chip-list");
      group.items.forEach((item) => chips.appendChild(el("span", "chip", item)));
      groupEl.appendChild(chips);
      wrapper.appendChild(groupEl);
    });
    return wrapper;
  }

  function renderProjectDetail(container, project) {
    container.replaceChildren();

    const head = el("div", "project-detail-head");
    head.appendChild(el("h3", "project-detail-title", project.title));
    head.appendChild(el("span", "project-detail-date", project.date));
    container.appendChild(head);

    container.appendChild(el("p", "project-detail-desc", project.description));

    const did = el("p", "project-detail-did");
    did.appendChild(el("strong", "", "What I did: "));
    did.appendChild(document.createTextNode(project.whatIDid));
    container.appendChild(did);

    if (project.chips.length > 0) {
      const chips = el("div", "chip-list project-detail-chips");
      project.chips.forEach((tech) => chips.appendChild(el("span", "chip", tech)));
      container.appendChild(chips);
    }

    const actions = el("div", "btn-row");
    if (project.linkUrl) {
      const primary = el("a", "action-btn action-btn--primary", project.linkLabel);
      primary.href = project.linkUrl;
      primary.target = "_blank";
      primary.rel = "noopener";
      actions.appendChild(primary);
    }

    const githubBtn = el("a", "action-btn action-btn--ghost", "More on GitHub ↗");
    githubBtn.href = GITHUB_URL;
    githubBtn.target = "_blank";
    githubBtn.rel = "noopener";
    actions.appendChild(githubBtn);

    container.appendChild(actions);
  }

  function buildProjectsSection() {
    const frag = document.createDocumentFragment();
    const row = el("div", "project-bubbles-row");
    row.setAttribute("role", "group");
    row.setAttribute("aria-label", "Select a project");

    const detailCard = el("div", "project-detail-card");
    const projectButtons = [];

    PROJECTS.forEach((project, idx) => {
      const btn = el("button", "project-bubble-btn");
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(idx === selectedProjectIndex));
      btn.setAttribute("aria-label", `Select ${project.title}`);
      if (idx === selectedProjectIndex) {
        btn.classList.add("is-selected");
      }

      const orb = el("span", "project-bubble-orb");
      orb.setAttribute("aria-hidden", "true");
      orb.appendChild(createProjectSvg(project.icon));

      const name = el("span", "project-bubble-name", project.title);
      btn.append(orb, name);

      btn.addEventListener("click", () => {
        selectedProjectIndex = idx;
        projectButtons.forEach((item, i) => {
          const active = i === idx;
          item.classList.toggle("is-selected", active);
          item.setAttribute("aria-pressed", String(active));
        });

        const orbRect = orb.getBoundingClientRect();
        spawnBurstParticles(
          orbRect.left + orbRect.width / 2,
          orbRect.top + orbRect.height / 2,
          8,
          38
        );
        playPopSound(0.14);

        btn.classList.remove("is-popping");
        void btn.offsetWidth;
        btn.classList.add("is-popping");

        renderProjectDetail(detailCard, project);
      });

      projectButtons.push(btn);
      row.appendChild(btn);
    });

    renderProjectDetail(detailCard, PROJECTS[selectedProjectIndex]);
    frag.append(row, detailCard);
    return frag;
  }

  function buildEducationSection() {
    const frag = document.createDocumentFragment();
    const eduList = el("div", "edu-list");

    EDUCATION_ITEMS.forEach((item) => {
      const card = el("div", "edu-item");
      card.appendChild(el("h3", "edu-degree", item.degree));
      card.appendChild(el("p", "edu-meta", item.meta));
      card.appendChild(el("p", "edu-school", item.school));
      eduList.appendChild(card);
    });

    frag.appendChild(eduList);
    return frag;
  }

  function buildResumeSection() {
    const wrap = el("div", "resume-panel");
    wrap.appendChild(el("p", "panel-copy", RESUME_SUMMARY));

    const link = el("a", "action-btn action-btn--primary", "View / download PDF");
    link.href = RESUME_PDF_URL;
    link.target = "_blank";
    link.rel = "noopener";
    wrap.appendChild(link);
    return wrap;
  }

  function copyEmailToClipboard(button) {
    const markCopied = () => {
      button.textContent = "Copied!";
      window.clearTimeout(button._copyTimer);
      button._copyTimer = window.setTimeout(() => {
        button.textContent = "Copy email";
      }, 1500);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(EMAIL_ADDRESS).then(markCopied).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }

    function fallbackCopy() {
      const temp = document.createElement("textarea");
      temp.value = EMAIL_ADDRESS;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand("copy");
        markCopied();
      } catch (_err) {
        // Clipboard unavailable
      } finally {
        temp.remove();
      }
    }
  }

  function buildContactSection() {
    const wrap = el("div", "contact-panel");
    wrap.appendChild(el("h3", "contact-heading", "Let's connect"));

    const pill = el("div", "status-pill");
    const dot = el("span", "status-dot");
    dot.setAttribute("aria-hidden", "true");
    pill.append(dot, el("span", "", "Open to internships & full-time roles"));
    wrap.appendChild(pill);

    wrap.appendChild(el("p", "contact-email", EMAIL_ADDRESS));

    const actions = el("div", "btn-row");

    const emailBtn = el("a", "action-btn action-btn--primary", "Email me");
    emailBtn.href = `mailto:${EMAIL_ADDRESS}`;

    const copyBtn = el("button", "action-btn action-btn--ghost", "Copy email");
    copyBtn.type = "button";
    copyBtn.addEventListener("click", () => copyEmailToClipboard(copyBtn));

    const githubBtn = el("a", "action-btn action-btn--ghost", "GitHub");
    githubBtn.href = GITHUB_URL;
    githubBtn.target = "_blank";
    githubBtn.rel = "noopener";

    const linkedinBtn = el("a", "action-btn action-btn--ghost", "LinkedIn");
    linkedinBtn.href = LINKEDIN_URL;
    linkedinBtn.target = "_blank";
    linkedinBtn.rel = "noopener";

    actions.append(emailBtn, copyBtn, githubBtn, linkedinBtn);
    wrap.appendChild(actions);
    return wrap;
  }

  function buildListSection() {
    const container = el("div", "list-sections");
    const sections = [
      { key: "about", builder: buildAboutSection },
      { key: "skills", builder: buildSkillsSection },
      { key: "projects", builder: buildProjectsSection },
      { key: "education", builder: buildEducationSection },
      { key: "resume", builder: buildResumeSection },
      { key: "contact", builder: buildContactSection }
    ];

    sections.forEach(({ key, builder }) => {
      const sec = el("section", "list-section");
      sec.appendChild(el("h3", "list-section-title", SECTION_TITLES[key]));
      sec.appendChild(builder());
      container.appendChild(sec);
    });

    return container;
  }

  const SECTION_BUILDERS = {
    about: buildAboutSection,
    skills: buildSkillsSection,
    projects: buildProjectsSection,
    education: buildEducationSection,
    resume: buildResumeSection,
    contact: buildContactSection,
    list: buildListSection
  };

  /* ------------------------------------------------------------------------
     Modal Dialog Open / Close with clip-path Origin & Focus Management
     ------------------------------------------------------------------------ */
  function setClipOrigin(x, y) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const maxRadius = Math.ceil(Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y)));

    panelOverlay.style.setProperty("--origin-x", `${Math.round(x)}px`);
    panelOverlay.style.setProperty("--origin-y", `${Math.round(y)}px`);
    panelOverlay.style.setProperty("--origin-r", `${maxRadius}px`);
  }

  function openPanel(sectionKey, originX, originY, triggerEl) {
    const builder = SECTION_BUILDERS[sectionKey];
    if (!builder) return;

    window.clearTimeout(closePanelTimer);
    lastTriggerEl = triggerEl || document.activeElement;

    panelTitle.textContent = SECTION_TITLES[sectionKey] || "";
    panelBody.replaceChildren(builder());
    panelBody.scrollTop = 0;

    setClipOrigin(originX, originY);

    panelOverlay.hidden = false;
    panelOverlay.setAttribute("aria-hidden", "false");
    panelOverlay.classList.remove("is-visible");

    // Force style flush so clip-path expands from the exact tapped coordinates
    void panelOverlay.offsetWidth;
    panelOverlay.classList.add("is-visible");

    window.requestAnimationFrame(() => {
      panelCloseBtn.focus({ preventScroll: true });
    });
  }

  function closePanel() {
    if (panelOverlay.hidden) return;

    panelOverlay.classList.remove("is-visible");
    bubbleBtns.forEach((btn) => btn.classList.remove("is-popping"));

    const finishClose = () => {
      panelOverlay.hidden = true;
      panelOverlay.setAttribute("aria-hidden", "true");
      if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
        lastTriggerEl.focus({ preventScroll: true });
      }
      lastTriggerEl = null;
    };

    if (prefersReducedMotion()) {
      finishClose();
      return;
    }

    closePanelTimer = window.setTimeout(finishClose, 380);
  }

  function trapDialogFocus(event) {
    if (event.key !== "Tab" || panelOverlay.hidden) return;

    const focusables = Array.from(
      panelCard.querySelectorAll(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      )
    );
    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ------------------------------------------------------------------------
     Event Bindings
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Center badge toggles menu open/closed
    centerBadge.addEventListener("click", () => {
      playPopSound(0.12);
      setMenuOpen(!isMenuOpen);
    });

    // Main six glass bubbles
    bubbleBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const sectionKey = btn.dataset.section;
        const orb = btn.querySelector(".bubble-orb") || btn;
        const rect = orb.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;

        playPopSound(0.18);
        spawnBurstParticles(cx, cy, 12, 60);

        btn.classList.remove("is-popping");
        void btn.offsetWidth;
        btn.classList.add("is-popping");

        openPanel(sectionKey, cx, cy, btn);
      });
    });

    // View as list button
    listViewBtn.addEventListener("click", () => {
      const rect = listViewBtn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      playPopSound(0.14);
      openPanel("list", cx, cy, listViewBtn);
    });

    // Sound toggle button
    soundToggleBtn.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      updateSoundToggleUI();
      if (soundEnabled) {
        playPopSound(0.14);
      }
    });

    // Dark / Light theme toggle button
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
        const next = current === "light" ? "dark" : "light";
        playPopSound(0.12);
        applyTheme(next, true);
      });
    }

    // Follow OS theme changes if user hasn't set an explicit preference
    if (typeof colorSchemeQuery.addEventListener === "function") {
      colorSchemeQuery.addEventListener("change", (event) => {
        if (!getSavedTheme()) {
          applyTheme(event.matches ? "light" : "dark", false);
        }
      });
    }

    // Modal close via X button, backdrop click, or Escape
    panelCloseBtn.addEventListener("click", closePanel);

    panelOverlay.addEventListener("click", (event) => {
      if (event.target === panelOverlay) {
        closePanel();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !panelOverlay.hidden) {
        event.preventDefault();
        closePanel();
        return;
      }
      trapDialogFocus(event);
    });

    // Pointer proximity lean
    document.addEventListener("pointermove", (event) => {
      latestPointer = { x: event.clientX, y: event.clientY, active: true };
      schedulePointerLean();
    });

    document.addEventListener("pointerleave", () => {
      latestPointer.active = false;
      schedulePointerLean();
    });

    document.addEventListener("pointercancel", () => {
      latestPointer.active = false;
      schedulePointerLean();
    });

    document.addEventListener("pointerup", (event) => {
      if (event.pointerType === "touch") {
        latestPointer.active = false;
        schedulePointerLean();
      }
    });

    // Tapping empty background spawns small burst bubbles
    document.addEventListener("pointerdown", (event) => {
      if (event.button !== undefined && event.button !== 0) return;
      if (!panelOverlay.hidden) return;
      if (event.target.closest("button, a, .panel-card, .bottom-bar")) return;

      spawnBurstParticles(event.clientX, event.clientY, 7, 42);
      playPopSound(0.08);
    });
  }

  /* ------------------------------------------------------------------------
     Initialization
     ------------------------------------------------------------------------ */
  function init() {
    applyTheme(getPreferredTheme(), false);
    initCenterBadgePhoto();
    updateSoundToggleUI();
    bindEvents();

    // Start menu OPEN with staggered springy fly-out on page load
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setMenuOpen(true);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
