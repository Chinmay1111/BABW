/* ==========================================================
   Bhoir Ali Boys — Dedicated Photo & Video Gallery Page
   Rockstar-style Cinematic Showcase Engine
   ========================================================== */

/* Navbar & Mobile Menu */
const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (navbar) {
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 24);
  });
}

if (menuToggle && navLinks) {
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
}

/* Footer Year & Admin Panel Sync */
const yearTextEl = document.getElementById("yearText");
if (yearTextEl) yearTextEl.textContent = new Date().getFullYear();

const ADMIN_STORAGE_KEY = "bab_site_data_v1";
try {
  const raw = localStorage.getItem(ADMIN_STORAGE_KEY);
  if (raw) {
    const saved = JSON.parse(raw);
    if (saved.groupName) {
      const footerName = document.getElementById("footerGroupName");
      if (footerName) footerName.textContent = saved.groupName;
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
    const adminLink = document.getElementById("hiddenAdminLink");
    if (adminLink) {
      adminLink.style.display = saved.showFooterAdminLink ? "inline" : "none";
    }
  }
} catch {
  // Ignore malformed localStorage data
}

// Secret admin triggers (matches main site)
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "a") {
    e.preventDefault();
    window.location.href = "admin.html";
  }
});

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

/* ==========================================================
   Gallery Data — 20 Real Videos + 11 Real Photos (31 Total)
   ========================================================== */
const GALLERY_CATEGORY_META = {
  garland: { label: "Garland Ritual", icon: "🌺", theme: "theme-garland" },
  dance: { label: "Dance Videos", icon: "🎶", theme: "theme-dance" },
  group: { label: "Group Photos", icon: "📸", theme: "theme-group" }
};

