// Animated Vector Edition — "Sholatku, Kewajibanku!"
// Zero emojis · SVG Icons · Choreographed spring motion & sparkle bursts
(() => {
  const TOTAL_SLIDES = APP_DATA.slides.length;
  let currentSlide = 0;
  const visited = new Set([0]);
  const awardedKeys = new Set();
  let stars = 0;

  let activeTimeIdx = 0;
  const todayChecked = new Set();
  let activeWudhuIdx = 0;
  const wudhuDone = new Set([0]);
  let activeSrbTab = 'syarat';
  let activePoseIdx = 0;
  let poseTimer = null;
  let jamakChoice = 'dzuhur-ashar';
  let qasharChoice = 'dzuhur';

  let orderMode = 'puzzle';
  let orderPool = [];
  let orderProgress = 0;
  let quickIdx = 0;
  let quickFeedback = null;

  let sortRoundIdx = 0;
  let sortItemIdx = 0;
  let sortScore = 0;
  let sortFeedback = null;
  let sortDone = false;

  let quizMode = 'practice';
  let quizIdx = 0;
  let quizAnswers = [];
  let quizLocked = false;
  let quizFinished = false;
  let savedScores = loadSavedScores();

  // Detective Game (Slide 14 — funny interactive courtroom game)
  let detIdx = 0;
  let detCorrect = 0;
  let detPicked = null; // null | 'sah' | 'batal'
  let detDone = false;

  function ico(name, size = 18, cls = '') {
    return Icons.svg(name, size, cls);
  }

  // Hydrate all static [data-ico] elements in HTML
  function hydrateStaticIcons() {
    document.querySelectorAll('[data-ico]').forEach(el => {
      const name = el.dataset.ico;
      const size = Number(el.dataset.size) || 18;
      if (name === 'circle') {
        el.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="2.2"/></svg>`;
      } else {
        el.innerHTML = ico(name, size);
      }
    });
  }

  function loadSavedScores() {
    try {
      const raw = localStorage.getItem('sholatku_sd_scores_v1');
      return raw ? JSON.parse(raw) : { pre: null, post: null };
    } catch {
      return { pre: null, post: null };
    }
  }

  function persistScores() {
    try { localStorage.setItem('sholatku_sd_scores_v1', JSON.stringify(savedScores)); } catch {}
  }

  function addStars(amount, key, originEl = null) {
    if (key && awardedKeys.has(key)) return;
    if (key) awardedKeys.add(key);
    stars += amount;
    const pill = document.getElementById('star-pill');
    document.getElementById('star-count').textContent = stars;
    pill.classList.remove('bump');
    void pill.offsetWidth;
    pill.classList.add('bump');
    const certStars = document.getElementById('cert-stars');
    if (certStars) certStars.textContent = `${stars} Bintang`;
    SoundFX.star();
    if (originEl) burstAtElement(originEl);
  }

  // ================= CONFETTI & SPARKLE BURST =================
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let rafId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function drawStar(c, x, y, r, color) {
    c.save();
    c.translate(x, y);
    c.fillStyle = color;
    c.beginPath();
    for (let i = 0; i < 4; i++) {
      c.rotate(Math.PI / 2);
      c.lineTo(0, -r);
      c.quadraticCurveTo(r * 0.25, -r * 0.25, r, 0);
    }
    c.closePath();
    c.fill();
    c.restore();
  }

  function burstAtElement(el) {
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const colors = ['#0f8b6d', '#14b8a6', '#f59e0b', '#fbbf24'];
    for (let i = 0; i < 14; i++) {
      const ang = (Math.PI * 2 * i) / 14 + Math.random() * 0.3;
      const spd = 2.5 + Math.random() * 4.5;
      particles.push({
        kind: 'star', x: cx, y: cy, r: 6 + Math.random() * 5,
        vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 1.5,
        rot: 0, vrot: 0.15, color: colors[i % colors.length], life: 1, decay: 0.032
      });
    }
    if (!rafId) animateConfetti();
  }

  function launchConfetti(count = 75) {
    const colors = ['#0f8b6d', '#14b8a6', '#0a634d', '#f59e0b', '#fbbf24', '#b45309'];
    for (let i = 0; i < count; i++) {
      particles.push({
        kind: i % 5 === 0 ? 'star' : 'rect',
        x: Math.random() * canvas.width, y: -15 - Math.random() * 70,
        w: 8 + Math.random() * 7, h: 5 + Math.random() * 6, r: 7 + Math.random() * 4,
        vx: (Math.random() - 0.5) * 5, vy: 3 + Math.random() * 4.5,
        rot: Math.random() * Math.PI * 2, vrot: (Math.random() - 0.5) * 0.25,
        color: colors[i % colors.length], life: 1, decay: 0.015
      });
    }
    if (!rafId) animateConfetti();
  }

  function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter(p => p.y < canvas.height + 50 && p.life > 0.03);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      p.vy += p.kind === 'star' ? 0.12 : 0.04;
      if (p.kind === 'star' || p.y > canvas.height * 0.7) p.life -= p.decay;
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      if (p.kind === 'star') {
        drawStar(ctx, p.x, p.y, p.r, p.color);
      } else {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }
      ctx.restore();
    }
    if (particles.length > 0) rafId = requestAnimationFrame(animateConfetti);
    else { rafId = null; ctx.clearRect(0, 0, canvas.width, canvas.height); }
  }

  function animateNumber(el, to, suffix = '') {
    const start = performance.now();
    const dur = 650;
    function tick(now) {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = `${Math.round(to * eased)}${suffix}`;
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // ================= NAVIGATION =================
  function goToSlide(idx, playSound = true) {
    if (idx < 0 || idx >= TOTAL_SLIDES) return;
    stopPoseDemo();
    currentSlide = idx;
    visited.add(idx);

    document.querySelectorAll('.slide').forEach((el, i) => {
      el.classList.remove('active');
      if (i === idx) {
        void el.offsetWidth; // restart stagger animations cleanly
        el.classList.add('active');
        el.scrollTop = 0;
      }
    });

    updateChrome();
    if (idx === 1) renderMenu();
    if (idx === 13) renderDetectiveGame();
    if (playSound) SoundFX.nav();
  }

  function updateChrome() {
    const pct = ((currentSlide + 1) / TOTAL_SLIDES) * 100;
    document.getElementById('progress-fill').style.width = `${pct}%`;
    document.getElementById('progress-label').textContent = `${currentSlide + 1} / ${TOTAL_SLIDES} · ${APP_DATA.slides[currentSlide].label}`;

    document.getElementById('btn-prev').disabled = currentSlide === 0;
    const nextBtn = document.getElementById('btn-next');
    nextBtn.innerHTML = currentSlide === TOTAL_SLIDES - 1
      ? `${ico('home', 18)} Beranda`
      : `Lanjut ${ico('next', 18)}`;

    const dotsWrap = document.getElementById('dot-strip');
    dotsWrap.innerHTML = APP_DATA.slides.map((s, i) => `
      <button class="slide-dot ${i === currentSlide ? 'active' : ''} ${visited.has(i) ? 'visited' : ''}"
        title="${i + 1}. ${s.label}" data-slide="${i}"></button>
    `).join('');
    dotsWrap.querySelectorAll('.slide-dot').forEach(btn => {
      btn.addEventListener('click', () => goToSlide(Number(btn.dataset.slide)));
    });

    document.getElementById('tip-text').textContent = APP_DATA.slides[currentSlide].tip;
    document.getElementById('tip-slide-name').textContent = `Slide ${currentSlide + 1}`;
  }

  // ================= SLIDE 2: MENU =================
  function renderMenu() {
    const grid = document.getElementById('menu-grid');
    grid.innerHTML = APP_DATA.menuItems.map(item => `
      <button class="menu-card mc-${item.color}" data-goto="${item.slide}">
        <div class="m-top">
          <span class="ico-badge ${item.color}">${ico(item.icon, 24)}</span>
          <span class="m-badge">${item.badge}</span>
        </div>
        <span class="m-title">${item.title}</span>
        <span class="m-desc">${item.desc}</span>
        ${visited.has(item.slide) ? `<span class="m-done">${ico('check', 14)}</span>` : ''}
      </button>
    `).join('');
    grid.querySelectorAll('.menu-card').forEach(btn => {
      btn.addEventListener('click', () => goToSlide(Number(btn.dataset.goto)));
    });
  }

  // ================= SLIDE 3: KENALAN =================
  function initKenalan() {
    const wrap = document.getElementById('kenalan-cards');
    wrap.innerHTML = APP_DATA.kenalanCards.map((c, i) => `
      <div class="story-card" data-idx="${i}">
        <div class="s-top">
          <span class="ico-badge ${i === 1 ? 'amber' : i === 2 ? 'sky' : 'emerald'}">${ico(c.icon, 24)}</span>
          <span class="s-tag">${c.tag}</span>
        </div>
        <h3>${c.title}</h3>
        <p>${c.front}</p>
        <div class="story-detail">${ico('sparkle', 16)} ${c.detail}</div>
      </div>
    `).join('');
    wrap.querySelectorAll('.story-card').forEach(card => {
      card.addEventListener('click', () => {
        card.classList.toggle('open');
        SoundFX.pop();
        addStars(1, `kenalan-${card.dataset.idx}`, card);
      });
    });

    document.getElementById('sumber-grid').innerHTML = APP_DATA.sumberHukum.map(s => `
      <div class="sumber-chip">
        <span class="ico-badge sm">${ico(s.icon, 18)}</span>
        <div><strong>${s.name}</strong><small>${s.desc}</small></div>
      </div>
    `).join('');

    const pillsWrap = document.getElementById('dalil-pills');
    const out = document.getElementById('dalil-output');
    pillsWrap.innerHTML = APP_DATA.dalilList.map((d, i) => `
      <button class="dalil-pill ${i === 0 ? 'active' : ''}" data-i="${i}">${d.ref}</button>
    `).join('');
    out.innerHTML = `<strong>${APP_DATA.dalilList[0].ref}:</strong> ${APP_DATA.dalilList[0].text}`;

    pillsWrap.querySelectorAll('.dalil-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.i);
        pillsWrap.querySelectorAll('.dalil-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        out.innerHTML = `<strong>${APP_DATA.dalilList[i].ref}:</strong> ${APP_DATA.dalilList[i].text}`;
        SoundFX.pop();
      });
    });
  }

  // ================= SLIDE 4: HUKUM =================
  function initHukum() {
    document.getElementById('hukum-grid').innerHTML = APP_DATA.hukumTiers.map(t => `
      <div class="hukum-card ${t.color}">
        <span class="ico-badge ${t.color}">${ico(t.icon, 24)}</span>
        <h3>${t.name}</h3>
        <div class="hk-short">${t.short}</div>
        <p>${t.meaning}</p>
        <div class="example-tags">${t.examples.map(e => `<span class="ex-tag">${e}</span>`).join('')}</div>
        ${t.note ? `<div class="hk-note">${t.note}</div>` : ''}
      </div>
    `).join('');

    const miniWrap = document.getElementById('mini-hukum-grid');
    miniWrap.innerHTML = APP_DATA.miniHukumChecks.map((m, i) => `
      <button class="mini-check-item" data-i="${i}">
        <div class="prompt">${m.prompt}</div>
        <span class="ans">${ico('search', 14)} Buka</span>
      </button>
    `).join('');
    miniWrap.querySelectorAll('.mini-check-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.i);
        btn.classList.add('revealed');
        btn.querySelector('.ans').innerHTML = `${ico('check', 14)} ${APP_DATA.miniHukumChecks[i].label}`;
        SoundFX.correct();
        addStars(1, `hukum-mini-${i}`, btn);
      });
    });
  }

  // ================= SLIDE 5: 5 WAKTU =================
  function renderTimes() {
    const t = APP_DATA.prayerTimes[activeTimeIdx];
    const marker = document.getElementById('sky-marker');
    marker.style.left = `${t.pos}%`;
    marker.innerHTML = `${ico(t.icon, 19)} ${t.name} · ${t.rakaat} rakaat`;

    const grid = document.getElementById('times-grid');
    grid.innerHTML = APP_DATA.prayerTimes.map((pt, i) => `
      <button class="time-card ${i === activeTimeIdx ? 'active' : ''}" data-i="${i}">
        <span class="ico-badge ${i % 2 === 0 ? 'emerald' : 'amber'}">${ico(pt.icon, 24)}</span>
        <span class="t-name">${pt.name}</span>
        <span class="t-rakaat">${pt.rakaat} Rakaat</span>
        <span class="t-time">${pt.approx}</span>
        <span class="t-check" data-chk="${i}">${todayChecked.has(i) ? `${ico('checkCircle', 15)} Sudah` : 'Tandai'}</span>
      </button>
    `).join('');

    grid.querySelectorAll('.time-card').forEach(card => {
      card.addEventListener('click', (e) => {
        const idx = Number(card.dataset.i);
        if (e.target.closest('[data-chk]')) {
          if (todayChecked.has(idx)) todayChecked.delete(idx);
          else { todayChecked.add(idx); addStars(1, `sholat-chk-${idx}`, card); }
          SoundFX.correct();
        } else {
          SoundFX.pop();
        }
        activeTimeIdx = idx;
        renderTimes();
      });
    });

    document.getElementById('rakaat-detail').innerHTML = `
      <h3>${ico(t.icon, 22)} ${t.name} · ${t.time}</h3>
      <p>${t.desc}</p>
    `;
  }

  // ================= SLIDE 6: WUDHU =================
  function renderWudhu() {
    const drops = document.getElementById('wudhu-progress');
    drops.innerHTML = APP_DATA.wudhuSteps.map((s, i) => `
      <button class="water-drop ${wudhuDone.has(i) ? 'done' : ''} ${i === activeWudhuIdx ? 'active' : ''}" data-i="${i}">${s.num}</button>
    `).join('');
    drops.querySelectorAll('.water-drop').forEach(b => {
      b.addEventListener('click', () => {
        activeWudhuIdx = Number(b.dataset.i);
        wudhuDone.add(activeWudhuIdx);
        SoundFX.droplet();
        renderWudhu();
      });
    });

    const grid = document.getElementById('wudhu-grid');
    grid.innerHTML = APP_DATA.wudhuSteps.map((s, i) => `
      <button class="wudhu-step ${i === activeWudhuIdx ? 'active' : ''}" data-i="${i}">
        <div class="ws-top">
          <span class="ws-num">${s.num}</span>
          <span class="ws-status ${s.status.toLowerCase()}">${s.status}</span>
        </div>
        <div class="ws-body">
          <span class="ico-badge sm ${s.status === 'Rukun' ? 'amber' : 'sky'}">${ico(s.icon, 18)}</span>
          <span class="ws-title">${s.title}</span>
        </div>
      </button>
    `).join('');
    grid.querySelectorAll('.wudhu-step').forEach(card => {
      card.addEventListener('click', () => {
        activeWudhuIdx = Number(card.dataset.i);
        wudhuDone.add(activeWudhuIdx);
        SoundFX.droplet();
        if (wudhuDone.size === 9) {
          addStars(3, 'wudhu-complete', card);
          launchConfetti(45);
        }
        renderWudhu();
      });
    });

    const step = APP_DATA.wudhuSteps[activeWudhuIdx];
    document.getElementById('wudhu-tip-text').innerHTML =
      `<strong>${step.num}. ${step.title} (${step.status})</strong> — ${step.tip}`;
  }

  // ================= SLIDE 7: SYARAT, RUKUN, BATAL =================
  function renderSrb() {
    const data = APP_DATA.syaratRukunBatal[activeSrbTab];
    document.querySelectorAll('#srb-tabs .tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === activeSrbTab));
    document.getElementById('srb-content').innerHTML = `
      <div class="srb-banner ${data.color}">
        <div><strong style="font-size:1.25rem">${data.title}</strong> · <span>${data.subtitle}</span></div>
        <span style="background:rgba(255,255,255,0.28);padding:4px 12px;border-radius:999px;font-size:0.92rem">${data.items.length} Poin</span>
      </div>
      <div class="srb-grid">
        ${data.items.map((it, i) => `
          <div class="srb-card" style="animation-delay:${i * 0.045}s">
            <span class="ico-badge sm ${data.color}">${ico(it.icon, 20)}</span>
            <div><strong>${it.text}</strong><small>${it.note}</small></div>
          </div>
        `).join('')}
      </div>
      ${data.mythBuster ? `<div class="myth-box">${ico('bulb', 20)} ${data.mythBuster}</div>` : ''}
    `;
  }

  // ================= SLIDE 8: GERAKAN SHOLAT =================
  function renderPose() {
    const pose = APP_DATA.prayerPoses[activePoseIdx];
    document.getElementById('pose-svg-wrap').innerHTML = Illustrations.prayerPose(pose.key);
    document.getElementById('pose-step-badge').textContent = `${pose.num} / 8`;
    document.getElementById('pose-info-card').innerHTML = `
      <h3>${pose.num}. ${pose.title}</h3>
      <div class="bacaan-box"><strong>“${pose.bacaan}”</strong><span>${pose.arti}</span></div>
      <p style="margin:0;font-weight:800;color:var(--ink);font-size:1.02rem;display:flex;align-items:center;gap:6px">${ico('checkCircle', 18)} ${pose.tip}</p>
    `;
    const sel = document.getElementById('pose-selector');
    sel.innerHTML = APP_DATA.prayerPoses.map((p, i) => `
      <button class="pose-chip ${i === activePoseIdx ? 'active' : ''}" data-i="${i}">${p.num}. ${p.title.split(' ')[0]}</button>
    `).join('');
    sel.querySelectorAll('.pose-chip').forEach(b => {
      b.addEventListener('click', () => {
        stopPoseDemo();
        activePoseIdx = Number(b.dataset.i);
        SoundFX.pop();
        renderPose();
      });
    });
  }

  function stopPoseDemo() {
    if (poseTimer) {
      clearInterval(poseTimer);
      poseTimer = null;
      document.getElementById('pose-stage')?.classList.remove('demoing');
      const lbl = document.getElementById('demo-lbl');
      const ic = document.getElementById('demo-ico');
      if (lbl) lbl.textContent = 'Demo Otomatis';
      if (ic) ic.innerHTML = ico('play', 15);
    }
  }

  function togglePoseDemo() {
    if (poseTimer) { stopPoseDemo(); return; }
    document.getElementById('pose-stage').classList.add('demoing');
    document.getElementById('demo-lbl').textContent = 'Hentikan';
    document.getElementById('demo-ico').innerHTML = ico('pause', 15);
    SoundFX.pop();
    poseTimer = setInterval(() => {
      activePoseIdx = (activePoseIdx + 1) % APP_DATA.prayerPoses.length;
      renderPose();
      SoundFX.nav();
    }, 2400);
  }

  // ================= SLIDE 9: RUKHSAH =================
  function renderRukhsahSim() {
    const qMap = {
      subuh: { ok: false, text: 'Subuh (2 rakaat): TIDAK bisa diqashar.' },
      dzuhur: { ok: true, text: 'Dzuhur (4 rakaat): BISA diqashar jadi 2 rakaat.' },
      ashar: { ok: true, text: 'Ashar (4 rakaat): BISA diqashar jadi 2 rakaat.' },
      maghrib: { ok: false, text: 'Maghrib (3 rakaat): TIDAK bisa diqashar.' },
      isya: { ok: true, text: 'Isya (4 rakaat): BISA diqashar jadi 2 rakaat.' }
    };
    const jMap = {
      'dzuhur-ashar': { ok: true, text: 'Dzuhur + Ashar: BOLEH dijamak.' },
      'maghrib-isya': { ok: true, text: 'Maghrib + Isya: BOLEH dijamak.' },
      'ashar-maghrib': { ok: false, text: 'Ashar + Maghrib: TIDAK boleh dijamak.' },
      'isya-subuh': { ok: false, text: 'Isya + Subuh: TIDAK boleh dijamak.' }
    };

    document.querySelectorAll('[data-qashar]').forEach(b => b.classList.toggle('active', b.dataset.qashar === qasharChoice));
    document.querySelectorAll('[data-jamak]').forEach(b => b.classList.toggle('active', b.dataset.jamak === jamakChoice));

    const q = qMap[qasharChoice];
    const qr = document.getElementById('qashar-result');
    qr.className = `sim-result ${q.ok ? 'ok' : 'no'}`;
    qr.innerHTML = `${ico(q.ok ? 'checkCircle' : 'xCircle', 20)} ${q.text}`;

    const j = jMap[jamakChoice];
    const jr = document.getElementById('jamak-result');
    jr.className = `sim-result ${j.ok ? 'ok' : 'no'}`;
    jr.innerHTML = `${ico(j.ok ? 'checkCircle' : 'xCircle', 20)} ${j.text}`;
  }

  // ================= SLIDE 10: TEBAK-TEBAKAN =================
  function initTebak() {
    const grid = document.getElementById('flip-grid');
    grid.innerHTML = APP_DATA.tebakCards.map((c, i) => `
      <div class="flip-card" data-i="${i}">
        <div class="flip-inner">
          <div class="flip-face flip-front">
            <div class="ff-top">
              <span class="ff-num">Tebakan ${c.num}</span>
              <span class="ico-badge sm amber">${ico('search', 17)}</span>
            </div>
            <p>${c.clue}</p>
            <span class="ff-cta">${ico('refresh', 14)} Klik untuk balik</span>
          </div>
          <div class="flip-face flip-back">
            <span class="ico-badge lg">${ico(c.icon, 28)}</span>
            <h3>${c.answer}</h3>
            <p>${c.explain}</p>
          </div>
        </div>
      </div>
    `).join('');

    grid.querySelectorAll('.flip-card').forEach(card => {
      card.addEventListener('click', () => {
        const opening = !card.classList.contains('flipped');
        card.classList.toggle('flipped');
        SoundFX.flip();
        if (opening) addStars(1, `tebak-${card.dataset.i}`, card);
      });
    });
  }

  // ================= SLIDE 11: ORDERING GAME =================
  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function resetOrderGame() {
    orderProgress = 0;
    orderPool = shuffle(APP_DATA.prayerPoses.map((p, i) => ({ id: i, label: p.title })));
    quickIdx = 0;
    quickFeedback = null;
    renderOrderGame();
  }

  function renderOrderGame() {
    document.querySelectorAll('[data-order-mode]').forEach(b => b.classList.toggle('active', b.dataset.orderMode === orderMode));
    const wrap = document.getElementById('order-game-wrap');

    if (orderMode === 'puzzle') {
      const done = orderProgress >= APP_DATA.prayerPoses.length;
      wrap.innerHTML = `
        <div class="order-slots">
          ${APP_DATA.prayerPoses.map((p, i) => `
            <div class="order-slot ${i < orderProgress ? 'filled' : ''}">
              <span class="slot-num">${i + 1}</span>
              <span>${i < orderProgress ? p.title : 'Pilih…'}</span>
            </div>
          `).join('')}
        </div>
        ${done ? `
          <div class="feedback-banner ok" style="justify-content:center;font-size:1.08rem;margin-bottom:12px">
            ${ico('trophy', 22)} Semua 8 gerakan sholat berhasil diurutkan!
          </div>
          <div style="text-align:center"><button class="btn-3d amber" id="btn-order-replay">${ico('refresh', 17)} Main Lagi</button></div>
        ` : `
          <div style="text-align:center;font-weight:800;color:#0f766e;margin-bottom:8px">Pilih urutan ke-${orderProgress + 1}</div>
          <div class="order-pool">
            ${orderPool.map(it => `<button class="pool-btn ${it.id < orderProgress ? 'used' : ''}" data-id="${it.id}">${it.label}</button>`).join('')}
          </div>
        `}
      `;
      if (done) {
        document.getElementById('btn-order-replay').addEventListener('click', resetOrderGame);
      } else {
        wrap.querySelectorAll('.pool-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const id = Number(btn.dataset.id);
            if (id === orderProgress) {
              orderProgress++;
              SoundFX.correct();
              if (orderProgress === APP_DATA.prayerPoses.length) {
                addStars(5, 'order-puzzle-win', btn);
                launchConfetti(85);
                SoundFX.fanfare();
              }
              renderOrderGame();
            } else {
              SoundFX.wrong();
              btn.classList.remove('shake');
              void btn.offsetWidth;
              btn.classList.add('shake');
            }
          });
        });
      }
    } else {
      if (quickIdx >= APP_DATA.quickOrderQuiz.length) {
        wrap.innerHTML = `
          <div class="feedback-banner ok" style="justify-content:center;font-size:1.08rem;margin-bottom:12px">
            ${ico('star', 20)} Tantangan cepat selesai!
          </div>
          <div style="text-align:center"><button class="btn-3d amber" id="btn-quick-replay">${ico('refresh', 17)} Ulangi</button></div>
        `;
        document.getElementById('btn-quick-replay').addEventListener('click', () => { quickIdx = 0; quickFeedback = null; renderOrderGame(); });
        return;
      }
      const q = APP_DATA.quickOrderQuiz[quickIdx];
      wrap.innerHTML = `
        <div class="quiz-card" style="max-width:680px;margin:0 auto">
          <div class="quiz-q-meta"><span>Tantangan Cepat</span><span>${quickIdx + 1} / ${APP_DATA.quickOrderQuiz.length}</span></div>
          <h3 class="quiz-q-text">${q.q}</h3>
          <div class="quiz-options">
            ${q.options.map((opt, i) => `
              <button class="quiz-opt" data-opt="${i}">
                <span class="opt-letter">${String.fromCharCode(65 + i)}</span><span>${opt}</span>
              </button>
            `).join('')}
          </div>
          ${quickFeedback ? `<div class="feedback-banner ${quickFeedback.ok ? 'ok' : 'no'}" style="margin-top:10px">${ico(quickFeedback.ok ? 'checkCircle' : 'xCircle', 19)} ${quickFeedback.msg}</div>` : ''}
        </div>
      `;
      wrap.querySelectorAll('.quiz-opt').forEach(btn => {
        btn.addEventListener('click', () => {
          const picked = Number(btn.dataset.opt);
          if (picked === q.answer) {
            SoundFX.correct();
            quickFeedback = { ok: true, msg: 'Benar!' };
            renderOrderGame();
            setTimeout(() => {
              quickIdx++; quickFeedback = null;
              if (quickIdx === APP_DATA.quickOrderQuiz.length) {
                addStars(3, 'order-quick-win');
                launchConfetti(60);
                SoundFX.fanfare();
              }
              renderOrderGame();
            }, 750);
          } else {
            SoundFX.wrong();
            quickFeedback = { ok: false, msg: 'Coba lagi!' };
            renderOrderGame();
          }
        });
      });
    }
  }

  // ================= SLIDE 12: SORTING GAME =================
  function renderSortingGame() {
    const round = APP_DATA.sortingRounds[sortRoundIdx];
    document.querySelectorAll('[data-sort-round]').forEach(b => b.classList.toggle('active', Number(b.dataset.sortRound) === sortRoundIdx));
    const wrap = document.getElementById('sort-stage');

    if (sortDone) {
      wrap.innerHTML = `
        <div class="sort-card">
          <span class="ico-badge lg amber" style="margin-bottom:8px">${ico('trophy', 30)}</span>
          <div class="sc-text">Skor: ${sortScore} / ${round.items.length}</div>
          <div style="margin-top:14px">
            <button class="btn-3d amber" id="btn-sort-next">${sortRoundIdx === 0 ? 'Ronde 2 ' + ico('next', 16) : ico('refresh', 16) + ' Main Lagi'}</button>
          </div>
        </div>
      `;
      document.getElementById('btn-sort-next').addEventListener('click', () => {
        sortRoundIdx = sortRoundIdx === 0 ? 1 : 0;
        sortItemIdx = 0; sortScore = 0; sortDone = false; sortFeedback = null;
        renderSortingGame();
      });
      return;
    }

    const item = round.items[sortItemIdx];
    wrap.innerHTML = `
      <div class="sort-card">
        <div class="sc-count">${round.title} · ${sortItemIdx + 1} / ${round.items.length}</div>
        <div class="sc-text">${item.text}</div>
      </div>
      <div class="buckets-row">
        ${round.buckets.map(bk => `<button class="bucket-btn ${bk.color}" data-bk="${bk.id}">${bk.label}</button>`).join('')}
      </div>
      ${sortFeedback ? `<div class="feedback-banner ${sortFeedback.ok ? 'ok' : 'no'}" style="max-width:780px;justify-content:center">${ico(sortFeedback.ok ? 'checkCircle' : 'info', 19)} ${sortFeedback.msg}</div>` : ''}
    `;

    wrap.querySelectorAll('.bucket-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const picked = btn.dataset.bk;
        if (picked === item.answer) {
          sortScore++;
          SoundFX.correct();
          sortFeedback = { ok: true, msg: item.why };
        } else {
          SoundFX.wrong();
          const rightLbl = round.buckets.find(b => b.id === item.answer).label;
          sortFeedback = { ok: false, msg: `Tepatnya: ${rightLbl}. ${item.why}` };
        }
        renderSortingGame();
        setTimeout(() => {
          sortItemIdx++; sortFeedback = null;
          if (sortItemIdx >= round.items.length) {
            sortDone = true;
            addStars(4, `sort-round-${sortRoundIdx}`);
            launchConfetti(60);
          }
          renderSortingGame();
        }, 1250);
      });
    });
  }

  // ================= SLIDE 13: MAIN 10-QUESTION QUIZ =================
  function startQuizMode(mode) {
    quizMode = mode; quizIdx = 0; quizAnswers = []; quizLocked = false; quizFinished = false;
    SoundFX.pop();
    renderMainQuiz();
  }

  function renderMainQuiz() {
    document.querySelectorAll('[data-quiz-mode]').forEach(b => b.classList.toggle('active', b.dataset.quizMode === quizMode));
    const container = document.getElementById('quiz-container');
    const qs = APP_DATA.reportQuiz;

    if (quizFinished) {
      const correctCount = quizAnswers.filter((a, i) => a === qs[i].answer).length;
      const score = correctCount * 10;
      if (quizMode === 'pre') { savedScores.pre = score; persistScores(); }
      if (quizMode === 'post') { savedScores.post = score; persistScores(); }
      const gain = (savedScores.pre !== null && savedScores.post !== null) ? savedScores.post - savedScores.pre : null;

      container.innerHTML = `
        <div class="quiz-card" style="text-align:center">
          <span class="ico-badge lg ${score >= 70 ? 'amber' : 'sky'}">${ico(score >= 70 ? 'trophy' : 'target', 30)}</span>
          <h3 class="quiz-q-text" style="margin:8px 0 4px">
            ${quizMode === 'pre' ? 'Skor Pre-Test' : quizMode === 'post' ? 'Skor Post-Test' : 'Skor Latihan'}
          </h3>
          <div style="font-family:var(--font-display);font-size:2.9rem;font-weight:700;color:var(--emerald-dark)">
            <span id="score-anim">0</span><span style="font-size:1.2rem;color:var(--ink)"> / 100</span>
          </div>
          <div class="score-compare">
            <div class="score-tile"><div class="st-val">${savedScores.pre ?? '—'}</div><div class="st-lbl">Pre-Test</div></div>
            <div class="score-tile"><div class="st-val">${savedScores.post ?? '—'}</div><div class="st-lbl">Post-Test</div></div>
            <div class="score-tile gain"><div class="st-val">${gain !== null ? `${gain >= 0 ? '+' : ''}${gain}` : '—'}</div><div class="st-lbl">Kenaikan (+20)</div></div>
          </div>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px">
            <button class="btn-3d" id="btn-quiz-retry">${ico('refresh', 17)} Ulangi</button>
            <button class="btn-3d amber" id="btn-to-cert">${ico('smile', 17)} Main Detektif Sholat</button>
          </div>
        </div>
      `;
      animateNumber(document.getElementById('score-anim'), score);
      document.getElementById('btn-quiz-retry').addEventListener('click', () => startQuizMode(quizMode));
      document.getElementById('btn-to-cert').addEventListener('click', () => goToSlide(13));
      return;
    }

    const q = qs[quizIdx];
    const picked = quizAnswers[quizIdx];
    const showReview = quizMode === 'practice' && picked !== undefined;

    container.innerHTML = `
      <div class="quiz-card">
        <div class="quiz-mini-bar"><div class="quiz-mini-fill" style="width:${((quizIdx + 1) / qs.length) * 100}%"></div></div>
        <div class="quiz-q-meta">
          <span>${quizMode === 'pre' ? 'Pre-Test' : quizMode === 'post' ? 'Post-Test' : 'Latihan'}</span>
          <span>${q.num} / ${qs.length}</span>
        </div>
        <h3 class="quiz-q-text">${q.q}</h3>
        <div class="quiz-options">
          ${q.options.map((opt, i) => {
            let cls = '';
            if (showReview) {
              if (i === q.answer) cls = 'correct';
              else if (i === picked) cls = 'wrong';
            }
            return `
              <button class="quiz-opt ${cls}" data-opt="${i}" ${quizLocked ? 'disabled' : ''}>
                <span class="opt-letter">${String.fromCharCode(65 + i)}</span><span>${opt}</span>
              </button>
            `;
          }).join('')}
        </div>
        ${showReview ? `
          <div style="display:flex;align-items:center;gap:12px;margin-top:11px;flex-wrap:wrap">
            <div class="feedback-banner ${picked === q.answer ? 'ok' : 'no'}" style="flex:1;min-width:240px">
              ${ico(picked === q.answer ? 'checkCircle' : 'info', 19)} ${q.explain}
            </div>
            <button class="btn-3d sm" id="btn-quiz-next" style="white-space:nowrap">${quizIdx < qs.length - 1 ? 'Berikutnya ' + ico('next', 16) : 'Lihat Skor ' + ico('trophy', 16)}</button>
          </div>
        ` : ''}
      </div>
    `;

    if (showReview) {
      document.getElementById('btn-quiz-next').addEventListener('click', advanceQuiz);
    } else {
      container.querySelectorAll('.quiz-opt').forEach(btn => {
        btn.addEventListener('click', () => {
          if (quizLocked) return;
          const choice = Number(btn.dataset.opt);
          quizAnswers[quizIdx] = choice;
          if (quizMode === 'practice') {
            quizLocked = true;
            if (choice === q.answer) { SoundFX.correct(); burstAtElement(btn); }
            else SoundFX.wrong();
            renderMainQuiz();
          } else {
            SoundFX.pop();
            advanceQuiz();
          }
        });
      });
    }
  }

  function advanceQuiz() {
    quizLocked = false;
    if (quizIdx < APP_DATA.reportQuiz.length - 1) quizIdx++;
    else {
      quizFinished = true;
      const correctCount = quizAnswers.filter((a, i) => a === APP_DATA.reportQuiz[i].answer).length;
      if (correctCount >= 7) {
        addStars(6, `quiz-pass-${quizMode}`);
        launchConfetti(95);
        SoundFX.fanfare();
      } else {
        addStars(2, `quiz-try-${quizMode}`);
      }
    }
    renderMainQuiz();
  }

  // ================= SLIDE 14: DETEKTIF SHOLAT (FUNNY GAME) =================
  function renderDetectiveGame() {
    const cases = APP_DATA.detectiveCases;
    const progEl = document.getElementById('det-progress');
    const streakEl = document.getElementById('det-streak');
    const stage = document.getElementById('det-stage');
    if (!stage) return;

    streakEl.textContent = `Benar: ${detCorrect}`;
    if (detDone) {
      progEl.textContent = 'Sidang Selesai';
      const title = detCorrect === cases.length
        ? 'Detektif Sholat Legendaris!'
        : detCorrect >= 5
        ? 'Detektif Sholat Hebat!'
        : 'Detektif Pemula yang Lucu!';
      stage.innerHTML = `
        <div class="det-finale">
          <span class="ico-badge lg amber">${ico('trophy', 32)}</span>
          <h3>${title}</h3>
          <p>Skor kelas: <strong>${detCorrect} / ${cases.length}</strong> kasus berhasil dipecahkan!</p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
            <button class="btn-3d amber" id="btn-det-replay">${ico('refresh', 17)} Main Lagi</button>
            <button class="btn-3d" id="btn-det-next-slide">Penutup ${ico('next', 17)}</button>
          </div>
        </div>
      `;
      document.getElementById('btn-det-replay').addEventListener('click', () => {
        detIdx = 0; detCorrect = 0; detPicked = null; detDone = false;
        SoundFX.gavel();
        renderDetectiveGame();
      });
      document.getElementById('btn-det-next-slide').addEventListener('click', () => goToSlide(14));
      return;
    }

    const c = cases[detIdx];
    progEl.textContent = `Kasus ${c.num} / ${cases.length}`;

    let mood = 'idle';
    if (detPicked !== null) {
      const right = detPicked === c.answer;
      mood = right ? (c.answer === 'sah' ? 'happy' : 'shock') : 'wrong';
    }

    const stampHtml = detPicked !== null
      ? `<div class="stamp-badge ${c.answer}">${c.answer.toUpperCase()}!</div>`
      : '';

    stage.innerHTML = `
      <div class="det-layout">
        <div class="det-mascot-card">
          ${Illustrations.detectiveMascot(c.scene, mood)}
          <div style="font-family:var(--font-display);font-weight:700;color:var(--primary-dark);font-size:1.12rem">
            ${c.who} · Kasus #${c.num}
          </div>
        </div>

        <div class="det-case-card">
          ${stampHtml}
          <div class="det-case-top">
            <span class="slide-badge">${ico('search', 14)} ${c.tag}</span>
          </div>
          <h3>${c.title}</h3>
          <p class="det-story">${c.story}</p>

          ${detPicked === null ? `
            <div class="det-actions">
              <button class="det-btn sah" data-verdict="sah">${ico('checkCircle', 24)} SAH!</button>
              <button class="det-btn batal" data-verdict="batal">${ico('ban', 24)} BATAL!</button>
            </div>
          ` : `
            <div class="det-feedback-row">
              <div class="feedback-banner ${detPicked === c.answer ? 'ok' : 'no'}" style="flex:1;min-width:240px">
                ${ico(detPicked === c.answer ? 'checkCircle' : 'smile', 20)}
                <span>${detPicked === c.answer ? 'Tepat! ' : 'Waduh, hampir! '}${c.punch}</span>
              </div>
              <button class="btn-3d amber sm" id="btn-det-next" style="white-space:nowrap">
                ${detIdx < cases.length - 1 ? 'Kasus Berikutnya ' + ico('next', 16) : 'Lihat Hasil ' + ico('trophy', 16)}
              </button>
            </div>
          `}
        </div>
      </div>
    `;

    if (detPicked === null) {
      stage.querySelectorAll('[data-verdict]').forEach(btn => {
        btn.addEventListener('click', () => {
          const verdict = btn.dataset.verdict;
          detPicked = verdict;
          SoundFX.stamp();
          if (verdict === c.answer) {
            detCorrect++;
            setTimeout(() => SoundFX.correct(), 130);
            addStars(2, `det-case-${c.num}`, btn);
            burstAtElement(btn);
          } else {
            setTimeout(() => SoundFX.boing(), 120);
          }
          renderDetectiveGame();
        });
      });
    } else {
      document.getElementById('btn-det-next').addEventListener('click', () => {
        detPicked = null;
        if (detIdx < cases.length - 1) {
          detIdx++;
          SoundFX.gavel();
        } else {
          detDone = true;
          launchConfetti(90);
          SoundFX.fanfare();
        }
        renderDetectiveGame();
      });
    }
  }

  // ================= MODALS & CONTROLS =================
  function initInfoModal() {
    const info = APP_DATA.projectInfo;
    const teamHtml = info.team.map(m => `<div class="team-chip"><strong>${m.name}</strong><span>${m.nim} · ${m.role}</span></div>`).join('');
    document.getElementById('modal-team-list').innerHTML = teamHtml;
    document.getElementById('closing-team-list').innerHTML = teamHtml;
    document.getElementById('closing-refs').innerHTML = info.references.map(r => `<li style="margin-bottom:4px">${r}</li>`).join('');

    const modal = document.getElementById('info-modal');
    document.getElementById('btn-project-info').addEventListener('click', () => { modal.classList.add('open'); SoundFX.pop(); });
    document.getElementById('btn-close-modal').addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });

    const doaModal = document.getElementById('doa-modal');
    document.getElementById('btn-wudhu-doa').addEventListener('click', () => { doaModal.classList.add('open'); SoundFX.pop(); });
    document.getElementById('btn-close-doa').addEventListener('click', () => doaModal.classList.remove('open'));
    doaModal.addEventListener('click', e => { if (e.target === doaModal) doaModal.classList.remove('open'); });
  }

  document.getElementById('btn-prev').addEventListener('click', () => goToSlide(currentSlide - 1));
  document.getElementById('btn-next').addEventListener('click', () => goToSlide(currentSlide === TOTAL_SLIDES - 1 ? 0 : currentSlide + 1));
  document.getElementById('btn-home').addEventListener('click', () => goToSlide(0));
  document.getElementById('btn-menu').addEventListener('click', () => goToSlide(1));
  document.getElementById('btn-start').addEventListener('click', () => { SoundFX.fanfare(); launchConfetti(60); goToSlide(1, false); });

  document.getElementById('btn-sound').addEventListener('click', function () {
    const on = SoundFX.toggle();
    document.getElementById('sound-ico').innerHTML = ico(on ? 'volumeOn' : 'volumeOff', 18);
    document.getElementById('sound-lbl').textContent = on ? 'Suara' : 'Bisu';
    this.classList.toggle('active', !on);
  });

  const tipDrawer = document.getElementById('tip-drawer');
  document.getElementById('btn-tip').addEventListener('click', function () {
    const open = tipDrawer.classList.toggle('open');
    this.classList.toggle('active', open);
    SoundFX.pop();
  });
  document.getElementById('btn-close-tip').addEventListener('click', () => {
    tipDrawer.classList.remove('open');
    document.getElementById('btn-tip').classList.remove('active');
  });

  document.getElementById('btn-fullscreen').addEventListener('click', () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  });

  document.querySelectorAll('#srb-tabs .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => { activeSrbTab = btn.dataset.tab; SoundFX.pop(); renderSrb(); });
  });
  document.getElementById('btn-pose-demo').addEventListener('click', togglePoseDemo);

  document.querySelectorAll('[data-qashar]').forEach(btn => {
    btn.addEventListener('click', () => { qasharChoice = btn.dataset.qashar; SoundFX.pop(); renderRukhsahSim(); });
  });
  document.querySelectorAll('[data-jamak]').forEach(btn => {
    btn.addEventListener('click', () => { jamakChoice = btn.dataset.jamak; SoundFX.pop(); renderRukhsahSim(); });
  });
  document.querySelectorAll('[data-order-mode]').forEach(btn => {
    btn.addEventListener('click', () => { orderMode = btn.dataset.orderMode; SoundFX.pop(); renderOrderGame(); });
  });
  document.querySelectorAll('[data-sort-round]').forEach(btn => {
    btn.addEventListener('click', () => {
      sortRoundIdx = Number(btn.dataset.sortRound);
      sortItemIdx = 0; sortScore = 0; sortDone = false; sortFeedback = null;
      SoundFX.pop(); renderSortingGame();
    });
  });
  document.querySelectorAll('[data-quiz-mode]').forEach(btn => {
    btn.addEventListener('click', () => startQuizMode(btn.dataset.quizMode));
  });

  window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
    else if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
    else if (e.key.toLowerCase() === 'm') goToSlide(1);
    else if (e.key.toLowerCase() === 'h') goToSlide(0);
    else if (e.key.toLowerCase() === 'f') {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
      else document.exitFullscreen?.().catch(() => {});
    }
  });

  // Boot
  hydrateStaticIcons();
  initKenalan();
  initHukum();
  renderTimes();
  renderWudhu();
  renderSrb();
  renderPose();
  renderRukhsahSim();
  initTebak();
  resetOrderGame();
  renderSortingGame();
  renderMainQuiz();
  renderDetectiveGame();
  initInfoModal();
  renderMenu();
  updateChrome();
})();
