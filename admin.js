/* ==================== NEXBUILD AGENCY OS ENGINE ==================== */

document.addEventListener('DOMContentLoaded', () => {
  const PIN_KEY = 'nexbuild_admin_pin';
  const DATA_KEY = 'nexbuild_crm_leads';
  const SPRINT_KEY = 'nexbuild_daily_sprint';

  if (!localStorage.getItem(PIN_KEY)) {
    localStorage.setItem(PIN_KEY, '2026');
  }

  /* 1. Auth Gate */
  const authGate = document.getElementById('authGate');
  const appShell = document.getElementById('appShell');
  const loginForm = document.getElementById('loginForm');
  const authError = document.getElementById('authError');
  const lockAppBtn = document.getElementById('lockAppBtn');

  function unlockDashboard() {
    authGate.hidden = true;
    appShell.hidden = false;
    sessionStorage.setItem('nexbuild_admin_unlocked', '1');
    renderAll();
  }

  if (sessionStorage.getItem('nexbuild_admin_unlocked') === '1') {
    unlockDashboard();
  }

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const entered = document.getElementById('adminPassInput').value.trim();
      if (entered === localStorage.getItem(PIN_KEY)) {
        authError.textContent = '';
        unlockDashboard();
      } else {
        authError.textContent = 'Incorrect PIN. Default PIN is 2026.';
      }
    });
  }

  if (lockAppBtn) {
    lockAppBtn.addEventListener('click', () => {
      sessionStorage.removeItem('nexbuild_admin_unlocked');
      location.reload();
    });
  }

  /* 2. Seed Initial Sample Agency Records (Only on first open if empty) */
  function getProjects() {
    const raw = localStorage.getItem(DATA_KEY);
    if (raw) {
      try { return JSON.parse(raw); } catch (e) {}
    }
    const starter = [
      {
        id: 'NB-100',
        name: 'Aniq Salon Team',
        business: 'Aniq Salon Gajuwaka',
        niche: 'Salon / Spa',
        city: 'Gajuwaka, Visakhapatnam',
        phone: '',
        email: '',
        service: 'Business Website Development',
        stage: 'Launched',
        value: 15000,
        paid: 15000,
        deadline: '2026-11-15',
        liveUrl: 'https://aniqgajuwaka.pythonanywhere.com/',
        notes: 'Flagship live salon website deployed for Aniq Salon in Gajuwaka, Visakhapatnam. Use as live proof when pitching salons & spas!'
      },
      {
        id: 'NB-101',
        name: 'Dr. Ananya Rao',
        business: 'Coastal Smile Dental Clinic',
        niche: 'Clinic / Healthcare',
        city: 'Visakhapatnam',
        phone: '919848012345',
        email: 'coastalsmile@example.com',
        service: 'Business Website Development',
        stage: 'In Progress',
        value: 18000,
        paid: 9000,
        deadline: new Date(Date.now() + 5 * 86400000).toISOString().split('T')[0],
        liveUrl: '',
        notes: '5-page clinic site, WhatsApp booking button, Google Map embed & MedicalClinic schema.'
      },
      {
        id: 'NB-102',
        name: 'Vikram Mehta',
        business: 'Aura Luxe Salon & Spa',
        niche: 'Salon / Spa',
        city: 'Bandra, Mumbai',
        phone: '919820054321',
        email: 'auraluxe@example.com',
        service: 'Website Redesign',
        stage: 'Audit Sent',
        value: 22000,
        paid: 0,
        deadline: new Date(Date.now() + 12 * 86400000).toISOString().split('T')[0],
        liveUrl: '',
        notes: 'Sent 7-point audit report (scored 41%). Follow up on WhatsApp for 50% advance.'
      },
      {
        id: 'NB-103',
        name: 'Karthik Reddy',
        business: 'IronPulse Fitness Studio',
        niche: 'Gym / Fitness',
        city: 'Visakhapatnam',
        phone: '919908067890',
        email: 'ironpulse@example.com',
        service: 'Landing Page Development',
        stage: 'Launched',
        value: 10000,
        paid: 10000,
        deadline: new Date().toISOString().split('T')[0],
        liveUrl: 'https://vercel.com',
        notes: 'Trial pass landing page launched. Request Google Business Profile review.'
      }
    ];
    localStorage.setItem(DATA_KEY, JSON.stringify(starter));
    return starter;
  }

  function saveProjects(list) {
    localStorage.setItem(DATA_KEY, JSON.stringify(list));
  }

  /* 3. Navigation & Mobile Sidebar */
  const sidebar = document.getElementById('sidebar');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const sidebarClose = document.getElementById('sidebarClose');
  const navTabs = document.querySelectorAll('.nav-tab');
  const views = document.querySelectorAll('.view-section');
  const viewTitle = document.getElementById('viewTitle');

  function switchView(viewName) {
    navTabs.forEach((t) => t.classList.toggle('active', t.getAttribute('data-view') === viewName));
    views.forEach((v) => v.classList.toggle('active', v.id === `view-${viewName}`));
    const activeBtn = document.querySelector(`.nav-tab[data-view="${viewName}"]`);
    if (activeBtn && viewTitle) viewTitle.textContent = activeBtn.textContent.replace(/^[^\w]+/, '').trim();
    if (sidebar) sidebar.classList.remove('open');
  }

  navTabs.forEach((tab) => {
    tab.addEventListener('click', () => switchView(tab.getAttribute('data-view')));
  });

  document.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.getAttribute('data-jump')));
  });

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', () => sidebar.classList.add('open'));
  if (sidebarClose) sidebarClose.addEventListener('click', () => sidebar.classList.remove('open'));

  const todayDateLabel = document.getElementById('todayDateLabel');
  if (todayDateLabel) {
    todayDateLabel.textContent = `NEXBUILD Visakhapatnam • ${new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}`;
  }

  /* 4. Format INR Helper */
  function formatINR(num) {
    return '₹' + Number(num || 0).toLocaleString('en-IN');
  }

  function stageClass(stage) {
    if (stage === 'New Lead') return 'st-new';
    if (stage === 'Audit Sent') return 'st-audit';
    if (stage === 'In Progress') return 'st-progress';
    if (stage === 'Review / QA') return 'st-qa';
    return 'st-launched';
  }

  /* 5. Render KPIs, Overview Table, Pipeline Cards & Finance Table */
  function renderAll() {
    const projects = getProjects();

    // KPIs
    const activeCount = projects.filter((p) => p.stage !== 'Launched').length;
    const newLeads = projects.filter((p) => p.stage === 'New Lead' || p.stage === 'Audit Sent').length;
    const totalQuote = projects.reduce((acc, p) => acc + Number(p.value || 0), 0);
    const totalPaid = projects.reduce((acc, p) => acc + Number(p.paid || 0), 0);
    const totalDue = Math.max(totalQuote - totalPaid, 0);

    document.getElementById('kpiActiveCount').textContent = activeCount;
    document.getElementById('kpiLeadsCount').textContent = `${newLeads} Leads / Audits Open`;
    document.getElementById('kpiPipelineValue').textContent = formatINR(totalQuote);
    document.getElementById('kpiCollectedValue').textContent = formatINR(totalPaid);
    document.getElementById('kpiPendingValue').textContent = formatINR(totalDue);

    // Overview Table
    const overviewBody = document.getElementById('overviewWorkTable');
    if (overviewBody) {
      overviewBody.innerHTML = projects.slice(0, 6).map((p) => `
        <tr>
          <td><strong>${p.business}</strong><br><small style="color:var(--muted)">${p.name} • ${p.city}</small></td>
          <td>${p.niche}</td>
          <td><span class="stage-tag ${stageClass(p.stage)}">${p.stage}</span></td>
          <td>${p.deadline || '—'}</td>
          <td>
            <button type="button" class="mini-act" onclick="window.editNexProject('${p.id}')">Edit</button>
          </td>
        </tr>
      `).join('');
    }

    // Pipeline Board
    renderPipelineBoard();

    // Finance Table
    const financeBody = document.getElementById('financeTableBody');
    if (financeBody) {
      financeBody.innerHTML = projects.map((p) => {
        const due = Math.max(Number(p.value || 0) - Number(p.paid || 0), 0);
        const statusBadge = due === 0 && p.value > 0
          ? '<span class="stage-tag st-launched">Paid in Full</span>'
          : (p.paid > 0 ? '<span class="stage-tag st-progress">Partial Paid</span>' : '<span class="stage-tag st-new">Unpaid</span>');
        return `
          <tr>
            <td>${p.id}</td>
            <td><strong>${p.business}</strong><br><small style="color:var(--muted)">${p.service}</small></td>
            <td>${formatINR(p.value)}</td>
            <td style="color:var(--emerald);font-weight:700">${formatINR(p.paid)}</td>
            <td style="color:var(--amber);font-weight:700">${formatINR(due)}</td>
            <td>${statusBadge}</td>
            <td style="display:flex;gap:0.4rem;flex-wrap:wrap;">
              <button type="button" class="mini-act" onclick="window.addPayment('${p.id}', 5000)">+ ₹5k</button>
              <button type="button" class="mini-act wa" onclick="window.openNexInvoice('${p.id}')">🧾 PDF Quote</button>
              <button type="button" class="mini-act" onclick="window.editNexProject('${p.id}')">Edit</button>
            </td>
          </tr>
        `;
      }).join('');
    }
  }

  function renderPipelineBoard() {
    const board = document.getElementById('projectsBoard');
    if (!board) return;
    const query = (document.getElementById('searchClientInput')?.value || '').toLowerCase();
    const stageFilter = document.getElementById('filterStageSelect')?.value || 'ALL';
    const nicheFilter = document.getElementById('filterNicheSelect')?.value || 'ALL';

    const filtered = getProjects().filter((p) => {
      const textMatch = `${p.name} ${p.business} ${p.city} ${p.service}`.toLowerCase().includes(query);
      const stageMatch = stageFilter === 'ALL' || p.stage === stageFilter;
      const nicheMatch = nicheFilter === 'ALL' || p.niche === nicheFilter;
      return textMatch && stageMatch && nicheMatch;
    });

    if (filtered.length === 0) {
      board.innerHTML = '<div class="panel-card" style="grid-column:1/-1;text-align:center;">No matching client records found. Click "+ Add Client / Project" to create one.</div>';
      return;
    }

    board.innerHTML = filtered.map((p) => {
      const due = Math.max(Number(p.value || 0) - Number(p.paid || 0), 0);
      const cleanPhone = (p.phone || '').replace(/\D/g, '');
      const waLink = cleanPhone
        ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(`Hi ${p.name}, sharing an update from NEXBUILD regarding ${p.business}'s website.`)}`
        : '#';
      return `
        <article class="proj-card">
          <div class="proj-top">
            <div>
              <span class="proj-id">${p.id} • ${p.niche}</span>
              <h4>${p.business}</h4>
            </div>
            <span class="stage-tag ${stageClass(p.stage)}">${p.stage}</span>
          </div>
          <div class="proj-meta">👤 ${p.name} • 📍 ${p.city} • 📅 ${p.deadline || 'No date'}</div>
          <div class="proj-notes">${p.notes || p.service}</div>
          <div class="proj-finance-strip">
            <span>Quote: <strong>${formatINR(p.value)}</strong></span>
            <span>Paid: <strong style="color:var(--emerald)">${formatINR(p.paid)}</strong></span>
            <span>Due: <strong style="color:var(--amber)">${formatINR(due)}</strong></span>
          </div>
          <div class="proj-actions">
            <button type="button" class="mini-act" onclick="window.editNexProject('${p.id}')">✏️ Edit</button>
            ${cleanPhone ? `<a href="${waLink}" target="_blank" rel="noopener noreferrer" class="mini-act wa">💬 WhatsApp</a>` : ''}
            <button type="button" class="mini-act del" onclick="window.deleteNexProject('${p.id}')" title="Delete">🗑️</button>
          </div>
        </article>
      `;
    }).join('');
  }

  ['searchClientInput', 'filterStageSelect', 'filterNicheSelect'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', renderPipelineBoard);
    if (el) el.addEventListener('change', renderPipelineBoard);
  });

  /* 6. Add / Edit / Delete Project Modal */
  const projectModal = document.getElementById('projectModal');
  const projectForm = document.getElementById('projectForm');
  const openNewProjectModalBtn = document.getElementById('openNewProjectModalBtn');
  const closeProjectModal = document.getElementById('closeProjectModal');
  const cancelProjectModal = document.getElementById('cancelProjectModal');

  function openModalForNew() {
    projectForm.reset();
    document.getElementById('editProjectId').value = '';
    document.getElementById('projectModalHeading').textContent = 'Add New Client / Project';
    document.getElementById('pDeadline').value = new Date(Date.now() + 10 * 86400000).toISOString().split('T')[0];
    projectModal.classList.add('open');
  }

  function closeModal() {
    projectModal.classList.remove('open');
  }

  if (openNewProjectModalBtn) openNewProjectModalBtn.addEventListener('click', openModalForNew);
  if (closeProjectModal) closeProjectModal.addEventListener('click', closeModal);
  if (cancelProjectModal) cancelProjectModal.addEventListener('click', closeModal);

  window.editNexProject = function (id) {
    const proj = getProjects().find((p) => p.id === id);
    if (!proj) return;
    document.getElementById('editProjectId').value = proj.id;
    document.getElementById('projectModalHeading').textContent = `Edit ${proj.business} (${proj.id})`;
    document.getElementById('pClientName').value = proj.name || '';
    document.getElementById('pBusinessName').value = proj.business || '';
    document.getElementById('pNiche').value = proj.niche || 'Local Business';
    document.getElementById('pCity').value = proj.city || '';
    document.getElementById('pPhone').value = proj.phone || '';
    document.getElementById('pEmail').value = proj.email || '';
    document.getElementById('pService').value = proj.service || 'Business Website Development';
    document.getElementById('pStage').value = proj.stage || 'New Lead';
    document.getElementById('pValue').value = proj.value || 0;
    document.getElementById('pPaid').value = proj.paid || 0;
    document.getElementById('pDeadline').value = proj.deadline || '';
    document.getElementById('pLiveUrl').value = proj.liveUrl || '';
    document.getElementById('pNotes').value = proj.notes || '';
    projectModal.classList.add('open');
  };

  window.deleteNexProject = function (id) {
    if (!confirm('Remove this client record from your tracker?')) return;
    const updated = getProjects().filter((p) => p.id !== id);
    saveProjects(updated);
    renderAll();
  };

  window.addPayment = function (id, amount) {
    const list = getProjects();
    const item = list.find((p) => p.id === id);
    if (!item) return;
    item.paid = Math.min(Number(item.paid || 0) + amount, Number(item.value || 0));
    saveProjects(list);
    renderAll();
  };

  if (projectForm) {
    projectForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const list = getProjects();
      const editId = document.getElementById('editProjectId').value;
      const record = {
        id: editId || 'NB-' + Math.floor(100 + Math.random() * 900),
        name: document.getElementById('pClientName').value.trim(),
        business: document.getElementById('pBusinessName').value.trim(),
        niche: document.getElementById('pNiche').value,
        city: document.getElementById('pCity').value.trim(),
        phone: document.getElementById('pPhone').value.trim(),
        email: document.getElementById('pEmail').value.trim(),
        service: document.getElementById('pService').value,
        stage: document.getElementById('pStage').value,
        value: Number(document.getElementById('pValue').value || 0),
        paid: Number(document.getElementById('pPaid').value || 0),
        deadline: document.getElementById('pDeadline').value,
        liveUrl: document.getElementById('pLiveUrl').value.trim(),
        notes: document.getElementById('pNotes').value.trim()
      };

      if (editId) {
        const idx = list.findIndex((p) => p.id === editId);
        if (idx !== -1) list[idx] = record;
      } else {
        list.unshift(record);
      }
      saveProjects(list);
      closeModal();
      renderAll();
    });
  }

  /* 7. Daily Agency Sprint Checklist */
  const sprintCheckboxes = document.querySelectorAll('#dailySprintList input[type="checkbox"]');
  const sprintBadge = document.getElementById('sprintProgressBadge');

  function updateSprint() {
    const saved = JSON.parse(localStorage.getItem(SPRINT_KEY) || '{}');
    let doneCount = 0;
    sprintCheckboxes.forEach((cb) => {
      const idx = cb.getAttribute('data-sprint');
      cb.checked = Boolean(saved[idx]);
      cb.closest('.sprint-item').classList.toggle('done', cb.checked);
      if (cb.checked) doneCount++;
    });
    if (sprintBadge) sprintBadge.textContent = `${doneCount}/${sprintCheckboxes.length}`;
  }

  sprintCheckboxes.forEach((cb) => {
    cb.addEventListener('change', () => {
      const saved = JSON.parse(localStorage.getItem(SPRINT_KEY) || '{}');
      saved[cb.getAttribute('data-sprint')] = cb.checked;
      localStorage.setItem(SPRINT_KEY, JSON.stringify(saved));
      updateSprint();
    });
  });
  updateSprint();

  /* 8. WhatsApp Pitch & Quote Generator */
  const pitchClientName = document.getElementById('pitchClientName');
  const pitchCity = document.getElementById('pitchCity');
  const pitchTemplateType = document.getElementById('pitchTemplateType');
  const pitchOutput = document.getElementById('pitchOutput');
  const copyPitchBtn = document.getElementById('copyPitchBtn');
  const sendPitchWaBtn = document.getElementById('sendPitchWaBtn');
  const pitchToast = document.getElementById('pitchToast');

  function generatePitchText() {
    if (!pitchOutput) return;
    const biz = (pitchClientName?.value || '').trim() || '[Business Name]';
    const city = (pitchCity?.value || '').trim() || 'Visakhapatnam';
    const type = pitchTemplateType?.value || 'audit';

    const templates = {
      audit: `Hi ${biz} team! 👋

I recently checked your online presence in ${city} and noticed a few quick wins that could help you get more local customer calls and WhatsApp bookings.

At NEXBUILD, we build fast, mobile-first websites with Google Maps & Local SEO for clinics, salons, restaurants, and gyms (like Aniq Salon in Gajuwaka: https://aniqgajuwaka.pythonanywhere.com/).

Would you like me to share a free 3-point website & Google Maps audit for ${biz}? No obligation at all.`,
      quote: `Hi ${biz}, thank you for connecting with NEXBUILD! 🚀

Here is your custom website summary:
• Scope: Mobile-first responsive website + WhatsApp click-to-chat booking + Local SEO setup (${city})
• Speed Target: Under 3 seconds on 4G/5G mobile
• Timeline: 7–10 working days

Let me know once you're ready to kick off with the 50% project advance!`,
      advance: `Hi ${biz}, hope you're having a great day! ✨

We have your website layout structure ready to start building. Once the 50% advance milestone is confirmed, we will share your first live preview link within 48 hours.

Feel free to message here if you have any questions! — NEXBUILD`,
      launch: `Congratulations ${biz}! 🎉 Your new NEXBUILD website is officially live, mobile-tested, and indexed for local searches in ${city}.

If you're happy with the experience, we'd love a quick review so more local businesses can discover our work. Wishing you many new bookings!`
    };
    pitchOutput.value = templates[type];
  }

  [pitchClientName, pitchCity, pitchTemplateType].forEach((el) => {
    if (el) el.addEventListener('input', generatePitchText);
    if (el) el.addEventListener('change', generatePitchText);
  });
  generatePitchText();

  if (copyPitchBtn) {
    copyPitchBtn.addEventListener('click', () => {
      navigator.clipboard?.writeText(pitchOutput.value);
      if (pitchToast) pitchToast.textContent = '✓ Message copied to clipboard!';
    });
  }

  if (sendPitchWaBtn) {
    sendPitchWaBtn.addEventListener('click', () => {
      const phone = (document.getElementById('pitchPhone')?.value || '').replace(/\D/g, '');
      const text = encodeURIComponent(pitchOutput.value);
      const url = phone ? `https://wa.me/${phone}?text=${text}` : `https://wa.me/?text=${text}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  /* 9. Backup Export / Import & Change PIN */
  const exportDataBtn = document.getElementById('exportDataBtn');
  const importDataInput = document.getElementById('importDataInput');
  const resetDemoDataBtn = document.getElementById('resetDemoDataBtn');
  const changePinForm = document.getElementById('changePinForm');

  if (exportDataBtn) {
    exportDataBtn.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(getProjects(), null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `nexbuild-agency-backup-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
    });
  }

  if (importDataInput) {
    importDataInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (Array.isArray(parsed)) {
            saveProjects(parsed);
            renderAll();
            alert('Backup restored successfully!');
          }
        } catch (err) {
          alert('Invalid JSON backup file.');
        }
      };
      reader.readAsText(file);
    });
  }

  if (resetDemoDataBtn) {
    resetDemoDataBtn.addEventListener('click', () => {
      if (!confirm('Reset tracker to the 3 starter sample records?')) return;
      localStorage.removeItem(DATA_KEY);
      renderAll();
    });
  }

  if (changePinForm) {
    changePinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const newPin = document.getElementById('newPinInput').value.trim();
      if (newPin.length >= 4) {
        localStorage.setItem(PIN_KEY, newPin);
        document.getElementById('pinToast').textContent = '✓ Admin PIN updated successfully!';
        changePinForm.reset();
      }
    });
  }

  /* 10. One-Click Branded Quote / Invoice PDF Generator */
  const invoiceModal = document.getElementById('invoiceModal');
  const invoicePaperBody = document.getElementById('invoicePaperBody');
  const closeInvoiceModal = document.getElementById('closeInvoiceModal');
  if (closeInvoiceModal && invoiceModal) {
    closeInvoiceModal.addEventListener('click', () => invoiceModal.classList.remove('open'));
  }

  window.openNexInvoice = function (id) {
    const p = getProjects().find((item) => item.id === id);
    if (!p || !invoicePaperBody || !invoiceModal) return;
    const due = Math.max(Number(p.value || 0) - Number(p.paid || 0), 0);
    const docType = p.paid > 0 ? 'TAX / MILESTONE INVOICE' : 'PROJECT PROPOSAL & QUOTE';

    invoicePaperBody.innerHTML = `
      <div class="inv-top">
        <div>
          <div class="inv-brand">NEXBUILD<span>.</span></div>
          <p style="font-size:0.82rem;color:#475569;">Web Development &amp; Local SEO Studio<br>Visakhapatnam, Andhra Pradesh, India<br>WhatsApp: +91 95814 58968 • hellonexbuild@gmail.com</p>
        </div>
        <div style="text-align:right;">
          <strong style="color:#2563EB;font-size:0.85rem;">${docType}</strong>
          <p style="font-size:0.85rem;color:#334155;margin-top:0.25rem;">Ref: <strong>${p.id}</strong><br>Date: ${new Date().toLocaleDateString('en-IN')}<br>Target Delivery: ${p.deadline || '7–14 Days'}</p>
        </div>
      </div>
      <div style="margin-bottom:1rem;font-size:0.9rem;">
        <strong>Prepared For:</strong> ${p.name} — <strong>${p.business}</strong> (${p.city})<br>
        <span style="color:#475569;">Category: ${p.niche} ${p.phone ? '• Phone: ' + p.phone : ''}</span>
      </div>
      <table class="inv-table">
        <thead>
          <tr><th>Service &amp; Scope Description</th><th style="text-align:right;">Amount (INR)</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>${p.service}</strong><br><span style="color:#475569;font-size:0.84rem;">${p.notes || 'Custom mobile-first responsive website, WhatsApp click-to-chat integration, Google Maps & Local SEO setup.'}</span></td>
            <td style="text-align:right;font-weight:700;">${formatINR(p.value)}</td>
          </tr>
        </tbody>
      </table>
      <div class="inv-totals">
        <div>Total Project Value: <strong>${formatINR(p.value)}</strong></div>
        <div style="color:#059669;">Advance / Paid Amount: <strong>${formatINR(p.paid)}</strong></div>
        <div style="font-size:1.1rem;color:#101827;border-top:1px solid #CBD5E1;padding-top:0.4rem;">Balance Due: <strong>${formatINR(due)}</strong></div>
      </div>
      <p style="margin-top:1.5rem;font-size:0.78rem;color:#64748B;border-top:1px dashed #CBD5E1;padding-top:0.75rem;">
        Thank you for choosing NEXBUILD ("Building What's Next"). For instant confirmation or UPI/Bank details, message +91 95814 58968 on WhatsApp.
      </p>
    `;
    invoiceModal.classList.add('open');
  };
});