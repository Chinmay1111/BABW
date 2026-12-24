/* ==========================================================
   Bhoir Ali Boys — Launch Countdown Lock Gate
   Locks the public website until the scheduled go-live time
   and unlocks automatically at zero!

   - To change launch time: edit LAUNCH_AT below (ISO +05:30 IST).
   - To disable lock immediately: set LAUNCH_ENABLED = false.
   - Owner preview bypass:
       * Add `?preview=1` to URL, OR
       * Press Ctrl + Shift + U, OR
       * Tap the logo 5 times quickly.
   ========================================================== */
(function initLaunchGate() {
  const LAUNCH_ENABLED = true;
  const LAUNCH_AT = "2026-12-29T00:00:00+05:30"; // Next Tuesday, 12:00 AM IST
  const PREVIEW_KEY = "bab_launch_preview_unlocked_v1";

  if (!LAUNCH_ENABLED) return;

  const targetMs = new Date(LAUNCH_AT).getTime();
  if (Number.isNaN(targetMs) || Date.now() >= targetMs) return;

  // Check secret owner preview bypass
  const params = new URLSearchParams(window.location.search);
  if (params.get("preview") === "1") {
    try { sessionStorage.setItem(PREVIEW_KEY, "1"); } catch {}
    return;
  }
  try {
    if (sessionStorage.getItem(PREVIEW_KEY) === "1") return;
  } catch {}

  // Inject styles so it works cleanly on any page (index.html, gallery.html, etc.)
  const style = document.createElement("style");
  style.id = "bab-launch-gate-style";
  style.textContent = `
    html.bab-locked,
    body.bab-locked {
      overflow: hidden !important;
      height: 100% !important;
    }

    #babLaunchGate {
      position: fixed;
      inset: 0;
      z-index: 99999;
      display: flex;
      align-items: center;
      justify-content: center;
      padding:
        max(5rem, env(safe-area-inset-top))
        max(1rem, env(safe-area-inset-right))
        max(1.5rem, env(safe-area-inset-bottom))
        max(1rem, env(safe-area-inset-left));
      text-align: center;
      color: #fff8e7;
      font-family: "Poppins", system-ui, -apple-system, sans-serif;
      background: #2b0505;
      overflow-y: auto;
      transition: opacity 0.65s ease, transform 0.65s ease;
    }

    .lg-bg-photo {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center center;
      opacity: 0.34;
      filter: saturate(1.08) contrast(1.04);
      pointer-events: none;
      z-index: 0;
    }

    .lg-bg-overlay {
      position: fixed;
      inset: 0;
      background:
        radial-gradient(circle at 50% 28%, rgba(245, 158, 11, 0.28), transparent 55%),
        linear-gradient(180deg, rgba(42, 6, 6, 0.84) 0%, rgba(84, 12, 10, 0.58) 48%, rgba(36, 5, 5, 0.92) 100%);
      pointer-events: none;
      z-index: 0;
    }

    #babLaunchGate.unlocking {
      opacity: 0;
      transform: scale(1.04);
      pointer-events: none;
    }

    .lg-toran {
      position: fixed;
      top: 0;
      left: -24px;
      right: -24px;
      height: 82px;
      background: url("images/garland-toran.svg") repeat-x top center / 214px 82px;
      pointer-events: none;
      z-index: 2;
      filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.5));
      animation: lgToranSway 7s ease-in-out infinite;
    }

    @keyframes lgToranSway {
      0%, 100% { transform: translateX(0); }
      50% { transform: translateX(8px); }
    }

    .lg-petals {
      position: fixed;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
      z-index: 0;
    }

    .lg-petal {
      position: absolute;
      top: -20px;
      border-radius: 50%;
      opacity: 0.55;
      animation: lgFall linear infinite;
    }

    @keyframes lgFall {
      0% { transform: translateY(-20px) rotate(0deg); opacity: 0; }
      15% { opacity: 0.6; }
      85% { opacity: 0.5; }
      100% { transform: translateY(108vh) rotate(360deg); opacity: 0; }
    }

    .lg-card {
      position: relative;
      z-index: 3;
      width: min(720px, 100%);
      padding: 2.2rem 1.6rem 2rem;
      border-radius: 26px;
      overflow: hidden;
      border: 1.5px solid rgba(255, 209, 102, 0.55);
      background: #2c0606;
      box-shadow:
        0 28px 80px rgba(0, 0, 0, 0.72),
        0 0 60px rgba(245, 158, 11, 0.16) inset;
    }

    .lg-card-photo {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 42%;
      opacity: 0.42;
      filter: saturate(1.1) contrast(1.06);
      pointer-events: none;
      z-index: 0;
    }

    .lg-card-scrim {
      position: absolute;
      inset: 0;
      background:
        radial-gradient(circle at 50% 24%, rgba(245, 158, 11, 0.24), transparent 58%),
        linear-gradient(180deg, rgba(32, 5, 5, 0.72) 0%, rgba(44, 7, 7, 0.46) 46%, rgba(26, 4, 4, 0.86) 100%);
      pointer-events: none;
      z-index: 1;
    }

    .lg-card > *:not(.lg-card-photo):not(.lg-card-scrim) {
      position: relative;
      z-index: 2;
    }

    .lg-sub {
      text-shadow: 0 2px 10px rgba(0, 0, 0, 0.65);
    }

    .lg-box {
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
    }

    .lg-logo-wrap {
      display: flex;
      justify-content: center;
      margin-bottom: 1rem;
    }

    .lg-logo {
      width: 112px;
      height: 112px;
      border-radius: 50%;
      border: 3px solid #ffd166;
      box-shadow: 0 0 36px rgba(245, 158, 11, 0.42), 0 12px 30px rgba(0, 0, 0, 0.55);
      cursor: pointer;
      animation: lgFloat 4s ease-in-out infinite;
    }

    @keyframes lgFloat {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-6px); }
    }

    .lg-mantra {
      font-family: "Yatra One", Georgia, serif;
      font-size: clamp(1rem, 2.4vw, 1.3rem);
      color: #ffd97d;
      letter-spacing: 0.05em;
      margin-bottom: 0.45rem;
    }

    .lg-title {
      font-family: "Playfair Display", Georgia, serif;
      font-size: clamp(2rem, 6vw, 3.35rem);
      font-weight: 800;
      line-height: 1.08;
      background: linear-gradient(180deg, #fffdf5 0%, #ffd97d 65%, #f59e0b 100%);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      margin-bottom: 0.85rem;
    }

    .lg-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.36rem 1rem;
      border-radius: 999px;
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #1c0904;
      background: linear-gradient(135deg, #ffe082, #f59e0b);
      box-shadow: 0 8px 22px rgba(245, 158, 11, 0.35);
      margin-bottom: 1.15rem;
    }

    .lg-sub {
      font-size: clamp(0.9rem, 2.2vw, 1.02rem);
      color: rgba(255, 238, 214, 0.86);
      margin-bottom: 1.5rem;
    }

    .lg-timer {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 0.8rem;
      margin-bottom: 1.5rem;
    }

    .lg-box {
      padding: 1rem 0.5rem 0.85rem;
      border-radius: 16px;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 209, 102, 0.32);
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.3);
    }

    .lg-num {
      display: block;
      font-family: "Playfair Display", Georgia, serif;
      font-size: clamp(1.75rem, 5.2vw, 2.9rem);
      font-weight: 800;
      line-height: 1.05;
      color: #ffd97d;
      font-variant-numeric: tabular-nums;
      text-shadow: 0 2px 14px rgba(245, 158, 11, 0.32);
    }

    .lg-label {
      display: block;
      margin-top: 0.3rem;
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: rgba(255, 238, 214, 0.74);
    }

    .lg-date {
      font-size: 0.88rem;
      font-weight: 600;
      color: #ffe8b0;
      padding: 0.55rem 1rem;
      border-radius: 999px;
      border: 1px dashed rgba(255, 209, 102, 0.4);
      background: rgba(0, 0, 0, 0.28);
      display: inline-block;
    }

    .lg-blessing {
      margin-top: 1.2rem;
      font-family: "Yatra One", Georgia, serif;
      font-size: 1.08rem;
      color: rgba(255, 217, 125, 0.82);
    }

    @media (max-width: 520px) {
      .lg-toran {
        height: 58px;
        background-size: 152px 58px;
      }
      .lg-card {
        padding: 1.6rem 1rem 1.4rem;
        border-radius: 20px;
      }
      .lg-logo {
        width: 92px;
        height: 92px;
      }
      .lg-timer {
        gap: 0.45rem;
      }
      .lg-box {
        padding: 0.75rem 0.25rem 0.65rem;
        border-radius: 12px;
      }
      .lg-label {
        font-size: 0.62rem;
        letter-spacing: 0.08em;
      }
      .lg-date {
        font-size: 0.78rem;
      }
    }
  `;
  document.head.appendChild(style);

  // Immediately lock document scroll
  document.documentElement.classList.add("bab-locked");
  document.body.classList.add("bab-locked");

  // Build overlay markup
  const gate = document.createElement("div");
  gate.id = "babLaunchGate";
  gate.setAttribute("role", "dialog");
  gate.setAttribute("aria-modal", "true");
  gate.setAttribute("aria-label", "Website launching soon countdown");

  const targetDateLabel = new Date(LAUNCH_AT).toLocaleString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata"
  });

  gate.innerHTML = `
    <img src="images/group-photo.jpg" alt="" class="lg-bg-photo" aria-hidden="true" />
    <div class="lg-bg-overlay" aria-hidden="true"></div>
    <div class="lg-toran" aria-hidden="true"></div>
    <div class="lg-petals" id="lgPetals" aria-hidden="true"></div>
    <div class="lg-card">
      <img src="images/group-photo.jpg" alt="" class="lg-card-photo" aria-hidden="true" />
      <div class="lg-card-scrim" aria-hidden="true"></div>
      <div class="lg-logo-wrap">
        <img src="images/logo.png" alt="Bhoir Ali Boys Logo" class="lg-logo" id="lgLogo" />
      </div>
      <p class="lg-mantra">॥ श्री शांतेश्वरी देवी प्रसन्न ॥</p>
      <h1 class="lg-title">Bhoir Ali Boys</h1>
      <span class="lg-pill">🔒 Website Locked · Launching Soon</span>
      <p class="lg-sub">
        Our official website goes live next Tuesday.<br />
        Stay tuned for the grand launch, photos, reels &amp; yatra highlights!
      </p>

      <div class="lg-timer" aria-live="polite">
        <div class="lg-box">
          <span class="lg-num" id="lgDays">00</span>
          <span class="lg-label">Days</span>
        </div>
        <div class="lg-box">
          <span class="lg-num" id="lgHours">00</span>
          <span class="lg-label">Hours</span>
        </div>
        <div class="lg-box">
          <span class="lg-num" id="lgMins">00</span>
          <span class="lg-label">Minutes</span>
        </div>
        <div class="lg-box">
          <span class="lg-num" id="lgSecs">00</span>
          <span class="lg-label">Seconds</span>
        </div>
      </div>

      <div class="lg-date">🗓 Going Live: ${targetDateLabel} IST</div>
      <p class="lg-blessing">॥ जय शांतेश्वरी देवी ॥</p>
    </div>
  `;

  document.body.appendChild(gate);

  // Spawn soft floating marigold petals
  const petalsWrap = gate.querySelector("#lgPetals");
  for (let i = 0; i < 20; i++) {
    const p = document.createElement("span");
    p.className = "lg-petal";
    const size = 6 + Math.random() * 10;
    p.style.width = `${size}px`;
    p.style.height = `${size * 0.65}px`;
    p.style.left = `${Math.random() * 100}%`;
    p.style.background = Math.random() > 0.45 ? "#f59e0b" : "#ff7043";
    p.style.animationDuration = `${8 + Math.random() * 9}s`;
    p.style.animationDelay = `${Math.random() * 8}s`;
    petalsWrap.appendChild(p);
  }

  const daysEl = gate.querySelector("#lgDays");
  const hoursEl = gate.querySelector("#lgHours");
  const minsEl = gate.querySelector("#lgMins");
  const secsEl = gate.querySelector("#lgSecs");

  const pad = (n) => String(n).padStart(2, "0");
  let timerId = null;

  function unlockSite() {
    clearInterval(timerId);
    document.documentElement.classList.remove("bab-locked");
    document.body.classList.remove("bab-locked");
    gate.classList.add("unlocking");
    setTimeout(() => gate.remove(), 700);
  }

  function tick() {
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minsEl.textContent = "00";
      secsEl.textContent = "00";
      unlockSite();
      return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minsEl.textContent = pad(mins);
    secsEl.textContent = pad(secs);
  }

  tick();
  timerId = setInterval(tick, 1000);

  // Secret owner bypass: Ctrl+Shift+U
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "u") {
      e.preventDefault();
      try { sessionStorage.setItem(PREVIEW_KEY, "1"); } catch {}
      unlockSite();
    }
  });

  // Secret owner bypass: tap logo 5 times within 2.5s
  let taps = 0;
  let tapTimer = null;
  const lgLogo = gate.querySelector("#lgLogo");
  if (lgLogo) {
    lgLogo.addEventListener("click", () => {
      taps += 1;
      clearTimeout(tapTimer);
      tapTimer = setTimeout(() => { taps = 0; }, 2500);
      if (taps >= 5) {
        taps = 0;
        try { sessionStorage.setItem(PREVIEW_KEY, "1"); } catch {}
        unlockSite();
      }
    });
  }
})();