let GALLERY_ITEMS = [
  /* --- Headline Featured Reels --- */
  {
    id: "main-trailer-gulal",
    type: "video",
    category: "dance",
    title: "Yatra DJ Stage & Gulal Celebration",
    subtitle: "Widescreen highlight reel — Bhoir Ali Boys celebrating Shanteshwari Devi Dharmik Yatra.",
    src: "images/gallery/videogallery/VID-20260414-WA0018.mp4",
    featured: true,
    chapterLabel: "Yatra Trailer",
    span: "wide"
  },
  {
    id: "garland-pooja-full",
    type: "video",
    category: "garland",
    title: "Sacred Pooja & Garland Ritual Film",
    subtitle: "Devotional pooja & marigold offering inside the decorated Shanteshwari Devi temple.",
    src: "images/gallery/videogallery/VID-20260412-WA0156.mp4",
    featured: true,
    chapterLabel: "Garland Ritual",
    span: "wide"
  },
  {
    id: "night-fireworks-show",
    type: "video",
    category: "dance",
    title: "Grand Night Fireworks Show",
    subtitle: "Festive firecrackers lighting up the night sky during the Dharmik Yatra celebration.",
    src: "images/gallery/videogallery/VID-20260412-WA0153.mp4",
    featured: true,
    chapterLabel: "Night Fireworks",
    span: "normal"
  },
  {
    id: "yatra-corridor-lights",
    type: "video",
    category: "dance",
    title: "Festive Yatra Corridor & Fair Lights",
    subtitle: "Glowing festival walkway, fairy lights & temple fair atmosphere at night.",
    src: "images/gallery/videogallery/VID-20260412-WA0155.mp4",
    featured: true,
    chapterLabel: "Festival Fair",
    span: "normal"
  },
  {
    id: "official-group",
    type: "image",
    category: "group",
    title: "Bhoir Ali Boys — Official Family Group Photo",
    subtitle: "United family celebrating the annual Shanteshwari Devi Dharmik Yatra inside the mandir hall.",
    src: "images/group-photo.jpg",
    featured: true,
    chapterLabel: "Group Photo",
    span: "wide",
    fit: "center"
  },
  {
    id: "garland-trishul-closeup",
    type: "image",
    category: "garland",
    title: "Sacred Garland & Marigold Trishul Altar",
    subtitle: "Shanteshwari Devi adorned with fresh roses, marigolds, silver umbrella & Bhoir Ali Boys board.",
    src: "images/gallery/group/IMG-20260412-WA0008.jpg",
    featured: true,
    chapterLabel: "Garland Altar",
    span: "portrait",
    portraitStage: true
  },

  /* --- Remaining Yatra & Dance Reels --- */
  {
    id: "yatra-reel-01",
    type: "video",
    category: "dance",
    title: "Yatra Celebration Reel 01",
    subtitle: "Live moment from Bhoir Ali Boys — Shanteshwari Devi Dharmik Yatra.",
    src: "images/gallery/videogallery/VID-20260412-WA0149.mp4",
    featured: false,
    span: "portrait"
  },
  {
    id: "yatra-reel-02",
    type: "video",
    category: "dance",
    title: "Yatra Celebration Reel 02",
    subtitle: "Live moment from Bhoir Ali Boys — Shanteshwari Devi Dharmik Yatra.",
    src: "images/gallery/videogallery/VID-20260412-WA0148.mp4",
    featured: false,
    span: "portrait"
  },
  {
    id: "yatra-reel-03",
    type: "video",
    category: "dance",
    title: "Yatra Celebration Reel 03",
    subtitle: "Live moment from Bhoir Ali Boys — Shanteshwari Devi Dharmik Yatra.",
    src: "images/gallery/videogallery/VID-20260412-WA0146.mp4",
    featured: false,
    span: "portrait"
  },
  {
    id: "yatra-reel-04",
    type: "video",
    category: "dance",
    title: "Yatra Celebration Reel 04",
    subtitle: "Live moment from Bhoir Ali Boys — Shanteshwari Devi Dharmik Yatra.",
    src: "images/gallery/videogallery/VID-20260412-WA0145.mp4",
    featured: false,
    span: "portrait"
  },
  {
    id: "yatra-reel-05",
    type: "video",
    category: "dance",
    title: "Yatra Celebration Reel 05",
    subtitle: "Live moment from Bhoir Ali Boys — Shanteshwari Devi Dharmik Yatra.",
    src: "images/gallery/videogallery/VID-20260412-WA0144.mp4",
    featured: false,
    span: "normal"
  },
  {
    id: "yatra-reel-06",
    type: "video",
    category: "dance",
    title: "Yatra Celebration Reel 06",
    subtitle: "Live moment from Bhoir Ali Boys — Shanteshwari Devi Dharmik Yatra.",
    src: "images/gallery/videogallery/VID-20260412-WA0143.mp4",
    featured: false,
    span: "normal"
  },
  {
    id: "yatra-reel-07",
    type: "video",
    category: "garland",
    title: "Garland Procession Reel 01",
    subtitle: "Sacred garland yatra moment — Bhoir Ali Boys.",
    src: "images/gallery/videogallery/VID-20260412-WA0141.mp4",
    featured: false,
    span: "portrait"
  },
  {
    id: "yatra-reel-08",
    type: "video",
    category: "garland",
    title: "Garland Procession Reel 02",
    subtitle: "Sacred garland yatra moment — Bhoir Ali Boys.",
    src: "images/gallery/videogallery/VID-20260412-WA0140.mp4",
    featured: false,
    span: "portrait"
  },
  {
    id: "yatra-reel-09",
    type: "video",
    category: "dance",
    title: "Yatra Celebration Reel 07",
    subtitle: "Live moment from Bhoir Ali Boys — Shanteshwari Devi Dharmik Yatra.",
    src: "images/gallery/videogallery/VID-20260412-WA0139.mp4",
    featured: false,
    span: "portrait"
  },
  {
    id: "yatra-reel-10",
    type: "video",
    category: "dance",
    title: "Yatra Celebration Reel 08",
    subtitle: "Live moment from Bhoir Ali Boys — Shanteshwari Devi Dharmik Yatra.",
    src: "images/gallery/videogallery/VID-20260412-WA0138.mp4",
    featured: false,
    span: "portrait"
  },
  {
    id: "yatra-reel-11",
    type: "video",
    category: "dance",
    title: "Yatra Celebration Reel 09",
    subtitle: "Live moment from Bhoir Ali Boys — Shanteshwari Devi Dharmik Yatra.",
    src: "images/gallery/videogallery/VID-20260412-WA0136.mp4",
    featured: false,
    span: "normal"
  },
  {
    id: "yatra-reel-12",
    type: "video",
    category: "dance",
    title: "Yatra Celebration Reel 10",
    subtitle: "Live moment from Bhoir Ali Boys — Shanteshwari Devi Dharmik Yatra.",
    src: "images/gallery/videogallery/VID-20260412-WA0135.mp4",
    featured: false,
    span: "normal"
  },
  {
    id: "yatra-reel-13",
    type: "video",
    category: "dance",
    title: "Yatra Celebration Reel 11",
    subtitle: "Live moment from Bhoir Ali Boys — Shanteshwari Devi Dharmik Yatra.",
    src: "images/gallery/videogallery/VID-20260412-WA0133.mp4",
    featured: false,
    span: "normal"
  },
  {
    id: "yatra-reel-14",
    type: "video",
    category: "dance",
    title: "Yatra Celebration Reel 12",
    subtitle: "Live moment from Bhoir Ali Boys — Shanteshwari Devi Dharmik Yatra.",
    src: "images/gallery/videogallery/VID-20260412-WA0131.mp4",
    featured: false,
    span: "normal"
  },
  {
    id: "yatra-reel-15",
    type: "video",
    category: "dance",
    title: "Yatra Celebration Reel 13",
    subtitle: "Live moment from Bhoir Ali Boys — Shanteshwari Devi Dharmik Yatra.",
    src: "images/gallery/videogallery/VID-20260412-WA0087.mp4",
    featured: false,
    span: "portrait"
  },
  {
    id: "yatra-reel-16",
    type: "video",
    category: "dance",
    title: "Yatra Celebration Reel 14",
    subtitle: "Live moment from Bhoir Ali Boys — Shanteshwari Devi Dharmik Yatra.",
    src: "images/gallery/videogallery/VID-20260412-WA0084.mp4",
    featured: false,
    span: "portrait"
  },

  /* --- Garland & Group Photos --- */
  {
    id: "yatra-banner-2026",
    type: "image",
    category: "group",
    title: "Shanteshwari Aai Yatra & Palkhi Sohala 2026",
    subtitle: "Official festival welcome banner — Bhoir Ali Boys, Navin Sheva.",
    src: "images/gallery/group/IMG-20260410-WA0026.jpg",
    featured: false,
    span: "wide",
    fit: "contain"
  },
  {
    id: "garland-mandap-full",
    type: "image",
    category: "garland",
    title: "Grand Flower Mandap & Trishul Wall",
    subtitle: "Spectacular marigold, orchid & garland decoration for the Dharmik Yatra.",
    src: "images/gallery/group/IMG-20260412-WA0006.jpg",
    featured: false,
    span: "portrait",
    portraitStage: true
  },
  {
    id: "garland-dj-rig",
    type: "image",
    category: "garland",
    title: "Grand Rose Garland & DJ Rig",
    subtitle: "Fresh red rose sacred garland mounted on the Bhoir Ali Boys board before the procession.",
    src: "images/gallery/group/IMG_20261224_212247.jpg",
    featured: false,
    span: "portrait",
    portraitStage: true
  },
  {
    id: "night-crimson-finale",
    type: "image",
    category: "group",
    title: "Temple Night Finale — Crimson Beams",
    subtitle: "All boys celebrating under dramatic crimson laser lights at Shanteshwari Devi Mandir.",
    src: "images/gallery/group/IMG-20260412-WA0089.jpg",
    featured: false,
    span: "portrait",
    portraitStage: true
  },
  {
    id: "team-devi-portrait",
    type: "image",
    category: "group",
    title: "Team with Shanteshwari Aai",
    subtitle: "Core boys posing together beside the sacred portrait & Bhoir Ali Boys board.",
    src: "images/gallery/group/IMG-20260412-WA0098.jpg",
    featured: false,
    span: "wide",
    fit: "center"
  },
  {
    id: "night-emerald-beams",
    type: "image",
    category: "group",
    title: "Brotherhood Under Emerald Lights",
    subtitle: "Energy, joy & unity illuminating the temple courtyard.",
    src: "images/gallery/group/IMG-20260412-WA0083.jpg",
    featured: false,
    span: "portrait",
    portraitStage: true
  },
  {
    id: "night-celebration-lift",
    type: "image",
    category: "group",
    title: "Yatra Night Celebration",
    subtitle: "Pure excitement and pride outside the illuminated mandir.",
    src: "images/gallery/group/IMG-20260412-WA0081.jpg",
    featured: false,
    span: "portrait",
    portraitStage: true
  },
  {
    id: "night-closeup-crew",
    type: "image",
    category: "group",
    title: "Bhoir Ali Boys — Night Crew",
    subtitle: "Smiles and energy holding the garland board beneath the lights.",
    src: "images/gallery/group/IMG-20260412-WA0079.jpg",
    featured: false,
    span: "portrait",
    portraitStage: true
  },
  {
    id: "night-garland-holders",
    type: "image",
    category: "group",
    title: "Carrying the Sacred Board",
    subtitle: "Team standing proud in front of Shanteshwari Devi Mandir.",
    src: "images/gallery/group/IMG-20260412-WA0077.jpg",
    featured: false,
    span: "portrait",
    portraitStage: true
  }
];

