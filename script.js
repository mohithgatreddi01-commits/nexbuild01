/* ==================== NEXBUILD v13 SIGNATURE ENGINE ==================== */

function initNexbuildV13() {
  /* 0. Pure-CSS Splash Screen */
  const fastSplash = document.getElementById('fastSplash');
  if (fastSplash) {
    if (sessionStorage.getItem('nexbuild-v13-splash') === '1') {
      fastSplash.classList.add('done');
    } else {
      setTimeout(() => {
        fastSplash.classList.add('done');
        sessionStorage.setItem('nexbuild-v13-splash', '1');
      }, 1050);
    }
  }

  /* 1. Side Toggle Drawer Menu */
  const sideMenuOpenBtn = document.getElementById('sideMenuOpenBtn');
  const sideMenuCloseBtn = document.getElementById('sideMenuCloseBtn');
  const openMenuFromAboutBtn = document.getElementById('openMenuFromAboutBtn');
  const sideDrawer = document.getElementById('sideDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  function openSideDrawer() {
    if (!sideDrawer || !drawerBackdrop) return;
    sideDrawer.classList.add('open');
    drawerBackdrop.classList.add('open');
    sideDrawer.setAttribute('aria-hidden', 'false');
    if (sideMenuOpenBtn) sideMenuOpenBtn.setAttribute('aria-expanded', 'true');
  }

  function closeSideDrawer() {
    if (!sideDrawer || !drawerBackdrop) return;
    sideDrawer.classList.remove('open');
    drawerBackdrop.classList.remove('open');
    sideDrawer.setAttribute('aria-hidden', 'true');
    if (sideMenuOpenBtn) sideMenuOpenBtn.setAttribute('aria-expanded', 'false');
  }

  if (sideMenuOpenBtn) sideMenuOpenBtn.addEventListener('click', openSideDrawer);
  if (openMenuFromAboutBtn) openMenuFromAboutBtn.addEventListener('click', openSideDrawer);
  if (sideMenuCloseBtn) sideMenuCloseBtn.addEventListener('click', closeSideDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeSideDrawer);

  document.querySelectorAll('.drawer-link').forEach((link) => {
    link.addEventListener('click', () => {
      document.querySelectorAll('.drawer-link').forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
      closeSideDrawer();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSideDrawer();
  });

  /* 2. Dark / Light Theme Switcher */
  const themeToggle = document.getElementById('themeToggle');
  const htmlEl = document.documentElement;
  const savedTheme = localStorage.getItem('nexbuild-theme');
  if (savedTheme) htmlEl.setAttribute('data-theme', savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = (htmlEl.getAttribute('data-theme') || 'dark') === 'dark' ? 'light' : 'dark';
      htmlEl.setAttribute('data-theme', next);
      localStorage.setItem('nexbuild-theme', next);
    });
  }

  /* 3. Scroll Progress Bar */
  const scrollProgress = document.getElementById('scrollProgress');
  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (!scrollProgress || scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(window.scrollY / docHeight, 1) : 0;
      scrollProgress.style.transform = `scaleX(${ratio})`;
      scrollTicking = false;
    });
  }, { passive: true });

  /* 4. IntersectionObserver Reveal */
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('visible'));
  }

  /* 5. Dedicated Niche & Locality Deep-Link Solutions */
  const nicheData = {
    clinics: {
      badge: 'Healthcare & Medical SEO',
      title: 'Local SEO + Website Development for Clinics & Healthcare Practices',
      summary: '<strong>Who it’s for:</strong> Dental clinics, skin &amp; dermatology studios, physiotherapy centres, diagnostic labs, and doctors.<br><strong>Typical results:</strong> Sub-3s mobile load, higher Google Map Pack rankings, and more patient calls &amp; WhatsApp OPD bookings within 60–90 days.',
      deliverables: [
        'Doctor Credentials &amp; Clinic Hygiene Showcase',
        'Individual Treatment Pages (Root Canal, Laser, Ortho)',
        '1-Tap WhatsApp OPD Appointment Button',
        'Embedded Google Map &amp; Clinic Hours',
        'MedicalClinic JSON-LD Schema for AI Search',
        'Consistent NAP Citations Across Directories'
      ],
      serviceOption: 'Business Website Development',
      faqs: [
        { q: 'How fast can our clinic website go live?', a: 'Most single-location clinic websites launch in 7 to 14 working days once doctor profiles and clinic photos are ready.' },
        { q: 'Can patients book slots via WhatsApp?', a: 'Yes—every treatment button pre-fills a WhatsApp message so your front desk confirms appointments in seconds.' },
        { q: 'Does this help us show up on Google Maps &amp; Gemini/ChatGPT?', a: 'Yes, through local schema markup, Google Business Profile synergy, and structured Q&amp;A blocks.' }
      ]
    },
    salons: {
      badge: 'Beauty, Hair & Wellness Studios',
      title: 'High-Converting Websites &amp; Local SEO for Salons &amp; Spas',
      summary: '<strong>Who it’s for:</strong> Unisex hair salons, bridal makeup studios, skin &amp; wellness spas.<br><strong>Typical results:</strong> Effortless mobile service browsing, lookbook gallery trust, and 2x–3x faster WhatsApp appointment inquiries.',
      deliverables: [
        'Categorized Service &amp; Bridal Package Menu',
        'Mobile Lookbook &amp; Transformation Gallery',
        'Instant WhatsApp Stylist Booking Flow',
        'Seasonal Offer &amp; Festive Membership Banner',
        'Google Reviews &amp; Rating Showcase',
        'Local Neighbourhood SEO (e.g., Gajuwaka, Bandra)'
      ],
      serviceOption: 'Business Website Development',
      faqs: [
        { q: 'Can we update seasonal salon offers easily?', a: 'Yes, we structure clean offer cards and provide quick maintenance support whenever you run festive packages.' },
        { q: 'Will our treatment menu look clean on phones?', a: 'Yes—zero pinching or zooming, with tap-friendly categories for Hair, Skin, Bridal, and Spa.' }
      ]
    },
    restaurants: {
      badge: 'Hospitality & Fitness Growth',
      title: 'Mobile-First Websites for Restaurants, Cafes &amp; Gyms',
      summary: '<strong>Who it’s for:</strong> Restaurants, cloud kitchens, cafes, CrossFit boxes, and commercial gyms.<br><strong>Typical results:</strong> Instant QR/mobile menu access, direct table reservations, free trial pass signups, and one-tap Google Maps navigation.',
      deliverables: [
        'Fast Mobile Food Menu / Gym Membership Plans',
        'One-Tap Table Booking or Free Trial Pass CTA',
        'Direct Google Maps Directions &amp; Parking Info',
        'Zomato / Swiggy / Instagram Action Links',
        'Transformation &amp; Verified Member Reviews',
        'Under-3-Second Load on 4G/5G Mobile Data'
      ],
      serviceOption: 'Landing Page Development',
      faqs: [
        { q: 'Can diners open our menu directly from a table QR code?', a: 'Yes—your website loads in under 2 seconds on mobile data, doubling as a fast digital QR menu.' },
        { q: 'Can gyms capture free trial pass leads on WhatsApp?', a: 'Yes, visitors tap once to claim a free trial workout with their preferred time slot pre-filled.' }
      ]
    },
    localities: {
      badge: 'Hyper-Local City Targeting',
      title: 'Website Design &amp; Local SEO in Visakhapatnam &amp; Mumbai (Bandra, Andheri, Powai)',
      summary: '<strong>Who it’s for:</strong> Local business owners in Visakhapatnam (MVP Colony, Dwaraka Nagar, Gajuwaka, Madhurawada) and Mumbai (Bandra, Andheri, Powai, Juhu).<br><strong>Typical results:</strong> Dominance for high-intent "near me" searches and AI local recommendations.',
      deliverables: [
        'City &amp; Neighbourhood-Targeted Headings',
        'Google Business Profile Category &amp; Link Sync',
        'Consistent Name, Address &amp; Phone (NAP) Footer',
        'Embedded Interactive Google Location Map',
        'Bilingual-Friendly Clear Indian Copywriting',
        'AI Overview &amp; ChatGPT Quotable Authority Blocks'
      ],
      serviceOption: 'Digital Solutions',
      faqs: [
        { q: 'Do we need to meet in person to build our website?', a: 'No—we work smoothly with clients across Visakhapatnam, Mumbai, and all India via WhatsApp, phone, and live preview links.' },
        { q: 'Can you create separate pages for multiple branches?', a: 'Yes, we build dedicated, non-duplicate locality pages for each branch so every location ranks locally.' }
      ]
    }
  };

  const nicheContainer = document.getElementById('nicheShowcaseContainer');
  const nicheTabs = document.querySelectorAll('.niche-tab');

  function renderNicheView(key) {
    const item = nicheData[key] || nicheData.clinics;
    if (!nicheContainer) return;

    nicheTabs.forEach((btn) => btn.classList.toggle('active', btn.getAttribute('data-niche-view') === key));

    const deliverablesHtml = item.deliverables.map((d) => `<li>${d}</li>`).join('');
    const faqsHtml = item.faqs.map((f) => `
      <div class="niche-faq-item">
        <strong>${f.q}</strong>
        <p>${f.a}</p>
      </div>
    `).join('');

    nicheContainer.innerHTML = `
      <div class="niche-main-col">
        <div class="niche-badge-row">
          <span class="niche-pill">${item.badge}</span>
          <button type="button" class="copy-link-btn" id="copyNicheLinkBtn">🔗 Copy Direct Link</button>
        </div>
        <h3>${item.title}</h3>
        <div class="niche-summary-box">${item.summary}</div>
        <ul class="niche-deliverables">${deliverablesHtml}</ul>
        <a href="#contact" class="btn btn-primary" id="nicheCtaBtn">Get Free Layout Plan for This Niche →</a>
      </div>
      <div class="niche-faq-col">
        <h4>Common Questions</h4>
        <div class="niche-faq-list">${faqsHtml}</div>
      </div>
    `;

    const copyBtn = document.getElementById('copyNicheLinkBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const shareUrl = `${window.location.origin}${window.location.pathname}#niches-${key}`;
        navigator.clipboard?.writeText(shareUrl);
        copyBtn.textContent = '✓ Link Copied!';
        setTimeout(() => { copyBtn.textContent = '🔗 Copy Direct Link'; }, 2000);
      });
    }

    const ctaBtn = document.getElementById('nicheCtaBtn');
    if (ctaBtn) {
      ctaBtn.addEventListener('click', () => {
        const sel = document.getElementById('serviceType');
        if (sel) sel.value = item.serviceOption;
      });
    }
  }

  nicheTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-niche-view');
      history.replaceState(null, '', `#niches-${key}`);
      renderNicheView(key);
    });
  });

  const initialHash = window.location.hash;
  if (initialHash.startsWith('#niches-')) {
    const key = initialHash.replace('#niches-', '');
    renderNicheView(nicheData[key] ? key : 'clinics');
  } else {
    renderNicheView('clinics');
  }

  /* 6. Interactive Before-vs-After Slider + Live Image Swap Editor */
  const BA_STORAGE_KEY = 'nexbuild_ba_visuals_v1';
  const baRangeInput = document.getElementById('baRangeInput');
  const baBeforeClip = document.getElementById('baBeforeClip');
  const baHandle = document.getElementById('baHandle');
  const beforePreviewImg = document.getElementById('beforePreviewImg');
  const afterPreviewImg = document.getElementById('afterPreviewImg');
  const beforeLabelText = document.getElementById('beforeLabelText');
  const afterLabelText = document.getElementById('afterLabelText');

  function loadSavedBA() {
    try {
      const saved = JSON.parse(localStorage.getItem(BA_STORAGE_KEY) || '{}');
      if (saved.beforeImg && beforePreviewImg) beforePreviewImg.src = saved.beforeImg;
      if (saved.afterImg && afterPreviewImg) afterPreviewImg.src = saved.afterImg;
      if (saved.beforeLabel && beforeLabelText) beforeLabelText.textContent = saved.beforeLabel;
      if (saved.afterLabel && afterLabelText) afterLabelText.textContent = saved.afterLabel;
    } catch (e) {}
  }
  loadSavedBA();

  if (baRangeInput && baBeforeClip && baHandle) {
    baRangeInput.addEventListener('input', () => {
      const val = baRangeInput.value;
      baBeforeClip.style.width = `${val}%`;
      baHandle.style.left = `${val}%`;
    });
  }

  /* 7. Editable Case Studies Showcase */
  const CASES_STORAGE_KEY = 'nexbuild_case_studies_v1';
  const defaultCases = [
    {
      id: 'case-1',
      meta: 'Healthcare • Visakhapatnam',
      title: 'Coastal Smile Dental & Skin Clinic',
      img: 'assets/case-clinic.svg',
      m1Val: '+185%', m1Lbl: 'Patient Calls',
      m2Val: '1.3s', m2Lbl: 'Mobile Load',
      m3Val: 'Top 3', m3Lbl: 'Map Pack Rank',
      quote: '“NEXBUILD transformed our slow site into a fast patient booking engine. We now get daily WhatsApp appointment requests from nearby searches.”',
      author: '— Dr. Ananya Rao, Chief Dentist'
    },
    {
      id: 'case-2',
      meta: 'Salon & Spa • Bandra West, Mumbai',
      title: 'Aura Luxe Salon & Wellness Spa',
      img: 'assets/case-salon.svg',
      m1Val: '3.2x', m1Lbl: 'WhatsApp Bookings',
      m2Val: '1.4s', m2Lbl: '4G Speed',
      m3Val: '+140%', m3Lbl: 'Bridal Inquiries',
      quote: '“Clients love browsing our service packages on their phones and booking their stylist in one tap on WhatsApp.”',
      author: '— Vikram Mehta, Studio Founder'
    }
  ];

  function getCases() {
    try {
      const raw = localStorage.getItem(CASES_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return defaultCases;
  }

  const casesGrid = document.getElementById('casesGrid');
  function renderCases() {
    if (!casesGrid) return;
    const list = getCases();
    casesGrid.innerHTML = list.map((c) => `
      <article class="case-card">
        <div class="case-img-wrap">
          <img src="${c.img}" alt="${c.title}" loading="lazy" />
          <button type="button" class="case-edit-pill" data-edit-case="${c.id}">✏️ Edit Pic &amp; Quote</button>
        </div>
        <div class="case-body">
          <span class="case-meta">${c.meta}</span>
          <h3>${c.title}</h3>
          <div class="case-metrics">
            <div><strong>${c.m1Val}</strong><span>${c.m1Lbl}</span></div>
            <div><strong>${c.m2Val}</strong><span>${c.m2Lbl}</span></div>
            <div><strong>${c.m3Val}</strong><span>${c.m3Lbl}</span></div>
          </div>
          <p class="case-quote">${c.quote}</p>
          <span class="case-author">${c.author}</span>
        </div>
      </article>
    `).join('');

    casesGrid.querySelectorAll('[data-edit-case]').forEach((btn) => {
      btn.addEventListener('click', () => openCaseEditor(btn.getAttribute('data-edit-case')));
    });
  }
  renderCases();

  /* 8. Universal Live Visual & Content Editor Modal */
  const visualEditorModal = document.getElementById('visualEditorModal');
  const visualEditorTitle = document.getElementById('visualEditorTitle');
  const visualEditorBody = document.getElementById('visualEditorBody');
  const openVisualEditorBtn = document.getElementById('openVisualEditorBtn');
  const closeVisualEditorBtn = document.getElementById('closeVisualEditorBtn');

  function closeVisualEditor() {
    if (!visualEditorModal) return;
    visualEditorModal.classList.remove('open');
    visualEditorModal.setAttribute('aria-hidden', 'true');
  }
  if (closeVisualEditorBtn) closeVisualEditorBtn.addEventListener('click', closeVisualEditor);
  if (visualEditorModal) {
    visualEditorModal.addEventListener('click', (e) => {
      if (e.target === visualEditorModal) closeVisualEditor();
    });
  }

  function fileToResizedDataUrl(file, callback) {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxW = 900;
        const scale = img.width > maxW ? maxW / img.width : 1;
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        callback(canvas.toDataURL('image/webp', 0.84));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  if (openVisualEditorBtn) {
    openVisualEditorBtn.addEventListener('click', () => {
      const saved = JSON.parse(localStorage.getItem(BA_STORAGE_KEY) || '{}');
      visualEditorTitle.textContent = 'Edit Before vs. After Pictures & Labels';
      visualEditorBody.innerHTML = `
        <div class="ed-field">
          <label>Upload New BEFORE Screenshot (PNG / JPG / WebP)</label>
          <input type="file" id="edBeforeFile" accept="image/*" />
        </div>
        <div class="ed-field">
          <label>BEFORE Badge Caption</label>
          <input type="text" id="edBeforeLabel" value="${saved.beforeLabel || 'BEFORE: Outdated Site (6.4s Load)'}" />
        </div>
        <div class="ed-field">
          <label>Upload New AFTER Screenshot (PNG / JPG / WebP)</label>
          <input type="file" id="edAfterFile" accept="image/*" />
        </div>
        <div class="ed-field">
          <label>AFTER Badge Caption</label>
          <input type="text" id="edAfterLabel" value="${saved.afterLabel || 'AFTER: NEXBUILD Upgrade (1.2s Load)'}" />
        </div>
        <div style="display:flex;gap:0.75rem;flex-wrap:wrap;margin-top:1.25rem;">
          <button type="button" class="btn btn-primary" id="saveBaChangesBtn">Save Changes</button>
          <button type="button" class="btn btn-outline" id="resetBaChangesBtn">Reset Default Pics</button>
        </div>
      `;

      let newBeforeData = saved.beforeImg || '';
      let newAfterData = saved.afterImg || '';

      document.getElementById('edBeforeFile').addEventListener('change', (e) => {
        if (e.target.files?.[0]) fileToResizedDataUrl(e.target.files[0], (url) => { newBeforeData = url; });
      });
      document.getElementById('edAfterFile').addEventListener('change', (e) => {
        if (e.target.files?.[0]) fileToResizedDataUrl(e.target.files[0], (url) => { newAfterData = url; });
      });

      document.getElementById('saveBaChangesBtn').addEventListener('click', () => {
        const updated = {
          beforeImg: newBeforeData,
          afterImg: newAfterData,
          beforeLabel: document.getElementById('edBeforeLabel').value.trim(),
          afterLabel: document.getElementById('edAfterLabel').value.trim()
        };
        localStorage.setItem(BA_STORAGE_KEY, JSON.stringify(updated));
        loadSavedBA();
        closeVisualEditor();
      });

      document.getElementById('resetBaChangesBtn').addEventListener('click', () => {
        localStorage.removeItem(BA_STORAGE_KEY);
        beforePreviewImg.src = 'assets/before-placeholder.svg';
        afterPreviewImg.src = 'assets/after-placeholder.svg';
        beforeLabelText.textContent = 'BEFORE: Outdated Site (6.4s Load)';
        afterLabelText.textContent = 'AFTER: NEXBUILD Upgrade (1.2s Load)';
        closeVisualEditor();
      });

      visualEditorModal.classList.add('open');
      visualEditorModal.setAttribute('aria-hidden', 'false');
    });
  }

  function openCaseEditor(caseId) {
    const list = getCases();
    const item = list.find((c) => c.id === caseId);
    if (!item) return;

    visualEditorTitle.textContent = `Edit Case Study: ${item.title}`;
    visualEditorBody.innerHTML = `
      <div class="ed-field">
        <label>Upload New Project Screenshot / Client Photo</label>
        <input type="file" id="edCaseFile" accept="image/*" />
      </div>
      <div class="ed-field">
        <label>Client / Business Title</label>
        <input type="text" id="edCaseTitle" value="${item.title}" />
      </div>
      <div class="ed-field">
        <label>Location &amp; Niche Tag</label>
        <input type="text" id="edCaseMeta" value="${item.meta}" />
      </div>
      <div class="ed-field">
        <label>Client Testimonial Quote</label>
        <textarea id="edCaseQuote" rows="3">${item.quote}</textarea>
      </div>
      <div class="ed-field">
        <label>Client Name &amp; Role</label>
        <input type="text" id="edCaseAuthor" value="${item.author}" />
      </div>
      <div style="display:flex;gap:0.75rem;flex-wrap:wrap;margin-top:1.25rem;">
        <button type="button" class="btn btn-primary" id="saveCaseBtn">Save Case Study</button>
        <button type="button" class="btn btn-outline" id="resetCasesBtn">Reset All Defaults</button>
      </div>
    `;

    let updatedImg = item.img;
    document.getElementById('edCaseFile').addEventListener('change', (e) => {
      if (e.target.files?.[0]) fileToResizedDataUrl(e.target.files[0], (url) => { updatedImg = url; });
    });

    document.getElementById('saveCaseBtn').addEventListener('click', () => {
      item.img = updatedImg;
      item.title = document.getElementById('edCaseTitle').value.trim() || item.title;
      item.meta = document.getElementById('edCaseMeta').value.trim() || item.meta;
      item.quote = document.getElementById('edCaseQuote').value.trim() || item.quote;
      item.author = document.getElementById('edCaseAuthor').value.trim() || item.author;
      localStorage.setItem(CASES_STORAGE_KEY, JSON.stringify(list));
      renderCases();
      closeVisualEditor();
    });

    document.getElementById('resetCasesBtn').addEventListener('click', () => {
      localStorage.removeItem(CASES_STORAGE_KEY);
      renderCases();
      closeVisualEditor();
    });

    visualEditorModal.classList.add('open');
    visualEditorModal.setAttribute('aria-hidden', 'false');
  }

  /* 9. Interactive NEXBUILD Website Audit Checklist */
  const auditCategories = [
    {
      id: 'mobile',
      title: '1. Mobile Responsiveness',
      priorityRank: 2,
      priorityFix: 'Make the site fully usable on mobile (fix horizontal scroll & tap targets)',
      items: [
        'Site displays correctly on common phone screen sizes without horizontal scrolling',
        'Text is readable without zooming',
        'Buttons and links are large enough to tap easily',
        'Navigation menu works on mobile (hamburger or clear alternative)',
        'Forms and booking elements are usable on mobile',
        'No content is cut off or overlapping on phones'
      ]
    },
    {
      id: 'contact',
      title: '2. Contact Information',
      priorityRank: 1,
      priorityFix: 'Fix broken contact methods & ensure phone, address, and hours are easy to find',
      items: [
        'Phone number visible on every page (preferably clickable)',
        'Email address present and working',
        'Full physical address listed',
        'Google Map embedded or linked',
        'Business hours clearly shown',
        'WhatsApp click-to-chat button (recommended for India)'
      ]
    },
    {
      id: 'booking',
      title: '3. Enquiry and Booking Options',
      priorityRank: 3,
      priorityFix: 'Add or improve online booking, WhatsApp & enquiry form confirmation flows',
      items: [
        'Simple contact or enquiry form that works',
        'Online booking or appointment request option (if relevant)',
        'Clear call-to-action buttons (Call, Book, Enquire, WhatsApp)',
        'Confirmation message or next step after form submission',
        'Option to call or WhatsApp directly'
      ]
    },
    {
      id: 'speed',
      title: '4. Website Loading Performance',
      priorityRank: 4,
      priorityFix: 'Speed up loading times under 3s on mobile & optimize heavy images',
      items: [
        'Homepage loads in under 3 seconds on a typical mobile connection',
        'Images are optimised (not overly large)',
        'No unnecessary heavy scripts or plugins slowing the site',
        'Core pages (home, services, contact) load quickly',
        'Site uses HTTPS (secure padlock in browser)'
      ]
    },
    {
      id: 'seo',
      title: '5. Local SEO',
      priorityRank: 5,
      priorityFix: 'Strengthen local SEO basics (consistent NAP address & city/area keywords)',
      items: [
        'Business name, address, and phone (NAP) consistent across the site',
        'City and area mentioned in page titles and headings',
        'Location pages or clear service-area information',
        'Google Business Profile linked or referenced',
        'Basic meta titles and descriptions present',
        'Fast mobile experience (Google ranking factor)'
      ]
    },
    {
      id: 'trust',
      title: '6. Trust Signals',
      priorityRank: 6,
      priorityFix: 'Add real customer reviews, authentic premises/work photos & legal footer',
      items: [
        'Real customer reviews or testimonials displayed',
        'Photos of the actual premises, team, or work (not only stock images)',
        'Years in business or credentials mentioned',
        'Clear privacy policy or basic legal footer (if collecting data)',
        'Social proof (ratings, number of happy customers, awards if any)',
        'Professional, up-to-date look'
      ]
    },
    {
      id: 'design',
      title: '7. Design and User Experience',
      priorityRank: 7,
      priorityFix: 'Refresh outdated design elements, headline clarity & navigation flow',
      items: [
        'Clear headline that says what the business does and where',
        'Easy to understand navigation',
        'Consistent branding (colours, fonts, style)',
        'Good contrast and readable text',
        'Logical flow from homepage to services to contact/booking',
        'No broken links or missing images'
      ]
    }
  ];

  const auditContainer = document.getElementById('auditCategoriesContainer');
  const auditScorePercent = document.getElementById('auditScorePercent');
  const auditStatusLabel = document.getElementById('auditStatusLabel');
  const auditCountsText = document.getElementById('auditCountsText');
  const auditScoreBar = document.getElementById('auditScoreBar');
  const auditPriorityList = document.getElementById('auditPriorityList');
  const auditResetBtn = document.getElementById('auditResetBtn');
  const auditPrintBtn = document.getElementById('auditPrintBtn');
  const sendAuditToFormBtn = document.getElementById('sendAuditToFormBtn');

  function renderAuditChecklist() {
    if (!auditContainer) return;
    auditContainer.innerHTML = auditCategories.map((cat, idx) => `
      <div class="audit-cat-card ${idx === 0 ? 'open' : ''}" data-cat-id="${cat.id}">
        <button type="button" class="audit-cat-header" aria-expanded="${idx === 0 ? 'true' : 'false'}">
          <span>${cat.title}</span>
          <span class="audit-cat-meta">
            <span class="cat-progress" id="prog-${cat.id}">0/${cat.items.length}</span>
            <span>▾</span>
          </span>
        </button>
        <div class="audit-cat-body">
          ${cat.items.map((item, itemIdx) => `
            <label class="audit-item-row">
              <input type="checkbox" class="audit-cb" data-cat="${cat.id}" data-item="${itemIdx}" />
              <span>${item}</span>
            </label>
          `).join('')}
        </div>
      </div>
    `).join('');

    auditContainer.querySelectorAll('.audit-cat-header').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.audit-cat-card');
        const isOpen = card.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(isOpen));
      });
    });

    auditContainer.querySelectorAll('.audit-cb').forEach((cb) => {
      cb.addEventListener('change', () => {
        cb.closest('.audit-item-row').classList.toggle('checked', cb.checked);
        updateAuditScore();
      });
    });

    updateAuditScore();
  }

  function updateAuditScore() {
    const allCheckboxes = document.querySelectorAll('.audit-cb');
    const total = allCheckboxes.length;
    const checked = Array.from(allCheckboxes).filter((c) => c.checked).length;
    const pct = total > 0 ? Math.round((checked / total) * 100) : 0;

    if (auditScorePercent) auditScorePercent.textContent = `${pct}%`;
    if (auditCountsText) auditCountsText.textContent = `${checked} of ${total} checks passed`;
    if (auditScoreBar) auditScoreBar.style.width = `${pct}%`;

    if (auditStatusLabel) {
      if (pct >= 80) {
        auditStatusLabel.textContent = 'Strong Foundation';
        auditStatusLabel.className = 'score-badge status-pass';
      } else if (pct >= 45) {
        auditStatusLabel.textContent = 'Needs Improvement';
        auditStatusLabel.className = 'score-badge status-improve';
      } else {
        auditStatusLabel.textContent = 'Fix Now Priority';
        auditStatusLabel.className = 'score-badge status-fix';
      }
    }

    const incompleteCats = [];
    auditCategories.forEach((cat) => {
      const catCbs = document.querySelectorAll(`.audit-cb[data-cat="${cat.id}"]`);
      const catChecked = Array.from(catCbs).filter((c) => c.checked).length;
      const progEl = document.getElementById(`prog-${cat.id}`);
      if (progEl) progEl.textContent = `${catChecked}/${catCbs.length}`;
      if (catChecked < catCbs.length) {
        incompleteCats.push({ ...cat, missing: catCbs.length - catChecked });
      }
    });

    incompleteCats.sort((a, b) => a.priorityRank - b.priorityRank);

    if (auditPriorityList) {
      if (incompleteCats.length === 0) {
        auditPriorityList.innerHTML = '<li><strong>All 41 Checks Passed!</strong>Your website meets every NEXBUILD conversion &amp; local SEO standard.</li>';
      } else {
        auditPriorityList.innerHTML = incompleteCats.slice(0, 3).map((cat) => `
          <li>
            <strong>${cat.title} (${cat.missing} items to fix)</strong>
            ${cat.priorityFix}
          </li>
        `).join('');
      }
    }
  }

  renderAuditChecklist();

  if (auditResetBtn) {
    auditResetBtn.addEventListener('click', () => {
      document.querySelectorAll('.audit-cb').forEach((cb) => {
        cb.checked = false;
        cb.closest('.audit-item-row').classList.remove('checked');
      });
      updateAuditScore();
    });
  }

  if (auditPrintBtn) auditPrintBtn.addEventListener('click', () => window.print());

  if (sendAuditToFormBtn) {
    sendAuditToFormBtn.addEventListener('click', () => {
      const siteUrl = (document.getElementById('auditSiteUrl')?.value || '').trim();
      const scoreText = auditScorePercent ? auditScorePercent.textContent : '0%';
      const topFixes = Array.from(document.querySelectorAll('#auditPriorityList li'))
        .map((li) => li.textContent.trim().replace(/\s+/g, ' '))
        .join('
- ');

      const serviceSelect = document.getElementById('serviceType');
      const detailsBox = document.getElementById('projectDetails');
      if (serviceSelect) serviceSelect.value = 'Website Redesign';
      if (detailsBox) {
        detailsBox.value = `NEXBUILD Website Audit Summary
Website Audited: ${siteUrl || 'Not specified'}
Current Audit Score: ${scoreText}

Top Priority Improvements:
- ${topFixes}

Requesting NEXBUILD upgrade consultation: `;
      }
      const contactForm = document.getElementById('contact-form');
      if (contactForm) contactForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* 10. Portfolio Filter */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      projectCards.forEach((card) => {
        const match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('hidden', !match);
        if (match) card.classList.add('visible');
      });
    });
  });

  /* 11. Live Interactive Concept Demos */
  const demoSandboxes = {
    restaurant: {
      title: 'Saffron & Oak — Restaurant Concept Demo',
      tabs: ['Signature Mains', 'Wood-Fired Starters', 'Craft Desserts'],
      items: {
        0: [
          { name: 'Smoked Herb Risotto', desc: 'Wild mushrooms, aged parmesan, truffle oil', price: '₹680' },
          { name: 'Chargrilled Paneer Steak', desc: 'Roasted pepper coulis, garlic confit', price: '₹590' }
        ],
        1: [
          { name: 'Truffle Garlic Flatbread', desc: 'Rosemary sea salt, whipped feta dip', price: '₹360' },
          { name: 'Crispy Lotus Stem', desc: 'Honey chili glaze, toasted sesame', price: '₹390' }
        ],
        2: [
          { name: 'Dark Chocolate Fondant', desc: 'Warm molten center, vanilla bean gelato', price: '₹420' },
          { name: 'Saffron Pistachio Panna Cotta', desc: 'Cardamom reduction, rose petals', price: '₹380' }
        ]
      },
      actionPlaceholder: 'Guest Name',
      actionSelect: ['Table for 2 (7:30 PM)', 'Table for 4 (8:30 PM)', 'Family Booth (9:00 PM)'],
      actionBtn: 'Simulate Table Booking',
      successMsg: (val, slot) => `Demo Confirmed: Reservation simulated for ${val || 'Guest'} — ${slot}.`
    },
    salon: {
      title: 'Aura Studio — Salon & Spa Concept Demo',
      tabs: ['Hair Styling', 'Skin & Glow', 'Spa Rituals'],
      items: {
        0: [
          { name: 'Precision Haircut & Blowout', desc: 'Consultation, wash, botanical conditioning', price: '₹1,200' },
          { name: 'Keratin Smooth Therapy', desc: 'Frizz-control shine treatment', price: '₹3,800' }
        ],
        1: [
          { name: 'Hydra-Radiance Facial', desc: 'Deep hydration & gentle exfoliation', price: '₹2,400' },
          { name: 'Vitamin C Brightening Ritual', desc: 'Antioxidant mask & lymphatic massage', price: '₹2,100' }
        ],
        2: [
          { name: 'Aromatherapy Back & Shoulder', desc: '45-minute essential oil stress relief', price: '₹1,800' },
          { name: 'Botanical Hair & Scalp Spa', desc: 'Steam therapy & nourishing serum', price: '₹1,650' }
        ]
      },
      actionPlaceholder: 'Your Name',
      actionSelect: ['Tomorrow • 11:00 AM', 'Tomorrow • 3:30 PM', 'Saturday • 5:00 PM'],
      actionBtn: 'Simulate Appointment',
      successMsg: (val, slot) => `Demo Confirmed: Salon slot held for ${val || 'Client'} at ${slot}.`
    },
    business: {
      title: 'Vanguard Clinic — Healthcare & Gym Concept Demo',
      tabs: ['Dental & Skin Care', 'Diagnostics & Physio', 'Fitness & Wellness'],
      items: {
        0: [
          { name: 'Laser Teeth Whitening & Checkup', desc: 'Digital scan & pain-free cosmetic session', price: '₹2,500' },
          { name: 'Dermatology Skin Consultation', desc: 'Personalized skin & hair analysis', price: '₹800' }
        ],
        1: [
          { name: 'Sports Physiotherapy Session', desc: '45-min mobility & posture recovery', price: '₹1,100' },
          { name: 'Full Body Preventive Health Panel', desc: 'Same-day digital lab report', price: '₹1,999' }
        ],
        2: [
          { name: 'Personal Transformation Trial', desc: 'Body composition scan + trainer session', price: 'Free Trial' },
          { name: 'Quarterly Strength Membership', desc: 'Full gym access + nutrition guide', price: '₹4,500' }
        ]
      },
      actionPlaceholder: 'Patient / Member Name',
      actionSelect: ['Morning Slot (10:30 AM)', 'Evening Slot (5:30 PM)', 'Weekend Consultation'],
      actionBtn: 'Simulate Appointment',
      successMsg: (val, slot) => `Demo Confirmed: Appointment request logged for ${val || 'Guest'} (${slot}).`
    }
  };

  const demoModal = document.getElementById('demoModal');
  const demoModalTitle = document.getElementById('demoModalTitle');
  const demoStage = document.getElementById('demoStage');
  const demoModalClose = document.getElementById('demoModalClose');
  const demoModalCta = document.getElementById('demoModalCta');

  function renderDemoSandbox(key, activeTabIndex = 0) {
    const data = demoSandboxes[key];
    if (!data || !demoStage) return;
    demoModalTitle.textContent = data.title;
    const tabsHtml = data.tabs.map((t, idx) => `<button type="button" class="sb-tab ${idx === activeTabIndex ? 'active' : ''}" data-sb-tab="${idx}">${t}</button>`).join('');
    const rowsHtml = data.items[activeTabIndex].map((item) => `
      <div class="sb-row">
        <div><strong>${item.name}</strong><small>${item.desc}</small></div>
        <span class="sb-price">${item.price}</span>
      </div>
    `).join('');
    const optionsHtml = data.actionSelect.map((opt) => `<option value="${opt}">${opt}</option>`).join('');

    demoStage.innerHTML = `
      <div class="sandbox-tabs">${tabsHtml}</div>
      <div class="sb-items">${rowsHtml}</div>
      <div class="sb-booking-bar">
        <input type="text" id="sbInput" placeholder="${data.actionPlaceholder}" />
        <select id="sbSelect">${optionsHtml}</select>
        <button type="button" class="sb-action-btn" id="sbSubmitBtn">${data.actionBtn}</button>
      </div>
      <div class="sb-feedback" id="sbFeedback"></div>
    `;

    demoStage.querySelectorAll('.sb-tab').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => renderDemoSandbox(key, Number(tabBtn.getAttribute('data-sb-tab'))));
    });
    const sbSubmitBtn = document.getElementById('sbSubmitBtn');
    if (sbSubmitBtn) {
      sbSubmitBtn.addEventListener('click', () => {
        const val = document.getElementById('sbInput').value.trim();
        const slot = document.getElementById('sbSelect').value;
        document.getElementById('sbFeedback').textContent = data.successMsg(val, slot);
      });
    }
  }

  document.querySelectorAll('.btn-preview-modal[data-demo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      renderDemoSandbox(btn.getAttribute('data-demo'), 0);
      if (demoModal) { demoModal.classList.add('open'); demoModal.setAttribute('aria-hidden', 'false'); }
    });
  });

  function closeDemoModal() {
    if (!demoModal) return;
    demoModal.classList.remove('open');
    demoModal.setAttribute('aria-hidden', 'true');
  }
  if (demoModalClose) demoModalClose.addEventListener('click', closeDemoModal);
  if (demoModalCta) demoModalCta.addEventListener('click', closeDemoModal);
  if (demoModal) demoModal.addEventListener('click', (e) => { if (e.target === demoModal) closeDemoModal(); });

  /* 12. Privacy Policy Modal */
  const privacyModal = document.getElementById('privacyModal');
  const privacyModalBtn = document.getElementById('privacyModalBtn');
  const privacyModalClose = document.getElementById('privacyModalClose');
  if (privacyModalBtn && privacyModal) {
    privacyModalBtn.addEventListener('click', () => {
      privacyModal.classList.add('open');
      privacyModal.setAttribute('aria-hidden', 'false');
    });
  }
  if (privacyModalClose && privacyModal) {
    privacyModalClose.addEventListener('click', () => {
      privacyModal.classList.remove('open');
      privacyModal.setAttribute('aria-hidden', 'true');
    });
  }

  /* 13. Project Scope Builder */
  const estPills = document.querySelectorAll('.est-pill');
  const estCheckboxes = document.querySelectorAll('#estFeaturesGroup input[type="checkbox"]');
  const sumTitle = document.getElementById('sumTitle');
  const sumPages = document.getElementById('sumPages');
  const sumTimeline = document.getElementById('sumTimeline');
  const sumFeatureList = document.getElementById('sumFeatureList');
  const applyScopeBtn = document.getElementById('applyScopeBtn');
  let currentScopeType = 'Landing Page Development';

  function updateScopeSummary() {
    if (!sumFeatureList) return;
    const selected = Array.from(estCheckboxes).filter((cb) => cb.checked).map((cb) => cb.value);
    sumFeatureList.innerHTML = selected.length ? selected.map((i) => `<li>${i}</li>`).join('') : '<li>Core Responsive Foundation</li>';
  }

  estPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      estPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      currentScopeType = pill.getAttribute('data-type');
      if (sumTitle) sumTitle.textContent = currentScopeType;
      if (sumPages) sumPages.textContent = pill.getAttribute('data-pages');
      if (sumTimeline) sumTimeline.textContent = pill.getAttribute('data-timeline');
    });
  });

  estCheckboxes.forEach((cb) => cb.addEventListener('change', updateScopeSummary));
  updateScopeSummary();

  if (applyScopeBtn) {
    applyScopeBtn.addEventListener('click', () => {
      const serviceSelect = document.getElementById('serviceType');
      const detailsBox = document.getElementById('projectDetails');
      const selected = Array.from(estCheckboxes).filter((cb) => cb.checked).map((cb) => cb.value);
      if (serviceSelect) serviceSelect.value = currentScopeType;
      if (detailsBox) {
        detailsBox.value = `Interested in: ${currentScopeType}
Selected Features:
- ${selected.join('
- ')}

Additional notes: `;
      }
      const contactSection = document.getElementById('contact-form');
      if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* 14. Live Contact Form -> Saves to Admin CRM & Opens WhatsApp */
  const inquiryForm = document.getElementById('inquiryForm');
  const formStatus = document.getElementById('formStatus');
  if (inquiryForm && formStatus) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('clientName').value.trim();
      const email = document.getElementById('clientEmail').value.trim();
      const service = document.getElementById('serviceType').value;
      const details = document.getElementById('projectDetails').value.trim();

      if (!name || !email || !details) {
        formStatus.textContent = 'Please complete all required fields (*).';
        formStatus.className = 'form-status error';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.textContent = 'Please enter a valid email address.';
        formStatus.className = 'form-status error';
        return;
      }

      try {
        const existingLeads = JSON.parse(localStorage.getItem('nexbuild_crm_leads') || '[]');
        existingLeads.unshift({
          id: 'LD-' + Date.now().toString().slice(-5),
          name: name,
          business: name + ' (Web Inquiry)',
          niche: 'Local Business',
          city: 'India',
          phone: '',
          email: email,
          service: service,
          stage: 'New Lead',
          value: 15000,
          paid: 0,
          deadline: new Date(Date.now() + 10 * 86400000).toISOString().split('T')[0],
          notes: details,
          createdAt: new Date().toISOString().split('T')[0]
        });
        localStorage.setItem('nexbuild_crm_leads', JSON.stringify(existingLeads));
      } catch (err) {}

      const messageText = `Hi NEXBUILD, I'm ${name} (${email}).
Service: ${service}

Details:
${details}`;
      const waUrl = `https://wa.me/919581458968?text=${encodeURIComponent(messageText)}`;

      formStatus.innerHTML = `Thank you, ${name}! Opening WhatsApp chat with your details... <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="color:#38BDF8;text-decoration:underline;">Tap here if it didn't open</a>.`;
      formStatus.className = 'form-status success';

      window.open(waUrl, '_blank', 'noopener,noreferrer');
      inquiryForm.reset();
    });
  }

  const yearSpan = document.getElementById('currentYear');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initNexbuildV13);
} else {
  initNexbuildV13();
}
