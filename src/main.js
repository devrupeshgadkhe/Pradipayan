/**
 * Pradipayan Software Solutions - Front-end Interactivity
 * Built with pure Vanilla JavaScript and custom styling.
 */

document.addEventListener('DOMContentLoaded', () => {
  initLogoProtection();
  initScrollTopAndSpy();
  initProjectModals();
  initSandboxSuite();
  initInquiryForm();
  initMobileMenu();
});

/* ==========================================
 * 1. Brand Logo Protection
 * ========================================== */
function initLogoProtection() {
  const logos = document.querySelectorAll('.protected-logo');
  logos.forEach(logo => {
    logo.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      return false;
    });
    logo.addEventListener('dragstart', (e) => {
      e.preventDefault();
      return false;
    });
  });

  const overlayEl = document.getElementById('logo-overlay');
  if (overlayEl) {
    overlayEl.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      return false;
    });
  }
}

/* ==========================================
 * 2. Back To Top & Sticky Header Controls
 * ========================================== */
function initScrollTopAndSpy() {
  const header = document.getElementById('main-header');
  const scrollTopBtn = document.getElementById('scroll-top-btn');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    if (header) {
      if (scrollY > 40) {
        header.classList.add('py-2.5', 'border-b', 'border-[#1E4D30]/15', 'shadow-sm');
        header.classList.remove('py-4');
      } else {
        header.classList.remove('py-2.5', 'border-b', 'border-[#1E4D30]/15', 'shadow-sm');
        header.classList.add('py-4');
      }
    }

    if (scrollTopBtn) {
      if (scrollY > 400) {
        scrollTopBtn.classList.add('opacity-100', 'translate-y-0');
        scrollTopBtn.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
      } else {
        scrollTopBtn.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
        scrollTopBtn.classList.remove('opacity-100', 'translate-y-0');
      }
    }
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ==========================================
 * 3. Mobile Menu Toggle - Menus will NOT overlap
 * ========================================== */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const menuIcon = document.getElementById('mobile-menu-icon');
  const mobileNav = document.getElementById('mobile-nav');
  const navLinks = document.querySelectorAll('.mobile-nav-link');

  if (!menuBtn || !mobileNav) return;

  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isHidden = mobileNav.classList.contains('hidden');
    if (isHidden) {
      mobileNav.classList.remove('hidden');
      if (menuIcon) {
        menuIcon.setAttribute('d', 'M6 18L18 6M6 6l12 12'); // Transition to X icon
      }
    } else {
      mobileNav.classList.add('hidden');
      if (menuIcon) {
        menuIcon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16'); // Transition back to burger icon
      }
    }
  });

  // Tap link closes mobile menu
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.add('hidden');
      if (menuIcon) {
        menuIcon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
      }
    });
  });

  // Tap anywhere outside closes menu
  document.addEventListener('click', (e) => {
    const target = e.target;
    if (mobileNav && !mobileNav.classList.contains('hidden') && !menuBtn.contains(target) && !mobileNav.contains(target)) {
      mobileNav.classList.add('hidden');
      if (menuIcon) {
        menuIcon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
      }
    }
  });
}

/* ==========================================
 * 4. Technical Specifications Modal Popups
 * ========================================== */
