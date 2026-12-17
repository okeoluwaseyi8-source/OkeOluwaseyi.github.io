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
      kpis: [["+34%", "Profit year on year"], ["+20%", "Units sold year on year"], ["90%", "Revenue sold at a discount"]],
      question: "Which products, customers and markets drive revenue for a sound-equipment company, and are discounts helping or hurting?",
      approach: "Joined product, sales and discount tables in SQL, then built a Power BI model with DAX measures for revenue, profit and year-on-year growth.",
      findings: [
        "Profit grew 34% and units sold 20% year on year in 2023.",
        "Over 90% of revenue came from discounted sales, and 62.5% from high or medium discounts.",
        "Government and enterprise customers generate the most revenue.",
        "France, Canada and the USA are the strongest markets for the featured product."
      ],
      recommend: [
        "Review whether high discounts are eroding margin, and test smaller discounts on the best-selling products.",
        "Focus account management on government and enterprise buyers."
      ],
      cover: "assets/img/prodcut2.png", images: ["assets/img/prodcut2.png"],
      link: REPO + "Power%20BI%20Projects/product_analysis_dashboard",
      live: "https://app.powerbi.com/view?r=eyJrIjoiZWQzYjlhNTAtODg5NS00NTcwLTk3YzAtNjM4YzRlYzZhNDg3IiwidCI6ImNlMGE3ZTAxLWYwZDMtNDQwOS04YThlLWM0Yjc0Nzc5OTMwNCJ9"
    },
    {
      id: "loan-excel", tool: "excel", toolLabel: "Excel",
      title: "Financial Loan Performance Dashboard",
      desc: "Interactive Excel dashboard giving insight into loan portfolio performance, risk exposure and repayment trends.",
      points: ["Loan applications and funded amounts", "Repayments and interest rates", "Credit risk across the portfolio"],
      kpis: [["38.6K", "Loan applications"], ["$435.8M", "Funded"], ["86.2%", "Good loans"]],
      question: "How healthy is the bank's loan portfolio, and where is credit risk concentrated?",
      approach: "Cleaned the loan data in Excel and built pivot-based dashboards with KPI cards, month-on-month measures and slicers for grade and loan purpose.",
      findings: [
        "$435.8M was funded across 38.6K loans, and $473.1M has been received back.",
        "86.2% of loans are good loans. The 13.8% bad loans had $65.5M funded but returned only $37.3M, a shortfall of about $28M.",
        "Charged-off loans carry higher interest rates (13.9% vs 11.6% for fully paid) and a higher debt-to-income ratio (14.0% vs 13.2%).",
        "Debt consolidation and credit cards are the largest loan purposes."
      ],
      recommend: [
        "Add stricter checks for applicants with a high debt-to-income ratio, where charge-offs concentrate.",
        "Track the bad-loan share monthly as an early-warning KPI."
      ],
      cover: "assets/img/loan.png", images: ["assets/img/loan_summary_dashboard.png", "assets/img/loan_overview_dashboard.png"],
      link: REPO + "Excel-Project/Financial-Loan-Analysis"
    },
    {
      id: "pizza-pbi", tool: "powerbi", toolLabel: "Power BI",
      title: "Pizza Sales Performance Dashboard",
      desc: "Power BI dashboard analysing pizza sales trends, order patterns and product performance.",
      points: ["Sales trends over time", "Order patterns by day and hour", "Best and worst performing products"],
      kpis: [["$817.9K", "Revenue"], ["21,350", "Orders"], ["$38.31", "Average order"]],
      question: "When do customers order, and which pizzas drive revenue for a pizza restaurant?",
      approach: "Calculated the KPIs in SQL Server, then modelled the data in Power BI with DAX and built pages for trends and best and worst sellers.",
      findings: [
        "A year of sales brought in $817.9K from 21,350 orders and 49,574 pizzas.",
        "Friday is the busiest day (3.5K orders). July and January are peak months, while September and October are the quietest.",
        "The Classic range leads with 26.9% of sales and 14,888 pizzas sold.",
        "Large pizzas make up 45.9% of sales, while XL and XXL together are under 2%."
      ],
      recommend: [
        "Plan staff and stock around Friday evenings and the July peak.",
        "Review XL and XXL sizes for removal, and use promotions to lift the September to October dip."
      ],
      cover: "assets/img/pizza.png", images: ["assets/img/pizza.png"],
      link: REPO + "Power%20BI%20Projects/pizza_sales_analysis_dashboard",
      live: "https://app.powerbi.com/view?r=eyJrIjoiYmM3OTczY2EtYmJiZi00NTZkLWI2NTctMTdhN2UwZWRkMzZmIiwidCI6ImNlMGE3ZTAxLWYwZDMtNDQwOS04YThlLWM0Yjc0Nzc5OTMwNCJ9"
    },
    {
      id: "sales-excel", tool: "excel", toolLabel: "Excel",
      title: "Sales, Product & Customer Analysis Dashboard",
      desc: "Excel dashboard analysing sales performance, profitability, customer segments and time-based trends with interactive filters and KPIs.",
      points: ["Time-based sales and profit analysis", "Product and customer performance", "Interactive filters and KPI cards"],
      kpis: [["$307.1M", "Revenue"], ["$126.3M", "Profit"], ["41.1%", "Profit margin"]],
      question: "What drives profit for a bike and accessories retailer: which products, customers, markets and time periods?",
      approach: "Loaded and shaped the data with Power Query, modelled it in Power Pivot, and built two linked dashboards with pivot charts, slicers and macro-driven navigation.",
      findings: [
        "Products priced above $150 generate 95.4% of profit, and the top 5 (all Mountain-200 bikes) generate 24.8%.",
        "Customers aged 50+ contribute 40.2% of profit, while the top 5 customers contribute only 0.3%, so risk is well spread.",
        "America and Australia together contribute 62.7% of profit.",
        "Weekdays bring 72% of profit. Q2 is the strongest quarter (31%) and Q3 the weakest (19%).",
        "Only 158 of 606 products ever sold."
      ],
      recommend: [
        "Focus marketing on premium bikes and the 50+ age group in America and Australia.",
        "Review the 448 unsold products and plan promotions for the Q3 slowdown."
      ],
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
      question: "Which products, retailers and regions drove Adidas sales and profit in 2021?",
      approach: "Wrote around 50 SQL Server queries using aggregations, date filters, operating-margin calculations and share-of-total measures.",
      answers: [
        "Top products and retailers by revenue, profit and margin",
        "Best and worst months for sales and units sold",
        "Which categories, such as men's and women's footwear and apparel, drive operating profit",
        "How price and operating margin relate to performance by region and city"
      ],
      cover: "assets/img/logo-1600.jpg", images: ["assets/img/logo-1600.jpg"],
      link: GH + "addidas_sales_analysis/addidas_sales_analysis.sql"
    },
    {
      id: "pizza-sql", tool: "sql", toolLabel: "SQL",
      title: "Pizza Sales Data Exploration",
      desc: "Exploratory SQL analysis of pizza sales, focusing on revenue, order trends and product performance.",
      points: ["Revenue and order KPIs", "Order trends", "Product performance"],
      kpis: [["$817.9K", "Revenue"], ["21,350", "Orders"], ["2.32", "Pizzas per order"]],
      question: "What are the core sales KPIs for a pizza restaurant, and which pizzas sell best and worst?",
      approach: "Queried the sales table in SQL Server to calculate KPIs, order trends by day and month, sales shares by category and size, and top and bottom 5 rankings.",
      answers: [
        "Revenue, orders, average order value and pizzas per order",
        "Orders by day of the week and by month",
        "Share of sales by pizza category and size",
        "Top and bottom 5 pizzas by revenue, quantity and orders"
      ],
      note: "These results feed the Pizza Sales Power BI dashboard.",
      cover: "assets/img/sales.jpg", images: ["assets/img/sales.jpg"],
      link: GH + "pizza_sales_analysis/pizza_sales_analysis.sql"
    },
    {
      id: "product-sql", tool: "sql", toolLabel: "SQL",
      title: "Product Sales Performance Analysis",
      desc: "SQL analysis combining product, sales and discount data to evaluate pricing, profitability and key revenue drivers.",
      points: ["Joins across product, sales and discount tables", "Pricing and profitability", "Key revenue drivers"],
      question: "How can raw product, sales and discount data be combined into one reliable table for reporting?",
      approach: "Joined three tables in SQL Server and calculated revenue, cost, profit and discounted revenue for each sale.",
      answers: [
        "Revenue, cost and profit for every product sale",
        "Revenue after discounts",
        "Brand and product performance",
        "One analysis-ready table for Power BI"
      ],
      note: "This table powers the Product Sales Power BI dashboard.",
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
    buildAllCharts(); // the Work section changed height, so redraw its chart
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
    const list = (items) => `<ul class="modal__points">${items.map((t) => `<li>${t}</li>`).join("")}</ul>`;
    document.getElementById("modal-points").innerHTML = p.question ? `
      ${p.kpis ? `<div class="case__kpis">${p.kpis.map(([v, l]) => `<div class="case__kpi"><strong>${v}</strong><span>${l}</span></div>`).join("")}</div>` : ""}
      <div class="case">
        <div class="case__step"><h4>The question</h4><p>${p.question}</p></div>
        <div class="case__step"><h4>Approach</h4><p>${p.approach}</p></div>
        ${p.findings ? `<div class="case__step"><h4>Key findings</h4>${list(p.findings)}</div>` : ""}
        ${p.answers ? `<div class="case__step"><h4>What the analysis answers</h4>${list(p.answers)}</div>` : ""}
        ${p.recommend ? `<div class="case__step case__step--rec"><h4>Recommendation</h4>${list(p.recommend)}</div>` : ""}
        ${p.note ? `<p class="case__note">${p.note}</p>` : ""}
      </div>` : list(p.points);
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
  /* ------------------------------------------------------------
     Chart backgrounds: each section gets its own faint chart
     (line, bars, trend, dashboard, area, rising line) that draws
     itself as you scroll, with a glowing point riding the line.
  ------------------------------------------------------------ */
  const NS = "http://www.w3.org/2000/svg";
  const chartType = { about: "line", education: "bars", process: "trend", work: "dashboard", skills: "area", contact: "rise" };
  const chartBgs = [];
  function cbgSeeded(seed) { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }
  function cbgSmooth(pts) {
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += ` C${p1[0] + (p2[0] - p0[0]) / 6},${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6},${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]},${p2[1]}`;
    }
    return d;
  }
  // An upward-trending series with some noise, between y0 (start) and y1 (end)
  function cbgSeries(n, W, y0, y1, noise, rnd, x0 = 0, x1 = W) {
    return Array.from({ length: n }, (_, i) => {
      const t = i / (n - 1);
      return [x0 + t * (x1 - x0), y0 + (y1 - y0) * t + (rnd() - 0.5) * noise * (i && i < n - 1 ? 1 : 0)];
    });
  }
  function buildChart(section, idx) {
    const type = chartType[section.id];
    if (!type) return;
    section.querySelector(".chart-bg")?.remove();
    const W = section.offsetWidth, H = section.offsetHeight, rnd = cbgSeeded(idx * 97 + 13);
    const uid = `cbg${idx}`;
    let html = `<defs>
      <linearGradient id="${uid}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4a017" stop-opacity=".14"/><stop offset="1" stop-color="#d4a017" stop-opacity="0"/></linearGradient>
      <clipPath id="${uid}c"><rect class="cbg-reveal" x="0" y="0" width="${W}" height="${H}"/></clipPath>
    </defs>`;
    // faint gridlines
    let grid = "";
    for (let y = 120; y < H; y += 120) grid += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`;
    if (type === "dashboard" || type === "area") for (let x = 0; x < W; x += Math.max(140, W / 10)) grid += `<line x1="${x}" y1="0" x2="${x}" y2="${H}"/>`;
    html += `<g class="cbg-grid">${grid}</g><g clip-path="url(#${uid}c)">`;
    let main = null, end = null;
    if (type === "line") {
      main = cbgSeries(9, W, H * 0.85, H * 0.35, H * 0.25, rnd);
      html += `<path class="cbg-area" d="${cbgSmooth(main)} L${W},${H} L0,${H} Z" fill="url(#${uid}a)"/>`;
      html += `<path class="cbg-line" d="${cbgSmooth(main)}"/>`;
      html += main.slice(1, -1).map(([x, y]) => `<circle class="cbg-node" cx="${x}" cy="${y}" r="3.5"/>`).join("");
    } else if (type === "bars") {
      const n = W < 700 ? 8 : 16, gap = W / n, bw = gap * 0.42;
      const tops = Array.from({ length: n }, (_, i) => H - (H * 0.18 + H * 0.5 * (i / (n - 1)) + (rnd() - 0.5) * H * 0.12));
      html += tops.map((y, i) => `<rect class="cbg-bar" x="${i * gap + (gap - bw) / 2}" y="${y}" width="${bw}" height="${H - y}" rx="3"/>`).join("");
      main = tops.map((y, i) => [i * gap + gap / 2, y - 24]);
      html += `<path class="cbg-line cbg-line--soft" d="${cbgSmooth(main)}"/>`;
    } else if (type === "trend") {
      main = cbgSeries(7, W, H * 0.8, H * 0.25, H * 0.2, rnd);
      html += `<path class="cbg-line cbg-line--dotted" d="${cbgSmooth(main)}"/>`;
      end = main[main.length - 1];
    } else if (type === "dashboard") {
      main = cbgSeries(12, W, H * 0.7, H * 0.3, H * 0.22, rnd, 0, W * 0.78);
      const fc = cbgSeries(4, W, main[main.length - 1][1], H * 0.18, H * 0.08, rnd, W * 0.78, W);
      html += `<path class="cbg-area" d="${cbgSmooth(main)} L${W * 0.78},${H} L0,${H} Z" fill="url(#${uid}a)"/>`;
      html += `<path class="cbg-line" d="${cbgSmooth(main)}"/><path class="cbg-line cbg-line--dashed" d="${cbgSmooth(fc)}"/>`;
      html += main.filter((_, i) => i % 3 === 2).map(([x, y]) => `<circle class="cbg-node" cx="${x}" cy="${y}" r="3.5"/>`).join("");
    } else if (type === "area") {
      const a = cbgSeries(8, W, H * 0.75, H * 0.4, H * 0.2, rnd), b = cbgSeries(8, W, H * 0.88, H * 0.6, H * 0.15, rnd);
      html += `<path class="cbg-area" d="${cbgSmooth(a)} L${W},${H} L0,${H} Z" fill="url(#${uid}a)"/>`;
      html += `<path class="cbg-area" d="${cbgSmooth(b)} L${W},${H} L0,${H} Z" fill="url(#${uid}a)"/>`;
      html += `<path class="cbg-line" d="${cbgSmooth(a)}"/><path class="cbg-line cbg-line--soft" d="${cbgSmooth(b)}"/>`;
      main = a;
    } else if (type === "rise") {
      main = cbgSeries(8, W, H * 0.95, H * 0.22, H * 0.12, rnd, 0, W * 0.86);
      html += `<path class="cbg-area" d="${cbgSmooth(main)} L${W * 0.86},${H} L0,${H} Z" fill="url(#${uid}a)"/>`;
      html += `<path class="cbg-line" d="${cbgSmooth(main)}"/>`;
      end = main[main.length - 1];
    }
    html += `</g>`;
    if (end) html += `<g class="cbg-end" transform="translate(${end[0]},${end[1]})"><circle class="cbg-pulse" r="10"/><circle class="cbg-endpt" r="6"/></g>`;
    html += `<g class="cbg-cursor" style="opacity:0"><circle class="cbg-pulse" r="9"/><circle class="cbg-endpt" r="4.5"/></g>`;
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", `chart-bg chart-bg--${type}`);
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("preserveAspectRatio", "none");
    svg.innerHTML = html;
    section.prepend(svg);
    // sample the main line so the glowing cursor can ride its front edge
    const tmp = document.createElementNS(NS, "path");
    tmp.setAttribute("d", cbgSmooth(main));
    svg.appendChild(tmp);
    const len = tmp.getTotalLength(), samples = [];
    for (let i = 0; i <= 200; i++) { const p = tmp.getPointAtLength((len * i) / 200); samples.push([p.x, p.y]); }
    tmp.remove();
    return { section, svg, W, H, samples, type };
  }
  function cbgYAt(samples, x) {
    for (let i = 1; i < samples.length; i++) {
      if (samples[i][0] >= x) { const [ax, ay] = samples[i - 1], [bx, by] = samples[i]; return ay + (by - ay) * ((x - ax) / (bx - ax || 1)); }
    }
    return null;
  }
  function setReveal(c, f) {
    const x = c.W * f;
    c.svg.querySelector(".cbg-reveal").setAttribute("width", x);
    const cur = c.svg.querySelector(".cbg-cursor"), y = cbgYAt(c.samples, x);
    if (y === null || f <= 0.01 || f >= 0.995) { cur.style.opacity = 0; }
    else { cur.style.opacity = 1; cur.setAttribute("transform", `translate(${x},${y})`); }
    c.svg.querySelectorAll(".cbg-bar").forEach((b) => {
      const bx = +b.getAttribute("x");
      b.style.transform = `scaleY(${Math.max(0, Math.min(1, (x - bx) / 120))})`;
    });
    const endG = c.svg.querySelector(".cbg-end");
    if (endG) endG.style.opacity = f > 0.97 ? 1 : 0;
  }
  function buildAllCharts() {
    chartBgs.forEach((c) => c.trigger && c.trigger.kill());
    chartBgs.length = 0;
    document.querySelectorAll(".section").forEach((s, i) => {
      const c = buildChart(s, i);
      if (!c) return;
      chartBgs.push(c);
      if (hasGSAP && !reduceMotion) {
        setReveal(c, 0);
        c.trigger = ScrollTrigger.create({
          trigger: s, start: "top 80%", end: s.id === "contact" ? "bottom bottom" : "bottom 60%", scrub: 0.6,
          onUpdate: (self) => setReveal(c, self.progress)
        });
      } else setReveal(c, 1);
    });
  }
  buildAllCharts();
  let chartResize;
  let lastChartW = window.innerWidth;
  window.addEventListener("resize", () => {
    clearTimeout(chartResize);
    chartResize = setTimeout(() => {
      if (Math.abs(window.innerWidth - lastChartW) < 2) return; // ignore mobile URL-bar height changes
      lastChartW = window.innerWidth;
      buildAllCharts();
      hasGSAP && ScrollTrigger.refresh();
    }, 250);
  });
  window.addEventListener("load", () => { buildAllCharts(); hasGSAP && ScrollTrigger.refresh(); });
  // Giant outlined section numbers (01, 02 ...) behind each section
  document.querySelectorAll(".section").forEach((s) => {
    const m = (s.querySelector(".eyebrow")?.textContent || "").match(/^\s*(\d{2})/);
    if (!m) return;
    const n = document.createElement("span");
    n.className = "section__num";
    n.setAttribute("aria-hidden", "true");
    n.textContent = m[1];
    s.prepend(n);
  });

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

  // Section numbers drift against the scroll (parallax)
  gsap.utils.toArray(".section__num").forEach((n) => {
    gsap.fromTo(n, { yPercent: 35, opacity: 0 }, { yPercent: -35, opacity: 1, ease: "none",
      scrollTrigger: { trigger: n.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
  });

  // Section titles: gold underline sweeps in
  gsap.utils.toArray(".section__title").forEach((t) => {
    gsap.fromTo(t, { "--sweep": 0 }, { "--sweep": 1, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: t, start: "top 85%" } });
  });

  // Contact title scale-in
  gsap.from(".contact__title", { scale: 0.9, ease: "none", scrollTrigger: { trigger: ".contact", start: "top bottom", end: "center center", scrub: true } });

  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
