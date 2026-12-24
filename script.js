/* ==========================================================
   Bhoir Ali Boys — Shanteshwari Devi Dharmik Yatra
   Easy-to-edit Demo Data + Smooth Animations & Photo Preview
   ========================================================== */

// 1. Set your upcoming Yatra date here (YYYY-MM-DDTHH:MM:SS)
//    Example: "2027-02-15T09:00:00"
let YATRA_DATE = "2027-01-26T09:00:00";

// 2. Committee members list — replace names and drop passport photos
//    into `images/committee/<file>` to auto-display them!
let COMMITTEE_MEMBERS = [
  {
    name: "President Name",
    initials: "PN",
    designation: "President",
    localRole: "अध्यक्ष",
    category: "leadership",
    photo: "images/committee/president.jpg"
  },
  {
    name: "Vice President Name",
    initials: "VP",
    designation: "Vice President",
    localRole: "उपाध्यक्ष",
    category: "leadership",
    photo: "images/committee/vice-president.jpg"
  },
  {
    name: "Secretary Name",
    initials: "SN",
    designation: "Secretary",
    localRole: "सचिव",
    category: "finance",
    photo: "images/committee/secretary.jpg"
  },
  {
    name: "Treasurer Name",
    initials: "TN",
    designation: "Treasurer",
    localRole: "खजिनदार",
    category: "finance",
    photo: "images/committee/treasurer.jpg"
  },
  {
    name: "Garland & Pooja Head",
    initials: "GP",
    designation: "Garland & Pooja Head",
    localRole: "हार व पूजा प्रमुख",
    category: "procession",
    photo: "images/committee/garland-head.jpg"
  },
  {
    name: "DJ & Sound Head",
    initials: "DJ",
    designation: "DJ & Sound Head",
    localRole: "डीजे व साउंड प्रमुख",
    category: "procession",
    photo: "images/committee/dj-head.jpg"
  },
  {
    name: "Fireworks Lead",
    initials: "FL",
    designation: "Fireworks & Safety Lead",
    localRole: "फटाके व सुरक्षा प्रमुख",
    category: "procession",
    photo: "images/committee/fireworks-lead.jpg"
  },
  {
    name: "Cultural Coordinator",
    initials: "CC",
    designation: "Dance & Event Lead",
    localRole: "सांस्कृतिक समन्वयक",
    category: "volunteers",
    photo: "images/committee/cultural-lead.jpg"
  },
  {
    name: "Volunteer Member 1",
    initials: "V1",
    designation: "Active Member",
    localRole: "कार्यकर्ता",
    category: "volunteers",
    photo: "images/committee/member-1.jpg"
  },
  {
    name: "Volunteer Member 2",
    initials: "V2",
    designation: "Active Member",
    localRole: "कार्यकर्ता",
    category: "volunteers",
    photo: "images/committee/member-2.jpg"
  }
];

/* ==========================================================
   Navbar & Mobile Menu
   ========================================================== */
const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 24);
});

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

/* ==========================================================
   Countdown Timer & Footer Year
   ========================================================== */
document.getElementById("yearText").textContent = new Date().getFullYear();

const yatraDateText = document.getElementById("yatraDateText");
const countdownText = document.getElementById("countdownText");

function updateCountdown() {
  const target = new Date(YATRA_DATE);
  if (Number.isNaN(target.getTime())) return;

  yatraDateText.textContent = target.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });

  const now = new Date();
  const diff = target - now;

  if (diff <= 0) {
    countdownText.textContent = "Yatra Celebration Day! 🎉";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);

  countdownText.textContent = `${days}d ${hours}h ${mins}m left`;
}

updateCountdown();
setInterval(updateCountdown, 60000);

/* ==========================================================
   Committee Passport Photo Cards + Filter + Live Preview
   ========================================================== */
const committeeGrid = document.getElementById("committeeGrid");
const memberPhotoInput = document.getElementById("memberPhotoInput");
let activePreviewIndex = null;

function renderCommittee(filter = "all") {
  committeeGrid.innerHTML = "";

  const filtered =
    filter === "all"
      ? COMMITTEE_MEMBERS
      : COMMITTEE_MEMBERS.filter((m) => m.category === filter);

  filtered.forEach((member, idx) => {
    const globalIndex = COMMITTEE_MEMBERS.indexOf(member);
    const card = document.createElement("article");
    card.className = "member-card";
    card.style.animationDelay = `${idx * 0.05}s`;

    const fileName = member.photo.split("/").pop();

    card.innerHTML = `
      <div class="passport-frame" data-member-index="${globalIndex}" title="Click to preview passport photo">
        <div class="passport-placeholder">
          <div class="avatar-circle">${member.initials}</div>
          <span class="placeholder-hint">Passport Photo</span>
        </div>
        <img src="${member.photo}" alt="${member.name} — ${member.designation}" loading="lazy" />
        <div class="upload-overlay">Click to preview photo</div>
      </div>
      <span class="member-role">${member.designation}</span>
      <h3 class="member-name">${member.name}</h3>
      <p class="member-role-local">${member.localRole}</p>
      <p class="member-file"><code>${fileName}</code></p>
    `;

    const img = card.querySelector("img");
    const placeholder = card.querySelector(".passport-placeholder");

    img.addEventListener("load", () => {
      img.style.display = "block";
      placeholder.style.display = "none";
    });

    img.addEventListener("error", () => {
      img.style.display = "none";
      placeholder.style.display = "flex";
    });

    // Click frame to temporarily preview a local passport photo in the browser
    const frame = card.querySelector(".passport-frame");
    frame.addEventListener("click", () => {
      activePreviewIndex = globalIndex;
      memberPhotoInput.click();
    });

    committeeGrid.appendChild(card);
  });
}