const specsDatabase = {
  kirana: {
    title: "Kirana PRO",
    tagline: "Retail Ledger & POS Suite",
    details: "Kirana PRO is a lightweight POS system built to tackle internet connectivity dropouts across Indian grocery stores. By storing indices locally on-device inside a secure sandboxed filesystem database, it processes checkouts at sub-100ms speeds with zero downtime.",
    features: [
      "Offline basket compilations with auto synchrony queueing.",
      "Embedded CGST and SGST dynamic calculator arrays.",
      "Customer Khata trust ledgers holding local transactional logs safely.",
      "High-speed index sorting search over inventory items.",
      "Thermal printer driver layouts ready for wireless printing."
    ],
    specs: {
      "Database Layer": "IndexedDB layered with client memory stacks.",
      "GST Engine Code": "Calculates standard GST subcomponents locally.",
      "Memory Footprint": "Maintains 5,000+ item indices on-device under 15MB RAM.",
      "Conflict Resolution": "Last-run optimistic strategy during internet handshakes."
    },
    impact: "Installed across multiple independent outlets, securing daily POS service uptimes during major billing drops."
  },
  poultry: {
    title: "Poultry LMS 360",
    tagline: "Livestock Management Advisory Network",
    details: "Poultry LMS 360 is built for agricultural training. It equips rural flock supervisors with a convenient, visual, and lightweight physiological calculator that resolves broilers and layers daily feed ratios.",
    features: [
      "Dynamic feed multiplier estimators (Broiler Starter, Finisher).",
      "Calculates daily feed consumption indices in kilograms.",
      "Predicts standard weekly commercial supply indicators in 50KG bags.",
      "Advises water ration thresholds based on ambient climate charts.",
      "Step-by-step bio-security checklists of livestock cycles."
    ],
    specs: {
      "FCR Model Engine": "Physiological mathematical equations in pure JS.",
      "Memory Strategy": "Optimized lightweight media storage indexes.",
      "Accessibility": "Optimized to run smoothly on legacy non-desktop workstations."
    },
    impact: "Standardizes educational metrics and increases daily livestock ration planning efficiency around training hubs."
  },
  billflow: {
    title: "Smart Bill Flow",
    tagline: "Accounts Payable Validation Flow",
    details: "Smart Bill Flow provides small offices with automated compliance routines. It digitalizes invoices, routes approval lines dynamically across financial brackets, and maintains verified chronological trails.",
    features: [
      "Cascading hierarchical approval paths based on bill limits.",
      "Automated OCR data indicators mapped with vendor contracts.",
      "Real-time visual pipeline progress checklist arrays.",
      "Secure double transaction registers preventing audit errors.",
      "Automated taxation outputs with direct spreadsheet exporters."
    ],
    specs: {
      "Process Engine": "Sequential validation state machine loop.",
      "Authentication": "Client-signed authorization log stamps.",
      "Rerouting Model": "Automatic fallback coordinators on manager absence."
    },
    impact: "Reduces typical invoice routing delays from several business days down to minutes, securing transparency."
  },
  assettrack: {
    title: "Asset Track Hub",
    tagline: "QR Inventory Auditing Manager",
    details: "Asset Track Hub is an industrial-strength inventory tool designed to audit machinery in real-time. Operators register machinery tags, automatic coordinates, and record depreciation schedules instantly.",
    features: [
      "Client stream scanner parsing QR and standard barcodes.",
      "Interactive GPS-referenced location stamp mapping.",
      "Predictive depreciation schedules (straight line, double declining).",
      "Asset custody chain control logs with team signatures.",
      "Alert flag compilers tagging hardware maintenance states."
    ],
    specs: {
      "QR Reader": "HTML5 Canvas stream-analysis decoder adapter.",
      "Network Protocol": "JSON delta compression (under 2KB payload per registry).",
      "Tracking Logic": "Coordinates accuracy locking filters."
    },
    impact: "Coordinates tracking of industrial plant units, reducing inventory slippages and human audit mistakes."
  }
};

