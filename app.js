(() => {
  "use strict";

  const CASE_STUDIES = [
    {
      id: "transsnet",
      tab: "Transsnet More",
      role: "Key Partner Manager & User Operations Specialist (Contract)",
      company: "Transsnet More (Transsnet Music Limited, Beijing - Remote)",
      period: "Mar 2023 to Aug 2023",
      problem:
        "Regional expansion across Nigeria, Ghana, and South Africa needed coordinated partner onboarding, live user support across 1,000+ accounts, and tighter defect routing between community ops and engineering.",
      solution:
        "Owned cross-market partner operations with payment providers and digital agencies, authored standardized troubleshooting runbooks, audited content policy compliance, and built an escalation feedback loop with Product, Engineering, and QA.",
      outcome:
        "Contributed to 120% regional user growth within 3 months, cut open support ticket backlog by 25%, reduced platform downtime by 35%, and lifted user satisfaction ratings by 25% over 5 months.",
      tools: ["Partner Onboarding", "Multi-Tier Support Ops", "Product/QA Triage", "SOP Runbooks", "Policy Compliance"],
    },
    {
      id: "ascension",
      tab: "Ascension Consulting",
      role: "IT Operations & Business Process Specialist",
      company: "Ascension Consulting Services (Lagos)",
      period: "Feb 2025 to Present",
      problem:
        "Leadership spent 4+ hours/week compiling manual updates across departments, recurring workflows took unnecessary team hours, SaaS subscriptions lacked central ownership, and new hires needed 3 weeks to ramp up.",
      solution:
        "Built a SharePoint-linked Weekly Operating Pack adopted by all Heads of Department, mapped and redesigned 3 manual workflows, stood up an IT asset register and license audit, and launched Freshdesk ticketing with a searchable knowledge base and onboarding guide.",
      outcome:
        "Eliminated 4 hours/week of manual leadership reporting, reclaimed 24 hours/month across teams, cut deliverable turnaround by 20%, uncovered NGN 180,000 in unused software licenses for Finance, cut ramp-up by 66% (3 weeks to 1 week), and held a 98% FCR SLA.",
      tools: ["SharePoint Excel Models", "Freshdesk ITSM", "Microsoft 365 Admin", "IT Asset Register", "Process Redesign"],
    },
    {
      id: "code14",
      tab: "Code14 LABS",
      role: "Partner Manager (Operations) & IT Systems Specialist",
      company: "Code14 LABS (EdTech, Lagos & Abuja)",
      period: "Oct 2019 to Apr 2023",
      problem:
        "Partner primary schools struggled with technical LMS readiness, teacher enablement, and consistent student engagement when introducing structured coding curricula.",
      solution:
        "Delivered on-site and remote IT/LMS integration, facilitated hands-on teacher training workshops, built student performance-tracking workflows, and coordinated UAT releases with development and QA teams.",
      outcome:
        "Onboarded 25+ primary schools across Lagos and Abuja with 95% partner retention, drove an 18% program revenue increase, lifted student participation by 70%, improved platform uptime by 15%, and secured Lagos State Ministry of Education approval.",
      tools: ["B2B Partner Onboarding", "LMS Operations", "UAT Coordination", "Teacher Enablement", "Regulatory Alignment"],
    },
    {
      id: "adagba",
      tab: "Adagba & iL&P Digital",
      role: "Client Service & Strategic Account Management",
      company: "Adagba Digital & iL&P Digital Agency (Lagos)",
      period: "Oct 2019 to Feb 2025",
      problem:
        "Enterprise and retainer clients needed predictable multi-channel campaign execution, budget governance, QA validation checklists, and executive KPI business reviews.",
      solution:
        "Established structured lead pipelines, budget controls, content QA gates, and weekly/monthly KPI business reviews across enterprise portfolios (including Coscharis Group, Coscharis Motors, Industrial Platform Remo, and Niger Biscuit Co.).",
      outcome:
        "Delivered 100% key client retention and +25% portfolio revenue at Adagba (8+ integrated campaigns, up to 80% engagement growth), following 85% satisfaction and 75% retention across 10+ enterprise accounts at iL&P Digital.",
      tools: ["HubSpot CRM", "Executive QBRs", "Budget & KPI Governance", "Campaign QA", "Pipeline Analytics"],
    },
  ];

  const TOOLS = [
    {
      title: "Scale-Up BizOps & Compliance Operating System",
      category: "bizops",
      categoryLabel: "BizOps & Governance",
      preview: "https://raw.githubusercontent.com/Ifecode/profile-assets/main/assets/preview-bizops-os.svg",
      alt: "Scale-Up BizOps and Compliance Operating System preview",
      description:
        "Cross-functional OKR and handover SLA tracker across 6 teams, ISO 27001 and Africa DPA compliance radar, and executive Monthly Business Review builder.",
      liveUrl: "https://ifecode.github.io/bizops-operating-system/",
      guideUrl: "https://ifecode.github.io/bizops-operating-system/#guide",
      repoUrl: "https://github.com/Ifecode/bizops-operating-system",
    },
    {
      title: "Vendor Operations & AI Governance Control Tower",
      category: "bizops",
      categoryLabel: "BizOps & Governance",
      preview: "https://raw.githubusercontent.com/Ifecode/profile-assets/main/assets/preview-vendor-ops.svg",
      alt: "Vendor Operations and AI Governance Control Tower preview",
      description:
        "EMEA EOR partner health auditor, 3-tier human-in-the-loop AI governance matrix, workflow ROI ledger, and executive ops brief generator.",
      liveUrl: "https://ifecode.github.io/vendor-ops-ai-control-tower/",
      guideUrl: "https://ifecode.github.io/vendor-ops-ai-control-tower/#guide",
      repoUrl: "https://github.com/Ifecode/vendor-ops-ai-control-tower",
    },
    {
      title: "ITSM SLA & Workflow Automation Planner",
      category: "itsm",
      categoryLabel: "IT & SaaS Ops",
      preview: "https://raw.githubusercontent.com/Ifecode/profile-assets/main/assets/preview-itsm-board.svg",
      alt: "ITSM SLA and Workflow Automation Planner preview",
      description:
        "ITIL priority estimator, interactive SLA status board, 2x2 automation ROI matrix, and executive Weekly Operating Pack generator.",
      liveUrl: "https://ifecode.github.io/itsm-sla-workflow-planner/",
      guideUrl: "https://ifecode.github.io/itsm-sla-workflow-planner/#guide",
      repoUrl: "https://github.com/Ifecode/itsm-sla-workflow-planner",
    },
    {
      title: "SaaS License & IT Asset Audit Studio",
      category: "itsm",
      categoryLabel: "IT & SaaS Ops",
      preview: "https://raw.githubusercontent.com/Ifecode/profile-assets/main/assets/preview-saas-audit.svg",
      alt: "SaaS License and IT Asset Audit Studio preview",
      description:
        "Multi-currency seat waste auditor, hardware offboarding register, 90-day renewal radar, and Finance cost-recovery brief builder.",
      liveUrl: "https://ifecode.github.io/saas-spend-it-asset-auditor/",
      guideUrl: "https://ifecode.github.io/saas-spend-it-asset-auditor/#guide",
      repoUrl: "https://github.com/Ifecode/saas-spend-it-asset-auditor",
    },
    {
      title: "AI Ops & Prompt Evaluation Workbench",
      category: "ai",
      categoryLabel: "AI Operations",
      preview: "https://raw.githubusercontent.com/Ifecode/profile-assets/main/assets/preview-ai-ops.svg",
      alt: "AI Ops and Prompt Evaluation Workbench preview",
      description:
        "Structured LLM rubric grader, failure taxonomy tracker, and SME AI readiness scorecard running natively in the browser.",
      liveUrl: "https://ifecode.github.io/ai-ops-eval-workbench/",
      guideUrl: "https://ifecode.github.io/ai-ops-eval-workbench/#guide",
      repoUrl: "https://github.com/Ifecode/ai-ops-eval-workbench",
    },
  ];

  // Add verified colleague recommendations here when received on LinkedIn.
  // Keeping empty hides #recommendations cleanly without fabricated quotes.
  const RECOMMENDATIONS = [];

  const TIME_ZONES = [
    { city: "Lagos (WAT)", sub: "9am to 5pm WAT all year", startPct: 37.5, widthPct: 33.33 },
    { city: "London (UK)", sub: "10am to 6pm WAT (9am summer)", startPct: 41.67, widthPct: 33.33 },
    { city: "Berlin / Paris", sub: "9am to 5pm WAT (8am summer)", startPct: 37.5, widthPct: 33.33 },
    { city: "Dubai (UAE)", sub: "6am to 2pm WAT all year", startPct: 25.0, widthPct: 33.33 },
    { city: "New York (US East)", sub: "3pm to 11pm WAT (2pm summer)", startPct: 62.5, widthPct: 33.33 },
  ];

  let activeCaseId = CASE_STUDIES[0].id;
  let activeFilter = "all";

  function renderCases() {
    const tabsEl = document.getElementById("case-tabs");
    const detailEl = document.getElementById("case-detail");
    if (!tabsEl || !detailEl) return;

    tabsEl.innerHTML = "";
    CASE_STUDIES.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "case-tab" + (item.id === activeCaseId ? " active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", item.id === activeCaseId ? "true" : "false");
      btn.textContent = item.tab;
      btn.addEventListener("click", () => {
        activeCaseId = item.id;
        renderCases();
      });
      tabsEl.appendChild(btn);
    });

    const current = CASE_STUDIES.find((c) => c.id === activeCaseId) || CASE_STUDIES[0];
    detailEl.innerHTML = `
      <div class="case-top">
        <div>
          <div class="case-role">${current.role}</div>
          <h3 class="case-title">${current.company}</h3>
        </div>
        <span class="case-period">${current.period}</span>
      </div>
      <div class="case-columns">
        <div class="case-block">
          <h4>Operational challenge</h4>
          <p>${current.problem}</p>
        </div>
        <div class="case-block">
          <h4>System built</h4>
          <p>${current.solution}</p>
        </div>
        <div class="case-block case-outcome-box">
          <h4>Verified outcome</h4>
          <p>${current.outcome}</p>
        </div>
      </div>
      <div class="case-tools">
        ${current.tools.map((t) => `<span>${t}</span>`).join("")}
      </div>
    `;
  }

  function renderTools() {
    const gridEl = document.getElementById("tools-grid");
    if (!gridEl) return;
    const filtered = activeFilter === "all" ? TOOLS : TOOLS.filter((t) => t.category === activeFilter);
    gridEl.innerHTML = filtered
      .map(
        (tool) => `
      <article class="tool-card">
        <a href="${tool.liveUrl}" target="_blank" rel="noopener" class="tool-preview-link">
          <img src="${tool.preview}" alt="${tool.alt}" class="tool-preview" width="400" height="205" loading="lazy" />
        </a>
        <span class="tool-tag">${tool.categoryLabel}</span>
        <h3>${tool.title}</h3>
        <p>${tool.description}</p>
        <div class="tool-links">
          <a href="${tool.liveUrl}" target="_blank" rel="noopener" class="link-primary">Open live app</a>
          <a href="${tool.guideUrl}" target="_blank" rel="noopener">2-min guide</a>
          <a href="${tool.repoUrl}" target="_blank" rel="noopener">Source</a>
        </div>
      </article>
    `
      )
      .join("");
  }

  function setupFilters() {
    const bar = document.getElementById("tool-filters");
    if (!bar) return;
    bar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-chip");
      if (!btn) return;
      activeFilter = btn.dataset.filter || "all";
      bar.querySelectorAll(".filter-chip").forEach((c) => {
        c.classList.toggle("active", c === btn);
      });
      renderTools();
    });
  }

  function renderRecommendations() {
    const sec = document.getElementById("recommendations");
    const grid = document.getElementById("rec-grid");
    if (!sec || !grid || RECOMMENDATIONS.length === 0) return;
    sec.hidden = false;
    grid.innerHTML = RECOMMENDATIONS.map(
      (rec) => `
      <article class="rec-card">
        <p class="rec-quote">"${rec.quote}"</p>
        <div class="rec-author">${rec.name}</div>
        <div class="rec-role">${rec.role}</div>
      </article>
    `
    ).join("");
  }

  function renderTimeZones() {
    const tzEl = document.getElementById("tz-list");
    if (!tzEl) return;
    tzEl.innerHTML = TIME_ZONES.map(
      (tz) => `
      <div class="tz-row">
        <div class="tz-city">
          ${tz.city}
          <span class="tz-sub">${tz.sub}</span>
        </div>
        <div class="tz-track" aria-label="${tz.city}: ${tz.sub}">
          <div class="tz-lagos-band"></div>
          <div class="tz-bar" style="left: ${tz.startPct}%; width: ${tz.widthPct}%;"></div>
        </div>
      </div>
    `
    ).join("");
  }

  function updateClock() {
    const el = document.getElementById("wat-clock");
    if (!el) return;
    try {
      const fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Africa/Lagos",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      el.textContent = `Lagos: ${fmt.format(new Date())} WAT`;
    } catch {
      el.textContent = "Lagos: WAT (UTC+1)";
    }
  }

  function setupCopyButtons() {
    const buttons = [document.getElementById("copy-email-hero"), document.getElementById("copy-email-footer")];
    buttons.forEach((btn) => {
      if (!btn) return;
      const original = btn.textContent;
      btn.addEventListener("click", async () => {
        const email = btn.dataset.email || "alukoife@gmail.com";
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(email);
          }
          btn.textContent = "Email copied";
          setTimeout(() => {
            btn.textContent = original;
          }, 2000);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      });
    });
  }

  function setupMobileNav() {
    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  renderCases();
  renderTools();
  setupFilters();
  renderRecommendations();
  renderTimeZones();
  updateClock();
  setInterval(updateClock, 30000);
  setupCopyButtons();
  setupMobileNav();
})();
