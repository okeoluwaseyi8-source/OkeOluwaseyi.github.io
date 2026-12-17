/* Oke Oluwaseyi — Portfolio interactions & motion */
(() => {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ------------------------------------------------------------
     Project data (content from the existing portfolio)
  ------------------------------------------------------------ */
  const GH = "https://github.com/okeoluwaseyi8-source/Portfolio/blob/main/SQL-Projects/";
  const REPO = "https://github.com/okeoluwaseyi8-source/Portfolio/tree/main/";
  // A public Power BI link in `live` embeds the interactive report in the pop-up, e.g.
  // live: "https://app.powerbi.com/view?r=..."
  const projects = [
    {
      id: "product-pbi", tool: "powerbi", toolLabel: "Power BI", wide: true,
      title: "Product Sales Performance Dashboard",
      desc: "Interactive Power BI dashboard analysing product revenue, profit trends, customer segments, geographic performance and the impact of discounts on sales.",
      points: ["Product revenue and profit trends over time", "Customer segment and geographic breakdowns", "How discounts affect sales and margin"],
      cover: "assets/img/prodcut2.png", images: ["assets/img/prodcut2.png"],
      link: REPO + "Power%20BI%20Projects/product_analysis_dashboard",
      live: "https://app.powerbi.com/view?r=eyJrIjoiZWQzYjlhNTAtODg5NS00NTcwLTk3YzAtNjM4YzRlYzZhNDg3IiwidCI6ImNlMGE3ZTAxLWYwZDMtNDQwOS04YThlLWM0Yjc0Nzc5OTMwNCJ9"
    },
    {
      id: "loan-excel", tool: "excel", toolLabel: "Excel",
      title: "Financial Loan Performance Dashboard",
      desc: "Interactive Excel dashboard giving insight into loan portfolio performance, risk exposure and repayment trends.",
      points: ["Loan applications and funded amounts", "Repayments and interest rates", "Credit risk across the portfolio"],
      cover: "assets/img/loan.png", images: ["assets/img/loan_summary_dashboard.png", "assets/img/loan_overview_dashboard.png"],
      link: REPO + "Excel-Project/Financial-Loan-Analysis"
    },
    {
      id: "pizza-pbi", tool: "powerbi", toolLabel: "Power BI",
      title: "Pizza Sales Performance Dashboard",
      desc: "Power BI dashboard analysing pizza sales trends, order patterns and product performance.",
      points: ["Sales trends over time", "Order patterns by day and hour", "Best and worst performing products"],
      cover: "assets/img/pizza.png", images: ["assets/img/pizza.png"],
      link: REPO + "Power%20BI%20Projects/pizza_sales_analysis_dashboard",
      live: "https://app.powerbi.com/view?r=eyJrIjoiYmM3OTczY2EtYmJiZi00NTZkLWI2NTctMTdhN2UwZWRkMzZmIiwidCI6ImNlMGE3ZTAxLWYwZDMtNDQwOS04YThlLWM0Yjc0Nzc5OTMwNCJ9"
    },
    {
      id: "sales-excel", tool: "excel", toolLabel: "Excel",
      title: "Sales, Product & Customer Analysis Dashboard",
      desc: "Excel dashboard analysing sales performance, profitability, customer segments and time-based trends with interactive filters and KPIs.",
      points: ["Time-based sales and profit analysis", "Product and customer performance", "Interactive filters and KPI cards"],
      cover: "assets/img/time.png", images: ["assets/img/time_analysis.png", "assets/img/product_customer_dashboards.png"],
      link: REPO + "Excel-Project/Sales-Analysis",
      // >>> PASTE YOUR EXCEL EMBED LINK BETWEEN THE QUOTES BELOW <<<
      // Use only the address inside src="..." from the embed code, e.g. https://onedrive.live.com/embed?...
      live: ""
    },
    {
      id: "adidas-sql", tool: "sql", toolLabel: "SQL",
      title: "Adidas Sales Analysis",
      desc: "Analysis of Adidas sales data for 2021 in SQL to extract business insights, covering sales performance, profitability, product trends and regional distribution across time periods.",
      points: ["Sales performance and profitability", "Product trends", "Regional distribution over time"],
      cover: "assets/img/logo-1600.jpg", images: ["assets/img/logo-1600.jpg"],
      link: GH + "addidas_sales_analysis/addidas_sales_analysis.sql"
    },
    {
      id: "pizza-sql", tool: "sql", toolLabel: "SQL",
      title: "Pizza Sales Data Exploration",
      desc: "Exploratory SQL analysis of pizza sales, focusing on revenue, order trends and product performance.",
      points: ["Revenue and order KPIs", "Order trends", "Product performance"],
      cover: "assets/img/sales.jpg", images: ["assets/img/sales.jpg"],
      link: GH + "pizza_sales_analysis/pizza_sales_analysis.sql"
    },
    {
      id: "product-sql", tool: "sql", toolLabel: "SQL",
      title: "Product Sales Performance Analysis",
      desc: "SQL analysis combining product, sales and discount data to evaluate pricing, profitability and key revenue drivers.",
      points: ["Joins across product, sales and discount tables", "Pricing and profitability", "Key revenue drivers"],
      cover: "assets/img/product-1600.jpg", images: ["assets/img/product-1600.jpg"],
      link: GH + "product-analysis/product-Analysis.sql"
    }
  ];

  /* ------------------------------------------------------------
     Render project cards
  ------------------------------------------------------------ */
  const grid = document.getElementById("project-grid");
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>';
  grid.innerHTML = projects.map((p) => `
    <article class="card${p.wide ? " card--wide" : ""}" data-tool="${p.tool}">
      <button class="card__btn" data-id="${p.id}" aria-haspopup="dialog">
        <div class="card__media">
          <img src="${p.cover}" alt="" loading="lazy" decoding="async" width="1600" height="900" />
          <span class="card__view">${p.live ? "Open live dashboard" : "View project"} ${arrow}</span>
        </div>
        <div class="card__meta">
          <h3 class="card__title">${p.title}</h3>
          <span class="card__tool">${p.toolLabel}</span>
        </div>
        <p class="card__desc">${p.desc}</p>
      </button>
    </article>`).join("");

  /* ------------------------------------------------------------
     Filters
  ------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll(".filter");
  const status = document.getElementById("filter-status");
  filterBtns.forEach((btn) => btn.addEventListener("click", () => {
    const f = btn.dataset.filter;
    filterBtns.forEach((b) => { const on = b === btn; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", on); });
    const cards = [...grid.querySelectorAll(".card")];
    let shown = 0;
    cards.forEach((c) => {
      const match = f === "all" || c.dataset.tool === f;
      c.classList.toggle("is-hidden", !match);
      // The wide layout only makes sense when showing everything
      c.classList.toggle("card--wide", match && f === "all" && projects.find((p) => p.id === c.querySelector(".card__btn").dataset.id).wide);
      if (match) shown++;
    });
    status.textContent = `Showing ${shown} project${shown === 1 ? "" : "s"}`;
    if (hasGSAP && !reduceMotion) {
      gsap.fromTo(grid.querySelectorAll(".card:not(.is-hidden)"), { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.06, clearProps: "transform" });
      ScrollTrigger.refresh();
    }
  }));

  /* ------------------------------------------------------------
     Modal
  ------------------------------------------------------------ */
  const modal = document.getElementById("modal");
  const panel = modal.querySelector(".modal__panel");
  let lastFocus = null;
  function openModal(id) {
    const p = projects.find((x) => x.id === id);
    if (!p) return;
    lastFocus = document.activeElement;
    document.getElementById("modal-tool").textContent = p.toolLabel;
    document.getElementById("modal-title").textContent = p.title;
    document.getElementById("modal-desc").textContent = p.desc;
    document.getElementById("modal-points").innerHTML = p.points.map((t) => `<li>${t}</li>`).join("");
    document.getElementById("modal-media").innerHTML = p.live
      ? `<div class="modal__embed"><iframe title="${p.title} (interactive ${p.toolLabel} dashboard)" src="${p.live}" allowfullscreen loading="lazy"></iframe></div>
         <p class="modal__hint">Interactive report: click the charts and filters to explore.</p>`
      : p.images.map((src, i) => `<img src="${src}" alt="${p.title}, screenshot ${i + 1} of ${p.images.length}" loading="lazy" />`).join("");
    const link = document.getElementById("modal-link");
    if (p.link) { link.href = p.link; link.hidden = false; } else { link.hidden = true; }
    document.getElementById("modal-link-text").textContent = p.tool === "sql" ? "View the SQL on GitHub" : "View files on GitHub";
    const live = document.getElementById("modal-live");
    document.getElementById("modal-live-text").textContent = p.tool === "excel" ? "Open full screen in Excel" : "Open full screen in Power BI";
    if (p.live) { live.href = p.live; live.hidden = false; } else { live.hidden = true; }
    modal.hidden = false;
    panel.scrollTop = 0;
    document.body.style.overflow = "hidden";
    lenis && lenis.stop();
    if (hasGSAP && !reduceMotion) {
      gsap.fromTo(".modal__backdrop", { opacity: 0 }, { opacity: 1, duration: 0.35 });
      gsap.fromTo(panel, { opacity: 0, y: 40, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "expo.out" });
    }
    modal.querySelector(".modal__close").focus();
  }
  function closeModal() {
    const done = () => {
      modal.hidden = true;
      document.getElementById("modal-media").innerHTML = ""; // unload the Power BI report
      document.body.style.overflow = "";
      lenis && lenis.start();
      lastFocus && lastFocus.focus();
    };
    if (hasGSAP && !reduceMotion) {
      gsap.to(panel, { opacity: 0, y: 24, duration: 0.25, ease: "power2.in" });
      gsap.to(".modal__backdrop", { opacity: 0, duration: 0.25, onComplete: done });
    } else done();
  }
  grid.addEventListener("click", (e) => { const b = e.target.closest(".card__btn"); if (b) openModal(b.dataset.id); });
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(); });
  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "Tab") { // focus trap
      const f = [...modal.querySelectorAll("button, a[href]:not([hidden])")].filter((el) => !el.hidden && el.offsetParent !== null);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ------------------------------------------------------------
     Mobile menu
  ------------------------------------------------------------ */
  const toggle = document.querySelector(".nav__toggle");
  const menu = document.getElementById("mobile-menu");
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
    if (open && hasGSAP && !reduceMotion) gsap.from(menu.querySelectorAll("li"), { y: 30, opacity: 0, stagger: 0.05, duration: 0.5, ease: "power3.out" });
  }
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) { setMenu(false); toggle.focus(); } });

  /* ------------------------------------------------------------
     Smooth scroll (Lenis)
  ------------------------------------------------------------ */
  let lenis = null;
  if (!reduceMotion && typeof window.Lenis !== "undefined") {
    lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    if (hasGSAP) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }
  document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    const target = id === "#top" ? document.body : document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(id === "#top" ? 0 : target, { offset: -20 });
    else (id === "#top" ? window.scrollTo({ top: 0 }) : target.scrollIntoView());
    if (id !== "#top" && target.id) { target.setAttribute("tabindex", "-1"); target.focus({ preventScroll: true }); }
  }));

  /* ------------------------------------------------------------
     Hero canvas: animated "living chart"
  ------------------------------------------------------------ */
  const canvas = document.querySelector(".hero__canvas");
  const ctx = canvas.getContext("2d");
  let W = 0, H = 0, DPR = 1, t0 = performance.now(), heroVisible = true;
  const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
  const series = [
    { amp: 0.10, freq: 1.6, speed: 0.12, phase: 0.0, base: 0.62, color: "rgba(212,160,23,0.95)", width: 2, dots: true },
    { amp: 0.07, freq: 2.3, speed: -0.09, phase: 1.7, base: 0.70, color: "rgba(245,242,238,0.35)", width: 1.2 },
    { amp: 0.12, freq: 1.1, speed: 0.07, phase: 3.1, base: 0.54, color: "rgba(212,160,23,0.35)", width: 1.2 }
  ];
  const bars = Array.from({ length: 28 }, (_, i) => ({ h: 0.15 + Math.abs(Math.sin(i * 1.7)) * 0.35, p: i * 0.6 }));

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * DPR; canvas.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  function yAt(s, x, t) {
    const n = x / W;
    return H * (s.base + Math.sin(n * Math.PI * s.freq * 2 + s.phase + t * s.speed * 6) * s.amp
      + Math.sin(n * Math.PI * s.freq * 5 + t * s.speed * 3) * s.amp * 0.25) + (mouse.y - 0.5) * 30;
  }
  function draw(now) {
    const t = (now - t0) / 1000;
    mouse.x += (mouse.tx - mouse.x) * 0.05; mouse.y += (mouse.ty - mouse.y) * 0.05;
    ctx.clearRect(0, 0, W, H);

    // grid
    ctx.strokeStyle = "rgba(214,211,209,0.05)"; ctx.lineWidth = 1;
    const step = Math.max(60, W / 16);
    const off = (mouse.x - 0.5) * 20;
    for (let x = (off % step); x < W; x += step) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += step) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    // bars along the bottom
    const bw = W / bars.length;
    bars.forEach((b, i) => {
      const h = H * (b.h * 0.5 + Math.sin(t * 0.8 + b.p) * 0.04 + 0.04);
      const g = ctx.createLinearGradient(0, H - h, 0, H);
      g.addColorStop(0, "rgba(212,160,23,0.16)"); g.addColorStop(1, "rgba(212,160,23,0)");
      ctx.fillStyle = g;
      ctx.fillRect(i * bw + bw * 0.25, H - h, bw * 0.5, h);
    });

    // lines (drawn in progressively on load)
    const reveal = Math.min(1, t / 2.4);
    const ease = 1 - Math.pow(1 - reveal, 3);
    series.forEach((s) => {
      ctx.beginPath();
      const maxX = W * ease;
      for (let x = 0; x <= maxX; x += 6) { const y = yAt(s, x, t); x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
      ctx.strokeStyle = s.color; ctx.lineWidth = s.width; ctx.stroke();
      if (s.dots) {
        // area fill under main line
        ctx.lineTo(maxX, H); ctx.lineTo(0, H); ctx.closePath();
        const ag = ctx.createLinearGradient(0, H * 0.4, 0, H);
        ag.addColorStop(0, "rgba(212,160,23,0.10)"); ag.addColorStop(1, "rgba(212,160,23,0)");
        ctx.fillStyle = ag; ctx.fill();
        // data points
        const n = 9;
        for (let i = 1; i < n; i++) {
          const x = (W / n) * i; if (x > maxX) break;
          const y = yAt(s, x, t);
          ctx.beginPath(); ctx.arc(x, y, 3.5, 0, Math.PI * 2); ctx.fillStyle = "#0c0a09"; ctx.fill();
          ctx.lineWidth = 1.5; ctx.strokeStyle = "rgba(212,160,23,1)"; ctx.stroke();
        }
        // pointer readout
        if (finePointer && ease === 1) {
          const px = mouse.x * W, py = yAt(s, px, t);
          ctx.strokeStyle = "rgba(212,160,23,0.35)"; ctx.setLineDash([4, 6]);
          ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, H); ctx.stroke(); ctx.setLineDash([]);
          ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fillStyle = "rgba(212,160,23,1)"; ctx.fill();
          ctx.beginPath(); ctx.arc(px, py, 14, 0, Math.PI * 2); ctx.strokeStyle = "rgba(212,160,23,0.3)"; ctx.stroke();
        }
      }
    });
    if (heroVisible && !reduceMotion) requestAnimationFrame(draw);
  }
  resize();
  window.addEventListener("resize", () => { resize(); if (reduceMotion) draw(t0 + 5000); });
  if (finePointer) window.addEventListener("pointermove", (e) => { mouse.tx = e.clientX / innerWidth; mouse.ty = e.clientY / innerHeight; }, { passive: true });
  new IntersectionObserver(([en]) => {
    const was = heroVisible; heroVisible = en.isIntersecting;
    if (heroVisible && !was && !reduceMotion) requestAnimationFrame(draw);
  }).observe(canvas);
  if (reduceMotion) draw(t0 + 5000); else requestAnimationFrame(draw);

  /* ------------------------------------------------------------
     Cursor follower + magnetic buttons + tilt cards
  ------------------------------------------------------------ */
  if (finePointer && !reduceMotion) {
    const cursor = document.querySelector(".cursor");
    let cx = 0, cy = 0, x = 0, y = 0;
    window.addEventListener("pointermove", (e) => { cx = e.clientX; cy = e.clientY; cursor.classList.add("is-active"); }, { passive: true });
    document.addEventListener("mouseleave", () => cursor.classList.remove("is-active"));
    (function loop() { x += (cx - x) * 0.18; y += (cy - y) * 0.18; cursor.style.transform = `translate(${x}px, ${y}px)`; requestAnimationFrame(loop); })();
    document.addEventListener("pointerover", (e) => { if (e.target.closest("a, button")) cursor.classList.add("is-hover"); });
    document.addEventListener("pointerout", (e) => { if (e.target.closest("a, button")) cursor.classList.remove("is-hover"); });

    document.querySelectorAll(".magnetic").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${dx * 0.18}px, ${dy * 0.28}px)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transition = "transform .6s cubic-bezier(.22,1,.36,1)"; el.style.transform = ""; setTimeout(() => (el.style.transition = ""), 600); });
    });

    document.querySelectorAll(".tilt").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.style.setProperty("--mx", `${px * 100}%`); el.style.setProperty("--my", `${py * 100}%`);
        el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 6}deg) rotateY(${(px - 0.5) * 8}deg)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transition = "transform .7s cubic-bezier(.22,1,.36,1), border-color .4s"; el.style.transform = ""; setTimeout(() => (el.style.transition = ""), 700); });
    });
  }

  /* ------------------------------------------------------------
     Nav: hide on scroll down, show on scroll up; current section
  ------------------------------------------------------------ */
  const nav = document.querySelector(".nav");
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle("is-hidden", y > 200 && y > lastY && menu.hidden);
    lastY = y;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  const navLinks = [...document.querySelectorAll(".nav__links a")];
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => {
        const on = a.getAttribute("href") === "#" + en.target.id;
        a.classList.toggle("is-current", on);
        if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["about", "education", "work", "skills"].forEach((id) => navObserver.observe(document.getElementById(id)));

  /* ------------------------------------------------------------
     Intro + scroll motion (GSAP)
  ------------------------------------------------------------ */
  const loader = document.querySelector(".loader");
  function finishLoad() { document.body.classList.remove("is-loading"); loader && loader.remove(); }

  if (!hasGSAP || reduceMotion) {
    // Without GSAP (offline) or with reduced motion, show everything in its final state
    root.classList.remove("js");
    document.querySelectorAll(".count").forEach((c) => (c.textContent = c.dataset.to));
    document.querySelector(".process__list").style.setProperty("--line", 1);    finishLoad();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // Intro loader
  const counter = { v: 0 };
  const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
  intro
    .from(".loader__name", { yPercent: 100, opacity: 0, duration: 0.9 })
    .to(".loader__bar span", { scaleX: 1, duration: 1.1, ease: "power2.inOut" }, "<0.1")
    .to(counter, { v: 100, duration: 1.1, ease: "power2.inOut", onUpdate: () => (document.querySelector(".loader__count").textContent = Math.round(counter.v)) }, "<")
    .to(".loader__inner", { opacity: 0, y: -20, duration: 0.4, ease: "power2.in" })
    .to(".loader", { yPercent: -100, duration: 0.9, ease: "expo.inOut", onComplete: finishLoad })
    .from(".nav", { y: -40, opacity: 0, duration: 1 }, "-=0.35")
    .from(".hero__eyebrow", { y: 20, opacity: 0, duration: 0.8 }, "<0.1")
    .from(".hero__title .word", { yPercent: 115, rotate: 4, duration: 1.2, stagger: 0.07 }, "<0.05")
    .from(".hero__tagline", { y: 24, opacity: 0, duration: 1 }, "<0.4")
    .from(".hero__intro", { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "expo.inOut" }, "<0.1")
    .from(".hero__intro p", { y: 20, opacity: 0, duration: 0.9, stagger: 0.12 }, "<0.3")
    .from(".hero__cta > *", { y: 24, opacity: 0, duration: 0.9, stagger: 0.1 }, "<0.15")
    .from(".hero__scroll", { opacity: 0, duration: 1 }, "<0.3");
  intro.eventCallback("onStart", () => { t0 = performance.now() + 1800; }); // start chart draw-in as loader lifts

  // Hero parallax on scroll
  gsap.to(".hero__content", { yPercent: 18, opacity: 0.2, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero__glow", { yPercent: 30, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  // Scroll progress bar
  gsap.to(".progress span", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

  // Generic reveals
  ScrollTrigger.batch(".reveal", {
    start: "top 88%",
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.08, overwrite: true })
  });

  // Counters
  document.querySelectorAll(".count").forEach((el) => {
    const obj = { v: 0 };
    gsap.to(obj, { v: +el.dataset.to, duration: 1.8, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
      onUpdate: () => (el.textContent = Math.round(obj.v)) });
  });

  // Education cards
  gsap.from(".edu", { y: 60, opacity: 0, duration: 1.1, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: ".edu__grid", start: "top 85%" } });

  // Process timeline: line fills, steps rise
  gsap.to(".process__list", { "--line": 1, ease: "none", scrollTrigger: { trigger: ".process__list", start: "top 75%", end: "bottom 55%", scrub: 0.6 } });
  gsap.from(".process__step", { y: 50, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: ".process__list", start: "top 80%" } });

  // Project cards: clip-path wipe + image settle
  gsap.utils.toArray(".card").forEach((card) => {
    const media = card.querySelector(".card__media");
    const img = card.querySelector("img");
    const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: "top 88%" } });
    tl.from(media, { clipPath: "inset(100% 0% 0% 0% round 18px)", duration: 1.3, ease: "expo.inOut" })
      .from(img, { scale: 1.35, duration: 1.6, ease: "expo.out", clearProps: "transform" }, "<0.2")
      .from(card.querySelectorAll(".card__meta, .card__desc"), { y: 20, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 }, "<0.4");
  });

  // Skills cards stagger
  gsap.from(".skill", { y: 60, opacity: 0, duration: 1.1, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: ".skills__grid", start: "top 82%" } });

  // Marquee speeds up with scroll velocity
  const track = document.querySelector(".marquee__track");
  ScrollTrigger.create({
    onUpdate: (self) => {
      const v = Math.min(Math.abs(self.getVelocity()) / 1000, 4);
      track.style.animationDuration = `${40 / (1 + v)}s`;
    }
  });

  // Contact title scale-in
  gsap.from(".contact__title", { scale: 0.9, ease: "none", scrollTrigger: { trigger: ".contact", start: "top bottom", end: "center center", scrub: true } });

  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