function initProjectModals() {
  const modal = document.getElementById('project-modal');
  const overlay = document.getElementById('modal-overlay');
  const closeBtn = document.getElementById('modal-close-btn');
  const shortcutBtn = document.getElementById('modal-form-shortcut');

  if (!modal || !overlay || !closeBtn) return;

  function openSpec(projId) {
    const data = specsDatabase[projId];
    if (!data) return;

    const titleEl = document.getElementById('modal-proj-title');
    const tagEl = document.getElementById('modal-proj-tagline');
    const detailsEl = document.getElementById('modal-proj-details');
    const featuresEl = document.getElementById('modal-proj-features');
    const specsEl = document.getElementById('modal-proj-specs');
    const impactEl = document.getElementById('modal-proj-impact');

    if (titleEl) titleEl.textContent = data.title;
    if (tagEl) tagEl.textContent = data.tagline;
    if (detailsEl) detailsEl.textContent = data.details;
    if (impactEl) impactEl.textContent = data.impact;

    if (featuresEl) {
      featuresEl.innerHTML = '';
      data.features.forEach(feat => {
        const li = document.createElement('li');
        li.className = 'flex items-start gap-2 text-stone-700 leading-tight';
        li.innerHTML = `<span class="text-[#1E4D30] font-bold shrink-0">✓</span><span>${feat}</span>`;
        featuresEl.appendChild(li);
      });
    }

    if (specsEl) {
      specsEl.innerHTML = '';
      Object.entries(data.specs).forEach(([key, val]) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'p-2.5 rounded-lg bg-stone-50 border border-stone-200/50';
        wrapper.innerHTML = `
          <div class="text-[9px] font-bold text-[#1E4D30] uppercase tracking-wider">${key}</div>
          <div class="text-[11px] text-[#4A5D4E] mt-0.5 leading-snug">${val}</div>
        `;
        specsEl.appendChild(wrapper);
      });
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  const specButtons = document.querySelectorAll('.open-spec-btn');
  specButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const proj = btn.getAttribute('data-project');
      if (proj) openSpec(proj);
    });
  });

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', closeModal);

  if (shortcutBtn) {
    shortcutBtn.addEventListener('click', () => {
      closeModal();
      const target = document.getElementById('contact');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

/* ==========================================
 * 5. Interactive Demo Playground Tab Suites
 * ========================================== */
function initSandboxSuite() {
  const tabs = document.querySelectorAll('.sandbox-tab');
  const panels = document.querySelectorAll('.sandbox-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetPanelId = tab.getAttribute('data-target');

      tabs.forEach(t => {
        t.classList.remove('bg-white', 'text-[#1E4D30]', 'border', 'border-stone-200', 'shadow-xs');
        t.classList.add('text-[#4A5D4E]');
      });
      tab.classList.add('bg-white', 'text-[#1E4D30]', 'border', 'border-stone-200', 'shadow-xs');
      tab.classList.remove('text-[#4A5D4E]');

      panels.forEach(p => p.classList.add('hidden'));
      const activeP = document.getElementById(targetPanelId || '');
      if (activeP) activeP.classList.remove('hidden');
    });
  });

  // MODULE 1: Kirana PRO GST POS Calculator
  const groceryItems = [
    { id: 'kr-1', name: 'Basmati Rice Premium (1kg)', price: 95.00 },
    { id: 'kr-2', name: 'Mustard Oil Pure (1L)', price: 165.00 },
    { id: 'kr-3', name: 'Toor Dal Polish (1kg)', price: 140.00 },
    { id: 'kr-4', name: 'Assam Gold Tea (250g)', price: 85.00 },
    { id: 'kr-5', name: 'Refined White Sugar (1kg)', price: 42.00 }
  ];

  let cartList = [];

  const prodSelect = document.getElementById('kp-prod-select');
  const qtyInput = document.getElementById('kp-qty');
  const addBtn = document.getElementById('kp-add-btn');
  const cartBody = document.getElementById('kp-cart-body');
  const summaryBlock = document.getElementById('kp-total-summary');
  const checkoutBtn = document.getElementById('kp-checkout-btn');
  const inReceipt = document.getElementById('kp-invoice-receipt');

  // Populate Selector options
  if (prodSelect) {
    prodSelect.innerHTML = groceryItems.map(item => `
      <option value="${item.id}">${item.name} (₹${item.price.toFixed(2)})</option>
    `).join('');
  }

  function renderKiranaCart() {
    if (!cartBody || !summaryBlock) return;

    if (cartList.length === 0) {
      cartBody.innerHTML = `
        <tr>
          <td colspan="4" class="p-4 text-center text-xs text-[#5D7062]/60 italic">Your retail calculator is empty. Select item and click ADD above.</td>
        </tr>
      `;
      summaryBlock.innerHTML = `
        <div class="flex justify-between text-xxs text-[#5D7062] mb-1"><span>Subtotal Value:</span><span>₹0.00</span></div>
        <div class="flex justify-between text-xxs text-[#5D7062] mb-1"><span>CGST + SGST (18% Component):</span><span>₹0.00</span></div>
        <div class="flex justify-between text-xs font-bold text-[#1E4D30] border-t border-stone-200 pt-1 mt-1"><span>Net Bill Invoice Payable:</span><span>₹0.00</span></div>
      `;
      if (checkoutBtn) checkoutBtn.disabled = true;
      return;
    }

    if (checkoutBtn) checkoutBtn.disabled = false;

    cartBody.innerHTML = cartList.map(item => `
      <tr class="text-xs text-stone-800 border-b border-stone-100">
        <td class="p-2.5 font-medium pl-3">${item.name}</td>
        <td class="p-2.5 text-center font-mono">${item.qty}</td>
        <td class="p-2.5 text-right font-mono">₹${item.price.toFixed(2)}</td>
        <td class="p-2.5 text-right font-bold pr-3 font-mono">₹${(item.price * item.qty).toFixed(2)}</td>
      </tr>
    `).join('');

    const sub = cartList.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const tax = sub * 0.18; // 18% standard GST
    const payable = sub + tax;

    summaryBlock.innerHTML = `
      <div class="flex justify-between text-xxs text-[#5D7062] mb-1"><span>Subtotal Value:</span><span>₹${sub.toFixed(2)}</span></div>
      <div class="flex justify-between text-xxs text-[#5D7062] mb-1"><span>CGST + SGST (18% Component):</span><span>₹${tax.toFixed(2)}</span></div>
      <div class="flex justify-between text-xs font-bold text-[#1E4D30] border-t border-stone-200 pt-1 mt-1"><span>Net Bill Invoice Payable:</span><span>₹${payable.toFixed(2)}</span></div>
    `;
  }

  if (addBtn && prodSelect && qtyInput) {
    addBtn.addEventListener('click', () => {
      const prodId = prodSelect.value;
      const count = parseInt(qtyInput.value) || 1;
      if (count < 1) return;

      const itemFound = groceryItems.find(g => g.id === prodId);
      if (!itemFound) return;

      const alreadyIn = cartList.find(c => c.id === prodId);
      if (alreadyIn) {
        alreadyIn.qty += count;
      } else {
        cartList.push({
          id: itemFound.id,
          name: itemFound.name,
          price: itemFound.price,
          qty: count
        });
      }

      qtyInput.value = '1';
      renderKiranaCart();
    });
  }

  if (checkoutBtn && inReceipt) {
    checkoutBtn.addEventListener('click', () => {
      if (cartList.length === 0) return;

      const subNum = cartList.reduce((acc, item) => acc + (item.price * item.qty), 0);
      const taxNum = subNum * 0.18;
      const totalNum = subNum + taxNum;
      const invoiceNo = "RFP-KB-" + Math.floor(10000 + Math.random() * 90000);
      const stamp = new Date().toLocaleString('en-IN');

      const itemRows = cartList.map(item => `
        <div class="flex justify-between text-[10px] text-stone-700 font-mono mb-1">
          <span>${item.name} × ${item.qty}</span>
          <span>₹${(item.price * item.qty).toFixed(2)}</span>
        </div>
      `).join('');

      inReceipt.innerHTML = `
        <div class="p-4 bg-white border border-stone-200 rounded-lg text-left font-mono relative overflow-hidden text-xxs shadow-sm">
          <div class="text-center font-bold text-xs text-[#1E4D30] mb-0.5 font-display">PRADIPAYAN KIRANA PRO</div>
          <div class="text-center text-[#B45309] font-bold mb-3 border-b border-dashed border-stone-200 pb-2">COMMERCIAL GST TAX INVOICE</div>
          
          <div class="flex justify-between mb-1 text-stone-500"><span>Inv No:</span><span>${invoiceNo}</span></div>
          <div class="flex justify-between mb-3 text-stone-500"><span>Date Run:</span><span>${stamp}</span></div>
          
          <div class="border-b border-stone-100 mb-2 pb-0.5 font-bold text-[#1E4D30]">INVOICE MEMORANDUM</div>
          ${itemRows}
          
          <div class="border-t border-dashed border-stone-200 pt-2 mt-2">
            <div class="flex justify-between text-stone-500"><span>Gross Subtotal:</span><span>₹${subNum.toFixed(2)}</span></div>
            <div class="flex justify-between text-stone-500"><span>CGST/SGST (18% Total):</span><span>₹${taxNum.toFixed(2)}</span></div>
            <div class="flex justify-between text-xs font-bold text-[#1E4D30] mt-1 pt-1 border-t border-stone-100">
              <span>BILL NET INVOICE:</span><span>₹${totalNum.toFixed(2)}</span>
            </div>
          </div>
          
          <div class="mt-4 pt-3 border-t border-dashed border-stone-200 text-center flex flex-col items-center">
            <div class="bg-white p-1 rounded border border-stone-100 mb-1.5 select-none protected-logo" oncontextmenu="return false;">
              <svg class="w-12 h-12" viewBox="0 0 100 100" fill="#1c2e24">
                <rect width="100" height="100" fill="#ffffff" />
                <path d="M10 10h30v30H10zm10 10v10h10V20zm40-10h30v30H60zm10 10v10h10V20zM10 60h30v30H10zm10 10v10h10V70zm45-10h10v10H65zm10 10h15v15H75zM85 60h10v10H85v-10z"/>
              </svg>
            </div>
            <div class="text-[9px] text-stone-400 font-sans">** OFFLINE LOCAL LEDGER STAMP **</div>
          </div>
        </div>
      `;

      cartList = [];
      renderKiranaCart();
    });
  }

  // MODULE 2: Poultry Feed Rations Estimation
  const plBirdsEl = document.getElementById('pl-birds');
  const plAgeEl = document.getElementById('pl-age');
  const plCalcBtn = document.getElementById('pl-calc-btn');
  const plMetricsEl = document.getElementById('pl-output-metrics');

  if (plCalcBtn && plBirdsEl && plAgeEl && plMetricsEl) {
    plCalcBtn.addEventListener('click', () => {
      const birdsAmount = parseInt(plBirdsEl.value) || 0;
      const stageRatio = parseFloat(plAgeEl.value) || 0.05;

      if (birdsAmount <= 0) {
        plMetricsEl.innerHTML = `
          <div class="col-span-full p-3 text-center rounded-lg bg-red-50 text-red-700 border border-red-200 text-[11px] font-medium">
            Register a valid bird population to compute crop advisory targets.
          </div>
        `;
        return;
      }

      const dailyFeedKgVal = stageRatio;
      const dailyCropTotal = birdsAmount * dailyFeedKgVal;
      const weeklyFeedBagsTotal = Math.ceil((dailyCropTotal * 7) / 50);
      const dailyWaterLitresTotal = Math.ceil(dailyCropTotal * 2.1);
      const tempRangeAdvice = stageRatio < 0.08 ? "30°C - 32°C (Keep Ambient Brooders Warm)" : "22°C - 24°C (Dynamic Flock Ventilation)";

      plMetricsEl.innerHTML = `
        <div class="p-3 rounded-lg border border-stone-200 bg-[#FAF9F5] text-center">
          <span class="text-[9px] uppercase tracking-wider text-[#6A7F70] font-semibold block">DAILY ESTIMATED RATION</span>
          <span class="text-base font-extrabold text-[#1E4D30] block mt-0.5">${dailyCropTotal.toLocaleString('en-IN', { maximumFractionDigits: 1 })} KG</span>
          <span class="text-[9px] text-[#5D7062] block mt-0.5">Average ${Math.round(dailyFeedKgVal * 1000)} grams per bird/day.</span>
        </div>
        <div class="p-3 rounded-lg border border-stone-200 bg-[#FAF9F5] text-center">
          <span class="text-[9px] uppercase tracking-wider text-[#6A7F70] font-semibold block">WEEKLY COOP DEMAND Bags</span>
          <span class="text-base font-extrabold text-[#B45309] block mt-0.5">${weeklyFeedBagsTotal} Bags <span class="text-xs font-medium">(50kg each)</span></span>
          <span class="text-[9px] text-[#5D7062] block mt-0.5">Coop storage allocation: ${(dailyCropTotal * 7).toLocaleString()} KG.</span>
        </div>
        <div class="p-3 rounded-lg border border-stone-200 bg-[#FAF9F5] text-center">
          <span class="text-[9px] uppercase tracking-wider text-[#6A7F70] font-semibold block">CRITICAL DAILY WATER INTENT</span>
          <span class="text-base font-extrabold text-[#1E4D30] block mt-0.5">${dailyWaterLitresTotal.toLocaleString()} Litres</span>
          <span class="text-[9px] text-[#5D7062] block mt-0.5">Adjust according to climate heat spikes.</span>
        </div>
         <div class="p-3 rounded-lg border border-stone-200 bg-[#FAF9F5] text-center">
          <span class="text-[9px] uppercase tracking-wider text-[#6A7F70] font-semibold block">COOP HEATING VENTILATION Advice</span>
          <span class="text-xs font-bold text-stone-800 block mt-1 leading-tight">${tempRangeAdvice}</span>
          <span class="text-[9px] text-[#5D7062] block mt-0.5">Reference physiological metabolisms limits.</span>
        </div>
      `;
    });
  }

  // MODULE 3: Smart Bill Flow multi-tier progress pipeline
  const sbfComputeBtn = document.getElementById('sbf-compute-btn');
  const sbfVendorEl = document.getElementById('sbf-vendor');
  const sbfAmountEl = document.getElementById('sbf-amount');
  const sbfStatusWrapper = document.getElementById('sbf-status-wrapper');

  if (sbfComputeBtn && sbfVendorEl && sbfAmountEl && sbfStatusWrapper) {
    sbfComputeBtn.addEventListener('click', () => {
      const selectedText = sbfVendorEl.options[sbfVendorEl.selectedIndex].text;
      const billingVal = parseFloat(sbfAmountEl.value) || 0;

      if (billingVal <= 0) {
        sbfStatusWrapper.innerHTML = `
          <div class="p-3 text-center rounded-lg bg-red-50 text-red-700 border border-red-200 text-xs font-medium">
            Type in a valid INR transaction scale to verify approval routing.
          </div>
        `;
        return;
      }

      let routeName = "Standard Branch Manager Verification";
      let routeSteps = ["Scanned Form OCR Match & Compliance", "Branch Auditor Signature Log", "Released to Disbursal"];

      if (billingVal > 500000) {
        routeName = "Executive Finance Threshold Committee Review";
        routeSteps = ["Relational Contract Compliance Check", "Dual Corporate Auditor Verification", "Board Signature Lock", "Transmitted to Bank Exchange"];
      } else if (billingVal > 50000) {
        routeName = "General Manager Financial Queue";
        routeSteps = ["OCR Matching", "Commercial Manager Validation Status", "Senior Director Authorized Stamp", "Ready for Bank Clearance"];
      }

      sbfStatusWrapper.innerHTML = `
        <div class="border-b border-stone-100 pb-3 mb-2 flex items-center justify-between flex-wrap gap-2 text-xxs">
          <div><span class="text-stone-500">Invoice Draft:</span> <strong class="text-stone-800">${selectedText}</strong></div>
          <div><span class="text-stone-500">Assigned Pipeline:</span> <strong class="text-[#1E4D30] bg-[#1E4D30]/5 px-2 py-0.5 rounded">${routeName}</strong></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3.5 mt-2">
          ${routeSteps.map((step, idx) => `
            <div class="p-3 rounded-lg border border-stone-200 bg-[#FAF9F5] relative overflow-hidden transition-all duration-300" id="sbf-step-${idx}">
              <div class="text-[10px] uppercase font-bold text-[#1E4D30] font-mono mb-1">STEP ${idx + 1}</div>
              <div class="text-[11px] font-bold text-stone-800 mb-2 truncate" title="${step}">${step}</div>
              <div class="flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-stone-300/60 block animate-pulse step-spot"></span>
                <span class="text-[9px] text-[#6A7F70] italic step-text font-mono">Queueing authorization...</span>
              </div>
              <div class="absolute bottom-0 left-0 h-1 bg-[#1E4D30] transition-all duration-500 w-0 step-bar shadow-sm"></div>
            </div>
          `).join('')}
        </div>
      `;

      let cycle = 0;
      function advancePipeline() {
        if (cycle >= routeSteps.length) return;
        const card = document.getElementById(`sbf-step-${cycle}`);
        if (card) {
          card.classList.remove('bg-[#FAF9F5]', 'border-stone-200');
          card.classList.add('bg-[#1E4D30]/5', 'border-[#1E4D30]/20');
          
          const bar = card.querySelector('.step-bar');
          const label = card.querySelector('.step-text');
          const spot = card.querySelector('.step-spot');

          if (bar) bar.style.width = '100%';
          if (label) {
            label.textContent = "Verified ✓";
            label.classList.remove('text-[#6A7F70]', 'italic');
            label.classList.add('text-[#1E4D30]', 'font-bold');
          }
          if (spot) {
            spot.classList.remove('bg-stone-300/60', 'animate-pulse');
            spot.classList.add('bg-[#1E4D30]');
          }
        }
        cycle++;
        setTimeout(advancePipeline, 800);
      }

      setTimeout(advancePipeline, 100);
    });
  }

  // MODULE 4: Asset Track Hub Scanner Simulation
  const athScanBtn = document.getElementById('ath-scan-btn');
  const athScanResult = document.getElementById('ath-scan-result');

  const simulatedAssetData = [
    { code: 'ATH-IN-8930', systemName: 'Automatic Rotary Spindle Lathe', floor: 'Pune Manufacturing Hub - Bay B', condition: 'Optimal Work State', metric: '94% Operational Life', time: 'Just Scanned' },
    { code: 'ATH-IN-0219', systemName: 'Primary HVAC Climate Chiller unit', floor: 'Control Station Main Plant Server Cell Block 3', condition: 'Scheduled Maintenance Advisory', metric: '61% Operational Life', time: '1 Day Ago' },
    { code: 'ATH-IN-7730', systemName: 'Autonomous Hydraulic Assembly Crane', floor: 'Noida Assembly Warehouse Unit 2', condition: 'Alert - Hydraulics Flagged', metric: '18% Check Required (Critical)', time: 'Under 1 Hour Ago' }
  ];

  if (athScanBtn && athScanResult) {
    athScanBtn.addEventListener('click', () => {
      athScanResult.innerHTML = `
        <div class="p-4 text-center select-none flex flex-col items-center justify-center gap-1.5">
          <svg class="animate-spin w-5 h-5 text-[#1E4D30]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
          </svg>
          <span class="text-[9px] uppercase tracking-wider text-[#6A7F70] font-mono font-bold">FOCUSSING CAMERA PROCESSOR DECODER...</span>
        </div>
      `;

      setTimeout(() => {
        const item = simulatedAssetData[Math.floor(Math.random() * simulatedAssetData.length)];
        let statusBadgeClass = 'text-green-700 bg-green-50 border border-green-200';
        if (item.condition.includes('Check') || item.condition.includes('Critical')) {
          statusBadgeClass = 'text-red-700 bg-red-50 border border-red-200';
        } else if (item.condition.includes('Scheduled') || item.condition.includes('Advisory')) {
          statusBadgeClass = 'text-amber-700 bg-amber-50 border border-amber-200';
        }

        athScanResult.innerHTML = `
          <div class="p-4 rounded-xl border border-stone-200 bg-[#FAF9F5] text-left text-xxs relative overflow-hidden w-full shadow-sm">
            <div class="flex justify-between items-start gap-2 border-b border-stone-100 pb-2 mb-3">
              <div>
                <span class="text-[8px] text-[#6A7F70] uppercase font-bold block leading-none">ASSET REGISTER COMPILATION TAG</span>
                <strong class="text-stone-800 text-xs font-mono block mt-1">${item.code}</strong>
              </div>
              <span class="px-2 py-0.5 rounded text-[9px] font-bold uppercase select-none leading-none ${statusBadgeClass}">${item.condition}</span>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
               <div>
                <span class="text-[8px] text-[#6A7F70] uppercase font-bold block leading-none">EQUIPMENT REGISTER MODEL</span>
                <span class="font-semibold text-stone-800 block mt-0.5">${item.systemName}</span>
              </div>
              <div>
                <span class="text-[8px] text-[#6A7F70] uppercase font-bold block leading-none">AUDITING SITE AREA UNIT</span>
                <span class="font-semibold text-stone-800 block mt-0.5">${item.floor}</span>
              </div>
              <div>
                <span class="text-[8px] text-[#6A7F70] uppercase font-bold block leading-none">PREDICTIVE LIFE CYCLE REMAINING</span>
                <span class="font-semibold text-stone-800 block mt-0.5">${item.metric}</span>
              </div>
              <div>
                <span class="text-[8px] text-[#6A7F70] uppercase font-bold block leading-none">LAST SUCCESSFUL STATION SCAN</span>
                <span class="font-semibold text-stone-800 block mt-0.5">${item.time}</span>
              </div>
            </div>
          </div>
        `;
      }, 600);
    });
  }
}