memberPhotoInput.addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  if (!file || activePreviewIndex === null) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    COMMITTEE_MEMBERS[activePreviewIndex].photo = e.target.result;
    const activeFilter =
      document.querySelector(".filter-btn.active")?.dataset.filter || "all";
    renderCommittee(activeFilter);
  };
  reader.readAsDataURL(file);
  memberPhotoInput.value = "";
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderCommittee(btn.dataset.filter);
  });
});

renderCommittee("all");

/* ==========================================================
   Group Photo Auto-load, Preview, Fit Toggle & Lightbox
   ========================================================== */
const groupPhotoImg = document.getElementById("groupPhotoImg");
const groupPlaceholder = document.getElementById("groupPlaceholder");
const groupPhotoInput = document.getElementById("groupPhotoInput");
const toggleFitBtn = document.getElementById("toggleFitBtn");
const fullscreenGroupBtn = document.getElementById("fullscreenGroupBtn");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxClose = document.getElementById("lightboxClose");

function markGroupLoaded() {
  groupPhotoImg.classList.add("loaded");
  groupPlaceholder.classList.add("hidden");
}

function markGroupMissing() {
  groupPhotoImg.classList.remove("loaded");
  groupPlaceholder.classList.remove("hidden");
}

groupPhotoImg.addEventListener("load", markGroupLoaded);
groupPhotoImg.addEventListener("error", markGroupMissing);

// Handle case where image finishes loading or fails before listener attachment
if (groupPhotoImg.complete) {
  if (groupPhotoImg.naturalWidth > 0) {
    markGroupLoaded();
  } else {
    markGroupMissing();
  }
}

groupPhotoInput.addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    groupPhotoImg.src = e.target.result;
    markGroupLoaded();
  };
  reader.readAsDataURL(file);
});

let isCoverFit = true;
toggleFitBtn.addEventListener("click", () => {
  isCoverFit = !isCoverFit;
  groupPhotoImg.classList.toggle("fit-cover", isCoverFit);
  groupPhotoImg.classList.toggle("fit-contain", !isCoverFit);
  toggleFitBtn.textContent = isCoverFit ? "Alignment: Cover" : "Alignment: Contain";
});

function openLightbox() {
  if (!groupPhotoImg.classList.contains("loaded")) return;
  lightboxImg.src = groupPhotoImg.src;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

fullscreenGroupBtn.addEventListener("click", openLightbox);
groupPhotoImg.addEventListener("click", openLightbox);
lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

/* ==========================================================
   Scroll Reveal & Animated Stat Counters
   ========================================================== */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

function animateCounter(el) {
  const target = Number(el.dataset.count) || 0;
  const duration = 1200;
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = target;
    }
  }
  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll(".stat-number").forEach((el) => counterObserver.observe(el));

/* ==========================================================
   Festive Floating Marigold Petals & Fireworks Canvas
   ========================================================== */
const canvas = document.getElementById("festiveCanvas");
const ctx = canvas.getContext("2d");

let width = 0;
let height = 0;
const petals = [];
const sparks = [];
const sparkColors = ["#ffd166", "#f59e0b", "#ff7043", "#fff3e0", "#ff5252"];

function resizeCanvas() {
  width = canvas.width = canvas.offsetWidth;
  height = canvas.height = canvas.offsetHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createPetal() {
  return {
    x: Math.random() * width,
    y: Math.random() * -height * 0.6,
    size: 4 + Math.random() * 6,
    speedY: 0.6 + Math.random() * 1.1,
    speedX: -0.4 + Math.random() * 0.8,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.04,
    color: Math.random() > 0.45 ? "#f59e0b" : "#ff7043",
    alpha: 0.45 + Math.random() * 0.4
  };
}

for (let i = 0; i < 28; i++) {
  const p = createPetal();
  p.y = Math.random() * height;
  petals.push(p);
}

function launchFirework(x, y) {
  const count = 36;
  const baseColor = sparkColors[Math.floor(Math.random() * sparkColors.length)];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.12;
    const speed = 1.6 + Math.random() * 3.6;
    sparks.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: 0.012 + Math.random() * 0.015,
      size: 2 + Math.random() * 2.5,
      color: Math.random() > 0.25 ? baseColor : "#fff8e7"
    });
  }
}

function burstCelebration() {
  window.scrollTo({ top: 0, behavior: "smooth" });
  const positions = [
    [width * 0.25, height * 0.3],
    [width * 0.5, height * 0.22],
    [width * 0.75, height * 0.32]
  ];
  positions.forEach(([x, y], i) => {
    setTimeout(() => launchFirework(x, y), i * 260);
  });
}