/* ==========================================================
   Cinematic Gallery Controller
   ========================================================== */
(function initCinematicGallery() {
  const reelStage = document.getElementById("reelStage");
  const reelStageMedia = document.getElementById("reelStageMedia");
  const reelStageTag = document.getElementById("reelStageTag");
  const reelStageCounter = document.getElementById("reelStageCounter");
  const reelStageCategory = document.getElementById("reelStageCategory");
  const reelStageTitle = document.getElementById("reelStageTitle");
  const reelStageDesc = document.getElementById("reelStageDesc");
  const reelPrevBtn = document.getElementById("reelPrevBtn");
  const reelNextBtn = document.getElementById("reelNextBtn");
  const reelWatchBtn = document.getElementById("reelWatchBtn");
  const reelPlayPauseBtn = document.getElementById("reelPlayPauseBtn");
  const reelMuteBtn = document.getElementById("reelMuteBtn");
  const reelProgressBar = document.getElementById("reelProgressBar");
  const reelChapters = document.getElementById("reelChapters");
  const cinemaGrid = document.getElementById("cinemaGrid");
  const galleryFilters = document.getElementById("galleryFilters");
  const galleryMediaInput = document.getElementById("galleryMediaInput");
  const galleryUploadCategory = document.getElementById("galleryUploadCategory");

  const cinemaModal = document.getElementById("cinemaModal");
  const cinemaModalBackdrop = document.getElementById("cinemaModalBackdrop");
  const cinemaModalClose = document.getElementById("cinemaModalClose");
  const cinemaModalCat = document.getElementById("cinemaModalCat");
  const cinemaModalTitle = document.getElementById("cinemaModalTitle");
  const cinemaModalCount = document.getElementById("cinemaModalCount");
  const cinemaModalMedia = document.getElementById("cinemaModalMedia");
  const cinemaModalCaption = document.getElementById("cinemaModalCaption");
  const cinemaModalPrev = document.getElementById("cinemaModalPrev");
  const cinemaModalNext = document.getElementById("cinemaModalNext");
  const cinemaFilmstrip = document.getElementById("cinemaFilmstrip");

  if (!reelStage || !cinemaGrid) return;

  const urlParams = new URLSearchParams(window.location.search);
  const initialCat = urlParams.get("cat");
  let activeFilter = initialCat && GALLERY_CATEGORY_META[initialCat] ? initialCat : "all";
  let stageIndex = 0;
  let modalIndex = 0;
  let activeStageVideo = null;
  let activeStageBgVideo = null;
  let stageAutoTimer = null;
  let progressTickTimer = null;
  let stageStartTime = Date.now();
  const AUTO_SLIDE_MS = 7000;

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function formatDuration(sec) {
    if (!Number.isFinite(sec) || sec <= 0) return "";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function getCategoryMeta(cat) {
    return GALLERY_CATEGORY_META[cat] || GALLERY_CATEGORY_META.group;
  }

  function getFilteredItems() {
    if (activeFilter === "all") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }

  function createPosterElement(item) {
    const meta = getCategoryMeta(item.category);
    const poster = document.createElement("div");
    poster.className = `cinema-poster ${meta.theme}`;
    const fileLabel = item.isLocalPreview ? item.fileName || "Live Preview" : item.src;
    poster.innerHTML = `
      <div class="poster-icon" aria-hidden="true">${item.type === "video" ? "🎬" : meta.icon}</div>
      <span class="poster-file">${fileLabel}</span>
    `;
    return poster;
  }

  function updateFilterCounts() {
    const counts = { all: GALLERY_ITEMS.length, garland: 0, dance: 0, group: 0 };
    GALLERY_ITEMS.forEach((item) => {
      if (counts[item.category] !== undefined) counts[item.category] += 1;
    });
    Object.keys(counts).forEach((key) => {
      const el = document.querySelector(`[data-count-for="${key}"]`);
      if (el) el.textContent = String(counts[key]);
    });
  }

  function syncFilterButtons() {
    galleryFilters.querySelectorAll(".cinema-filter-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.galleryFilter === activeFilter);
    });
  }

  function renderChapters() {
    if (!reelChapters) return;
    reelChapters.innerHTML = "";
    const featuredItems = GALLERY_ITEMS
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => item.featured && item.chapterLabel);

    featuredItems.forEach(({ item, index }) => {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = `chapter-pill ${index === stageIndex ? "active" : ""}`.trim();
      const icon = item.type === "video" ? "▶" : "✦";
      pill.innerHTML = `<span aria-hidden="true">${icon}</span> ${item.chapterLabel}`;
      pill.addEventListener("click", () => {
        stageIndex = index;
        renderStage();
      });
      reelChapters.appendChild(pill);
    });
  }

  function triggerShutterAnimation() {
    reelStageMedia.classList.remove("shutter-in");
    void reelStageMedia.offsetWidth; // Restart keyframe cleanly
    reelStageMedia.classList.add("shutter-in");
  }

  function clearStageTimers() {
    clearTimeout(stageAutoTimer);
    clearInterval(progressTickTimer);
  }

  function scheduleStageAutoAdvance() {
    clearStageTimers();
    if (cinemaModal.classList.contains("open")) return;
    stageStartTime = Date.now();
    reelProgressBar.style.width = "0%";
    progressTickTimer = setInterval(() => {
      const pct = Math.min(((Date.now() - stageStartTime) / AUTO_SLIDE_MS) * 100, 100);
      reelProgressBar.style.width = `${pct}%`;
    }, 120);
    stageAutoTimer = setTimeout(() => {
      stageIndex = (stageIndex + 1) % GALLERY_ITEMS.length;
      renderStage();
    }, AUTO_SLIDE_MS);
  }

  function renderStage() {
    if (!GALLERY_ITEMS.length) return;
    stageIndex = (stageIndex + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[stageIndex];
    const meta = getCategoryMeta(item.category);

    clearStageTimers();
    if (activeStageBgVideo) {
      activeStageBgVideo.pause();
      activeStageBgVideo = null;
    }
    if (activeStageVideo) {
      activeStageVideo.pause();
      activeStageVideo = null;
    }

    reelStageMedia.innerHTML = "";
    reelPlayPauseBtn.hidden = true;
    reelMuteBtn.hidden = true;
    reelProgressBar.style.width = "0%";

    reelStageTag.textContent =
      item.id === "main-trailer-gulal"
        ? "★ Main Trailer Reel"
        : item.type === "video"
        ? "★ Featured Reel"
        : "★ Featured Photo";
    reelStageCounter.textContent = `${pad2(stageIndex + 1)} / ${pad2(GALLERY_ITEMS.length)}`;
    reelStageCategory.textContent = meta.label;
    reelStageTitle.textContent = item.title;
    reelStageDesc.textContent = item.subtitle;
    reelWatchBtn.textContent = item.type === "video" ? "▶ Watch Fullscreen" : "🔍 View Fullscreen";

    renderChapters();
    triggerShutterAnimation();

    if (item.type === "video") {
      const video = document.createElement("video");
      video.src = item.src;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.autoplay = true;
      video.preload = "auto";

      const fallbackToPoster = () => {
        activeStageVideo = null;
        activeStageBgVideo = null;
        reelPlayPauseBtn.hidden = true;
        reelMuteBtn.hidden = true;
        reelStageMedia.innerHTML = "";
        reelStageMedia.appendChild(createPosterElement(item));
        scheduleStageAutoAdvance();
      };

      video.addEventListener("error", fallbackToPoster);

      video.addEventListener("loadedmetadata", () => {
        const isVertical = video.videoHeight > video.videoWidth;
        if (isVertical) {
          const wrap = document.createElement("div");
          wrap.className = "reel-stage-portrait-wrap";

          const bgVideo = document.createElement("video");
          bgVideo.src = item.src;
          bgVideo.muted = true;
          bgVideo.loop = true;
          bgVideo.playsInline = true;
          bgVideo.autoplay = true;
          bgVideo.className = "reel-stage-video-bg";
          bgVideo.setAttribute("aria-hidden", "true");

          video.className = "reel-stage-video-fg";
          wrap.appendChild(bgVideo);
          wrap.appendChild(video);
          reelStageMedia.innerHTML = "";
          reelStageMedia.appendChild(wrap);
          activeStageBgVideo = bgVideo;
          bgVideo.play().catch(() => {});
          video.play().catch(() => {});
        }
      });

      video.addEventListener("loadeddata", () => {
        activeStageVideo = video;
        reelPlayPauseBtn.hidden = false;
        reelMuteBtn.hidden = false;
        reelPlayPauseBtn.textContent = "⏸ Pause";
        reelMuteBtn.textContent = video.muted ? "🔇 Unmute" : "🔊 Mute";
        video.play().catch(() => {
          reelPlayPauseBtn.textContent = "▶ Play";
        });
      });

      video.addEventListener("play", () => {
        if (activeStageBgVideo) {
          activeStageBgVideo.currentTime = video.currentTime;
          activeStageBgVideo.play().catch(() => {});
        }
      });

      video.addEventListener("pause", () => {
        if (activeStageBgVideo) activeStageBgVideo.pause();
      });

      video.addEventListener("timeupdate", () => {
        if (video.duration && !Number.isNaN(video.duration)) {
          const pct = (video.currentTime / video.duration) * 100;
          reelProgressBar.style.width = `${pct}%`;
        }
      });

      reelStageMedia.appendChild(video);
    } else if (item.portraitStage || item.fit === "contain") {
      const wrap = document.createElement("div");
      wrap.className = "reel-stage-portrait-wrap";

      const bgImg = document.createElement("img");
      bgImg.src = item.src;
      bgImg.alt = "";
      bgImg.className = "reel-stage-portrait-bg";

      const fgImg = document.createElement("img");
      fgImg.src = item.src;
      fgImg.alt = item.title;
      fgImg.className = "reel-stage-portrait-fg";
      if (item.fit === "contain") {
        fgImg.style.height = "auto";
        fgImg.style.maxWidth = "92%";
        fgImg.style.maxHeight = "88%";
      }
      fgImg.addEventListener("error", () => {
        reelStageMedia.innerHTML = "";
        reelStageMedia.appendChild(createPosterElement(item));
      });

      wrap.appendChild(bgImg);
      wrap.appendChild(fgImg);
      reelStageMedia.appendChild(wrap);
      scheduleStageAutoAdvance();
    } else {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.title;
      img.className = "ken-burns";
      img.addEventListener("error", () => {
        reelStageMedia.innerHTML = "";
        reelStageMedia.appendChild(createPosterElement(item));
      });
      reelStageMedia.appendChild(img);
      scheduleStageAutoAdvance();
    }
  }

  reelPrevBtn.addEventListener("click", () => {
    stageIndex -= 1;
    renderStage();
  });

  reelNextBtn.addEventListener("click", () => {
    stageIndex += 1;
    renderStage();
  });

  reelWatchBtn.addEventListener("click", () => {
    openCinemaModal(GALLERY_ITEMS[stageIndex].id);
  });

  reelPlayPauseBtn.addEventListener("click", () => {
    if (!activeStageVideo) return;
    if (activeStageVideo.paused) {
      activeStageVideo.play().catch(() => {});
      reelPlayPauseBtn.textContent = "⏸ Pause";
    } else {
      activeStageVideo.pause();
      reelPlayPauseBtn.textContent = "▶ Play";
    }
  });

  reelMuteBtn.addEventListener("click", () => {
    if (!activeStageVideo) return;
    activeStageVideo.muted = !activeStageVideo.muted;
    reelMuteBtn.textContent = activeStageVideo.muted ? "🔇 Unmute" : "🔊 Mute";
  });

  function attachCardTilt(card) {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) return;

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 9;
      const rotateX = (0.5 - y) * 9;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      card.style.setProperty("--gx", `${x * 100}%`);
      card.style.setProperty("--gy", `${y * 100}%`);
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  }

  const cardRevealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("scroll-hidden");
          entry.target.classList.add("scroll-in");
          cardRevealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  function renderGrid() {
    cinemaGrid.innerHTML = "";
    const items = getFilteredItems();

    items.forEach((item, idx) => {
      const meta = getCategoryMeta(item.category);
      const card = document.createElement("article");
      const spanClass =
        item.span === "wide" ? "span-wide" : item.span === "portrait" ? "span-portrait" : "";
      card.className = `cinema-card scroll-hidden ${spanClass}`.trim();
      card.style.transitionDelay = `${Math.min((idx % 6) * 0.05, 0.28)}s`;
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Open ${item.title}`);

      const mediaWrap = document.createElement("div");
      mediaWrap.className = "cinema-card-media";

      const badge = document.createElement("span");
      badge.className = `cinema-card-badge ${item.type === "video" ? "video" : ""}`.trim();
      badge.innerHTML =
        item.type === "video"
          ? `▶ REEL <span class="eq-bars" aria-hidden="true"><i></i><i></i><i></i></span>`
          : `${meta.icon} PHOTO`;

      let previewVideo = null;
      let durationPill = null;

      if (item.type === "video") {
        const video = document.createElement("video");
        video.src = item.src;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = "metadata";

        video.addEventListener("loadedmetadata", () => {
          const dur = formatDuration(video.duration);
          if (dur && !durationPill) {
            durationPill = document.createElement("span");
            durationPill.className = "cinema-card-duration";
            durationPill.textContent = dur;
            card.appendChild(durationPill);
          }
        });

        video.addEventListener("error", () => {
          previewVideo = null;
          mediaWrap.innerHTML = "";
          mediaWrap.appendChild(createPosterElement(item));
        });

        previewVideo = video;
        mediaWrap.appendChild(video);
      } else {
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.title;
        img.loading = "lazy";
        if (item.fit === "contain") img.className = "fit-contain";
        else if (item.fit === "center") img.className = "fit-center";
        img.addEventListener("error", () => {
          mediaWrap.innerHTML = "";
          mediaWrap.appendChild(createPosterElement(item));
        });
        mediaWrap.appendChild(img);
      }

      const glare = document.createElement("div");
      glare.className = "cinema-card-glare";
      const shade = document.createElement("div");
      shade.className = "cinema-card-shade";
      const corners = document.createElement("div");
      corners.className = "cinema-card-corners";

      const info = document.createElement("div");
      info.className = "cinema-card-info";
      info.innerHTML = `
        <span class="cinema-card-cat">${meta.label}</span>
        <h3>${item.title}</h3>
        <p>${item.subtitle}</p>
      `;

      card.appendChild(mediaWrap);
      card.appendChild(shade);
      card.appendChild(glare);
      card.appendChild(corners);
      card.appendChild(badge);

      if (item.type === "video") {
        const playOrb = document.createElement("div");
        playOrb.className = "cinema-play-orb";
        playOrb.setAttribute("aria-hidden", "true");
        playOrb.textContent = "▶";
        card.appendChild(playOrb);

        card.addEventListener("mouseenter", () => {
          if (previewVideo) {
            previewVideo.play().then(() => card.classList.add("is-playing")).catch(() => {});
          }
        });

        card.addEventListener("mouseleave", () => {
          if (previewVideo) {
            previewVideo.pause();
            card.classList.remove("is-playing");
          }
        });
      }

      card.appendChild(info);
      attachCardTilt(card);

      card.addEventListener("click", () => openCinemaModal(item.id));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openCinemaModal(item.id);
        }
      });

      cinemaGrid.appendChild(card);
      cardRevealObserver.observe(card);
    });
  }

  function renderFilmstrip() {
    cinemaFilmstrip.innerHTML = "";
    GALLERY_ITEMS.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filmstrip-thumb ${idx === modalIndex ? "active" : ""}`.trim();
      btn.setAttribute("aria-label", item.title);

      const meta = getCategoryMeta(item.category);
      if (item.type === "video") {
        const vid = document.createElement("video");
        vid.src = item.src;
        vid.muted = true;
        vid.preload = "metadata";
        vid.addEventListener("error", () => {
          btn.innerHTML = `<span class="thumb-icon" aria-hidden="true">🎬</span>`;
        });
        btn.appendChild(vid);
      } else {
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.title;
        img.addEventListener("error", () => {
          btn.innerHTML = `<span class="thumb-icon" aria-hidden="true">${meta.icon}</span>`;
        });
        btn.appendChild(img);
      }

      btn.addEventListener("click", () => {
        modalIndex = idx;
        renderModalContent();
      });

      cinemaFilmstrip.appendChild(btn);
    });
  }

  function renderModalContent() {
    const item = GALLERY_ITEMS[modalIndex];
    if (!item) return;
    const meta = getCategoryMeta(item.category);

    cinemaModalCat.textContent = meta.label;
    cinemaModalTitle.textContent = item.title;
    cinemaModalCaption.textContent = item.subtitle;
    cinemaModalCount.textContent = `${pad2(modalIndex + 1)} / ${pad2(GALLERY_ITEMS.length)}`;
    cinemaModalMedia.innerHTML = "";

    if (item.type === "video") {
      const video = document.createElement("video");
      video.src = item.src;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.addEventListener("error", () => {
        cinemaModalMedia.innerHTML = "";
        cinemaModalMedia.appendChild(createPosterElement(item));
      });
      cinemaModalMedia.appendChild(video);
    } else {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.title;
      img.addEventListener("error", () => {
        cinemaModalMedia.innerHTML = "";
        cinemaModalMedia.appendChild(createPosterElement(item));
      });
      cinemaModalMedia.appendChild(img);
    }

    cinemaFilmstrip.querySelectorAll(".filmstrip-thumb").forEach((thumb, idx) => {
      thumb.classList.toggle("active", idx === modalIndex);
      if (idx === modalIndex) {
        thumb.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    });
  }

  function openCinemaModal(itemId) {
    const foundIdx = GALLERY_ITEMS.findIndex((x) => x.id === itemId);
    modalIndex = foundIdx >= 0 ? foundIdx : 0;
    clearStageTimers();
    if (activeStageVideo) activeStageVideo.pause();
    if (activeStageBgVideo) activeStageBgVideo.pause();
    cinemaModal.classList.add("open");
    cinemaModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    renderFilmstrip();
    renderModalContent();
  }

  function closeCinemaModal() {
    cinemaModal.classList.remove("open");
    cinemaModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    cinemaModalMedia.innerHTML = "";
    if (activeStageVideo) {
      activeStageVideo.play().catch(() => {});
      reelPlayPauseBtn.textContent = "⏸ Pause";
    } else {
      scheduleStageAutoAdvance();
    }
  }

  cinemaModalClose.addEventListener("click", closeCinemaModal);
  cinemaModalBackdrop.addEventListener("click", closeCinemaModal);
  cinemaModalPrev.addEventListener("click", () => {
    modalIndex = (modalIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    renderModalContent();
  });
  cinemaModalNext.addEventListener("click", () => {
    modalIndex = (modalIndex + 1) % GALLERY_ITEMS.length;
    renderModalContent();
  });

  document.addEventListener("keydown", (e) => {
    if (!cinemaModal.classList.contains("open")) return;
    if (e.key === "Escape") closeCinemaModal();
    if (e.key === "ArrowLeft") {
      modalIndex = (modalIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
      renderModalContent();
    }
    if (e.key === "ArrowRight") {
      modalIndex = (modalIndex + 1) % GALLERY_ITEMS.length;
      renderModalContent();
    }
    if (e.key === " ") {
      const vid = cinemaModalMedia.querySelector("video");
      if (vid) {
        e.preventDefault();
        if (vid.paused) vid.play().catch(() => {});
        else vid.pause();
      }
    }
  });

  galleryFilters.querySelectorAll(".cinema-filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.galleryFilter;
      syncFilterButtons();
      renderGrid();
    });
  });

  galleryMediaInput.addEventListener("change", (event) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;
    const category = galleryUploadCategory.value;
    const meta = getCategoryMeta(category);

    files.forEach((file, idx) => {
      const isVideo = file.type.startsWith("video/");
      const objectUrl = URL.createObjectURL(file);
      const cleanName = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
      GALLERY_ITEMS.unshift({
        id: `preview-${Date.now()}-${idx}`,
        type: isVideo ? "video" : "image",
        category,
        title: cleanName || `${meta.label} Preview`,
        subtitle: `Live preview • ${file.name}`,
        src: objectUrl,
        fileName: file.name,
        isLocalPreview: true,
        featured: true,
        span: isVideo ? "wide" : "normal",
        portraitStage: false
      });
    });

    updateFilterCounts();
    activeFilter = "all";
    syncFilterButtons();
    stageIndex = 0;
    renderStage();
    renderGrid();
    galleryMediaInput.value = "";
  });

  // Scroll-linked cinematic parallax on the Featured Reel Stage
  let parallaxTicking = false;
  function updateReelParallax() {
    parallaxTicking = false;
    const rect = reelStage.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    if (rect.bottom < 0 || rect.top > vh) return;
    const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
    const shiftY = Math.max(-22, Math.min(22, progress * -28));
    reelStageMedia.style.transform = `translate3d(0, ${shiftY}px, 0) scale(1.06)`;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!parallaxTicking) {
        parallaxTicking = true;
        requestAnimationFrame(updateReelParallax);
      }
    },
    { passive: true }
  );

  updateFilterCounts();
  syncFilterButtons();
  renderStage();
  renderGrid();
  updateReelParallax();
})();