/* ==========================================
 * 6. Business Inquiry Form & Local Logs
 * ========================================== */
function initInquiryForm() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');

  const toggleBtn = document.getElementById('toggle-logs-btn');
  const clearBtn = document.getElementById('clear-logs-btn');
  const logsContainer = document.getElementById('submissions-container');
  const logsList = document.getElementById('submissions-list');

  if (!form) return;

  function loadMessages() {
    const raw = localStorage.getItem('pradipayan_rfp_inquires');
    if (!raw) return [];
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }

  function renderMessagesInView() {
    if (!logsList) return;
    const items = loadMessages();
    if (items.length === 0) {
      logsList.innerHTML = `
        <tr>
          <td colspan="6" class="p-4 text-center text-xs text-[#5D7062]/60 italic font-medium">
            Your local storage database is empty. Submit the representative request form above to sync.
          </td>
        </tr>
      `;
      if (clearBtn) clearBtn.classList.add('hidden');
      return;
    }

    if (clearBtn) clearBtn.classList.remove('hidden');

    logsList.innerHTML = items.map(m => `
      <tr class="text-xxs text-stone-700 hover:bg-stone-50 border-b border-stone-100">
        <td class="p-2 text-[#B45309] font-mono font-bold">${new Date(m.timestamp).toLocaleTimeString()}</td>
        <td class="p-2 font-semibold text-stone-800">${m.name}</td>
        <td class="p-2 text-stone-500">${m.company || '-'}</td>
        <td class="p-2 font-mono text-[#1E4D30]">${m.email}</td>
        <td class="p-2 font-medium"><span class="bg-[#1E4D30]/5 text-[#1E4D30] border border-[#1E4D30]/10 px-1.5 py-0.5 rounded block text-center truncate">${m.projectType}</span></td>
        <td class="p-2 text-stone-600 truncate max-w-xs text-left">${m.message}</td>
      </tr>
    `).join('');
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (feedback) feedback.innerHTML = '';

    const nameVal = document.getElementById('contact-name').value.trim();
    const companyVal = document.getElementById('contact-company').value.trim();
    const emailVal = document.getElementById('contact-email').value.trim();
    const typeVal = document.getElementById('contact-type').value;
    const budgetVal = document.getElementById('contact-budget').value;
    const msgVal = document.getElementById('contact-message').value.trim();

    if (nameVal.length < 3) {
      showValidationError("Identify a representative name (3+ characters).");
      return;
    }

    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!pattern.test(emailVal)) {
      showValidationError("Provide a standard business email address context.");
      return;
    }

    if (msgVal.length < 10) {
      showValidationError("Slightly elaborate your technical constraints layout (10+ characters).");
      return;
    }

    // Capture proposal submission
    const proposal = {
      id: "RFP-STAMP-" + Date.now(),
      name: nameVal,
      company: companyVal,
      email: emailVal,
      projectType: `${typeVal} (${budgetVal})`,
      budget: budgetVal,
      message: msgVal,
      timestamp: new Date().toISOString()
    };

    const database = loadMessages();
    database.unshift(proposal);
    localStorage.setItem('pradipayan_rfp_inquires', JSON.stringify(database));

    // Display smooth green feedback banner
    if (feedback) {
      feedback.innerHTML = `
        <div class="p-4 rounded-lg bg-green-50 border border-green-200 text-green-800 text-xxs flex gap-3 items-start animate-fade-in">
          <span class="text-base text-green-600 shrink-0 select-none">✓</span>
          <div>
            <strong class="font-extrabold text-[12px] text-[#1E4D30]">Representative Proposal Intake Confirmed</strong>
            <p class="mt-1 leading-relaxed text-stone-600">Your specifications description has been processed locally. Pradipayan Software Solutions Private Limited team will review and contact you on email in under 12 business hours.</p>
          </div>
        </div>
      `;
    }

    form.reset();
    renderMessagesInView();
  });

  function showValidationError(text) {
    if (!feedback) return;
    feedback.innerHTML = `
      <div class="p-4 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xxs flex gap-3 items-start animate-fade-in">
        <span class="text-base text-red-600 shrink-0 select-none">⚠️</span>
        <div>
          <strong class="font-bold text-[12px] text-red-950">Intake Validation Blocked</strong>
          <p class="mt-1 leading-relaxed">${text}</p>
        </div>
      </div>
    `;
  }

  if (toggleBtn && logsContainer) {
    toggleBtn.addEventListener('click', () => {
      const isHidden = logsContainer.classList.contains('hidden');
      if (isHidden) {
        logsContainer.classList.remove('hidden');
        toggleBtn.textContent = "Hide Local Database Storage Logs";
        renderMessagesInView();
      } else {
        logsContainer.classList.add('hidden');
        toggleBtn.textContent = "Show Local Database Storage Logs";
      }
    });

    renderMessagesInView();
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (confirm("Confirm database resetting? Clears local local storage inputs.")) {
        localStorage.removeItem('pradipayan_rfp_inquires');
        renderMessagesInView();
      }
    });
  }
}