document.getElementById("fireworksBtn").addEventListener("click", burstCelebration);
document.getElementById("bannerCelebrateBtn").addEventListener("click", burstCelebration);

function animateCanvas() {
  ctx.clearRect(0, 0, width, height);

  // Floating marigold petals
  for (const p of petals) {
    p.y += p.speedY;
    p.x += p.speedX + Math.sin(p.angle) * 0.35;
    p.angle += p.spin;

    if (p.y > height + 20) {
      Object.assign(p, createPetal(), { y: -16 });
    }

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Firework sparks
  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.x += s.vx;
    s.y += s.vy;
    s.vy += 0.04; // subtle gravity
    s.life -= s.decay;

    if (s.life <= 0) {
      sparks.splice(i, 1);
      continue;
    }

    ctx.save();
    ctx.globalAlpha = s.life;
    ctx.fillStyle = s.color;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  requestAnimationFrame(animateCanvas);
}

// Gentle opening fireworks burst on load
setTimeout(() => {
  launchFirework(width * 0.28, height * 0.32);
  setTimeout(() => launchFirework(width * 0.72, height * 0.28), 380);
}, 600);

animateCanvas();

/* ==========================================================
   Admin Panel Sync (localStorage) + Hidden Admin Triggers
   - Secret Shortcut: Ctrl+Shift+A (or Cmd+Shift+A on Mac)
   - Secret Tap: Click the logo 5 times within 2.5 seconds
   ========================================================== */
const ADMIN_STORAGE_KEY = "bab_site_data_v1";

function applyAdminOverrides() {
  try {
    const raw = localStorage.getItem(ADMIN_STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);

    if (saved.mantra) {
      const el = document.getElementById("heroMantra");
      if (el) el.textContent = saved.mantra;
    }

    if (saved.groupName) {
      const heroTitle = document.getElementById("heroGroupName");
      const footerName = document.getElementById("footerGroupName");
      if (heroTitle) heroTitle.textContent = saved.groupName;
      if (footerName) footerName.textContent = saved.groupName;
    }

    if (saved.yatraDate) {
      YATRA_DATE = saved.yatraDate;
      updateCountdown();
    }

    if (saved.location) {
      const el = document.getElementById("contactLocation");
      if (el) el.textContent = `📍 ${saved.location}`;
    }

    if (saved.phone) {
      const el = document.getElementById("contactPhone");
      if (el) el.textContent = `📞 ${saved.phone}`;
    }

    if (saved.instagram) {
      const el = document.getElementById("contactInstagram");
      if (el) el.textContent = `📸 ${saved.instagram}`;
    }

    if (Array.isArray(saved.committee) && saved.committee.length) {
      COMMITTEE_MEMBERS = saved.committee;
      renderCommittee("all");
      const countEl = document.querySelector(".stat-number[data-count]");
      if (countEl) {
        countEl.dataset.count = String(saved.committee.length);
        countEl.textContent = String(saved.committee.length);
      }
    }

    if (saved.groupPhoto) {
      groupPhotoImg.src = saved.groupPhoto;
      markGroupLoaded();
    }

    if (saved.groupPhotoFit) {
      isCoverFit = saved.groupPhotoFit !== "contain";
      groupPhotoImg.classList.toggle("fit-cover", isCoverFit);
      groupPhotoImg.classList.toggle("fit-contain", !isCoverFit);
      toggleFitBtn.textContent = isCoverFit ? "Alignment: Cover" : "Alignment: Contain";
    }

    if (Array.isArray(saved.schedule) && saved.schedule.length) {
      const timelineEl = document.getElementById("yatraTimeline");
      if (timelineEl) {
        timelineEl.innerHTML = saved.schedule
          .map(
            (step) => `
            <div class="timeline-step">
              <span class="step-time">${step.time || ""}</span>
              <span class="step-dot"></span>
              <div>
                <strong>${step.title || ""}</strong>
                <p>${step.description || ""}</p>
              </div>
            </div>`
          )
          .join("");
      }
    }

    const adminLink = document.getElementById("hiddenAdminLink");
    if (adminLink) {
      adminLink.style.display = saved.showFooterAdminLink ? "inline" : "none";
    }
  } catch {
    // Ignore malformed localStorage data
  }
}

applyAdminOverrides();

// Secret keyboard shortcut: Ctrl+Shift+A or Cmd+Shift+A
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "a") {
    e.preventDefault();
    window.location.href = "admin.html";
  }
});

// Secret logo tap: click logo 5 times within 2.5 seconds
let logoTapCount = 0;
let logoTapTimer;
document.querySelectorAll(".brand-logo, .footer-logo").forEach((logo) => {
  logo.addEventListener("click", (e) => {
    logoTapCount += 1;
    clearTimeout(logoTapTimer);
    logoTapTimer = setTimeout(() => {
      logoTapCount = 0;
    }, 2500);
    if (logoTapCount >= 5) {
      e.preventDefault();
      logoTapCount = 0;
      window.location.href = "admin.html";
    }
  });
});
