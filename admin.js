/* ==========================================================
   Bhoir Ali Boys — Hidden Admin Dashboard Logic
   Syncs live with index.html via localStorage
   ========================================================== */

const STORAGE_KEY = "bab_site_data_v1";
const PIN_KEY = "bab_admin_pin_v1";
const SESSION_KEY = "bab_admin_unlocked_v1";

const DEFAULT_EXPENSES = [
  { item: "Dj", amount: 0, note: "" },
  { item: "Generator", amount: 0, note: "" },
  { item: "Tshirts", amount: 0, note: "" },
  { item: "Haar", amount: 0, note: "" },
  { item: "Veni", amount: 0, note: "" },
  { item: "Oti", amount: 0, note: "" },
  { item: "Fala", amount: 0, note: "" },
  { item: "Saree", amount: 0, note: "" },
  { item: "Mithai", amount: 0, note: "" },
  { item: "Donation", amount: 0, note: "" },
  { item: "Fireworks", amount: 0, note: "" },
  { item: "Naav", amount: 0, note: "" },
  { item: "Extra Expense", amount: 0, note: "", isExtra: true, title: "" }
];

const DEFAULT_DATA = {
  mantra: "॥ श्री शांतेश्वरी देवी प्रसन्न ॥",
  groupName: "Bhoir Ali Boys",
  yatraDate: "2027-01-26T09:00",
  location: "Bhoir Ali, Maharashtra",
  phone: "+91 98XXX XXXXX",
  instagram: "@bhoiraliboys",
  showFooterAdminLink: false,
  groupPhoto: "",
  groupPhotoFit: "cover",
  memberLists: [],
  expenses: structuredClone(DEFAULT_EXPENSES),
  schedule: [
    {
      time: "Morning",
      title: "Pooja & Garland Setup",
      description: "Gathering at Bhoir Ali, preparing the garland & sound setup."
    },
    {
      time: "Afternoon",
      title: "DJ Procession & Dance",
      description: "Taking the sacred garland with DJ music, dance, and joy."
    },
    {
      time: "Evening",
      title: "Crackers & Shanteshwari Devi Darshan",
      description: "Grand fireworks welcome, garland offering, and Shanteshwari Devi Darshan."
    }
  ],
  committee: [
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
  ]
};

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_DATA);
    const parsed = JSON.parse(raw);
    let memberLists = Array.isArray(parsed.memberLists) ? parsed.memberLists : [];
    // Migrate legacy single membersList into a yearly list if present
    if (!memberLists.length && Array.isArray(parsed.membersList) && parsed.membersList.length) {
      memberLists = [
        {
          id: `list_${Date.now()}`,
          name: `Yatra ${new Date().getFullYear()}`,
          createdAt: new Date().toISOString(),
          members: parsed.membersList
        }
      ];
    }
    const expenses =
      Array.isArray(parsed.expenses) && parsed.expenses.length
        ? [...parsed.expenses]
        : structuredClone(DEFAULT_EXPENSES);
    DEFAULT_EXPENSES.forEach((def) => {
      if (!expenses.some((e) => String(e.item).toLowerCase() === def.item.toLowerCase())) {
        expenses.push(structuredClone(def));
      }
    });
    return {
      ...structuredClone(DEFAULT_DATA),
      ...parsed,
      schedule: Array.isArray(parsed.schedule) ? parsed.schedule : structuredClone(DEFAULT_DATA.schedule),
      committee: Array.isArray(parsed.committee) ? parsed.committee : structuredClone(DEFAULT_DATA.committee),
      memberLists,
      expenses
    };
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    showToast("Storage full! Try a smaller image.", true);
    return false;
  }
}

function getPin() {
  return localStorage.getItem(PIN_KEY) || "1234";
}

let state = loadData();

/* Toast helper */
const toastEl = document.getElementById("toast");
let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

/* Resize image to keep localStorage lightweight */
function compressImage(file, maxSize = 900, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = (e) => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

/* ==========================================================
   Lock / Unlock / Hide Flow
   ========================================================== */
const lockScreen = document.getElementById("lockScreen");
const adminShell = document.getElementById("adminShell");
const loginForm = document.getElementById("loginForm");
const pinInput = document.getElementById("pinInput");
const lockError = document.getElementById("lockError");

function unlockDashboard() {
  sessionStorage.setItem(SESSION_KEY, "1");
  lockScreen.classList.add("hidden");
  adminShell.classList.remove("hidden");
  hydrateAll();
}

function lockAndHide() {
  sessionStorage.removeItem(SESSION_KEY);
  state.showFooterAdminLink = false;
  saveData(state);
  adminShell.classList.add("hidden");
  lockScreen.classList.remove("hidden");
  pinInput.value = "";
  lockError.textContent = "";
  window.location.href = "index.html";
}

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (pinInput.value.trim() === getPin()) {
    lockError.textContent = "";
    unlockDashboard();
  } else {
    lockError.textContent = "Incorrect PIN. Demo default is 1234.";
    pinInput.select();
  }
});

document.getElementById("hideAdminBtn").addEventListener("click", lockAndHide);

/* Tabs */
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
    if (btn.dataset.tab === "members-list") {
      showListDirectory();
    } else if (btn.dataset.tab === "expenses") {
      renderExpenses();
    }
  });
});

/* ==========================================================
   General Event & Contact Form
   ========================================================== */
const fieldMantra = document.getElementById("fieldMantra");
const fieldGroupName = document.getElementById("fieldGroupName");
const fieldYatraDate = document.getElementById("fieldYatraDate");
const fieldLocation = document.getElementById("fieldLocation");
const fieldPhone = document.getElementById("fieldPhone");
const fieldInstagram = document.getElementById("fieldInstagram");

function hydrateGeneral() {
  fieldMantra.value = state.mantra;
  fieldGroupName.value = state.groupName;
  fieldYatraDate.value = (state.yatraDate || "").slice(0, 16);
  fieldLocation.value = state.location;
  fieldPhone.value = state.phone;
  fieldInstagram.value = state.instagram;
}

document.getElementById("generalForm").addEventListener("submit", (e) => {
  e.preventDefault();
  state.mantra = fieldMantra.value.trim() || DEFAULT_DATA.mantra;
  state.groupName = fieldGroupName.value.trim() || DEFAULT_DATA.groupName;
  state.yatraDate = fieldYatraDate.value || DEFAULT_DATA.yatraDate;
  state.location = fieldLocation.value.trim();
  state.phone = fieldPhone.value.trim();
  state.instagram = fieldInstagram.value.trim();
  if (saveData(state)) showToast("Event details saved!");
});

/* ==========================================================
   Committee Members Manager
   ========================================================== */
const membersAdminList = document.getElementById("membersAdminList");
const memberModal = document.getElementById("memberModal");
const memberForm = document.getElementById("memberForm");
const modalPhotoPreview = document.getElementById("modalPhotoPreview");
const modalPhotoInput = document.getElementById("modalPhotoInput");

const editMemberIndex = document.getElementById("editMemberIndex");
const fieldMemberName = document.getElementById("fieldMemberName");
const fieldMemberNameMr = document.getElementById("fieldMemberNameMr");
const autoMarathiToggle = document.getElementById("autoMarathiToggle");
const generateMarathiBtn = document.getElementById("generateMarathiBtn");
const marathiStatus = document.getElementById("marathiStatus");
const fieldMemberInitials = document.getElementById("fieldMemberInitials");
const fieldMemberDesignation = document.getElementById("fieldMemberDesignation");
const fieldMemberLocal = document.getElementById("fieldMemberLocal");
const fieldMemberCategory = document.getElementById("fieldMemberCategory");
const fieldMemberPhotoPath = document.getElementById("fieldMemberPhotoPath");
const mrDesignationChips = document.getElementById("mrDesignationChips");

let tempMemberPhoto = "";

function setModalPreview(src, initials = "Photo") {
  if (src) {
    modalPhotoPreview.innerHTML = `<img src="${src}" alt="Preview" />`;
    const img = modalPhotoPreview.querySelector("img");
    img.addEventListener("error", () => {
      modalPhotoPreview.innerHTML = `<span>${initials}</span>`;
    });
  } else {
    modalPhotoPreview.innerHTML = `<span>${initials}</span>`;
  }
}

function renderMembersAdmin() {
  membersAdminList.innerHTML = "";

  if (!state.committee.length) {
    membersAdminList.innerHTML = `<div class="card"><p class="helper-text">No committee members yet. Click "+ Add Member" above.</p></div>`;
    return;
  }

  state.committee.forEach((m, index) => {
    const primaryName = m.name || m.nameMr || "Unnamed Member";
    const secondaryName = m.name && m.nameMr ? ` <span class="member-name-mr-admin">${m.nameMr}</span>` : "";
    const roleLabel =
      m.designation && m.localRole
        ? `${m.designation} · ${m.localRole}`
        : m.designation || m.localRole || "Member";

    const row = document.createElement("div");
    row.className = "member-row";
    row.innerHTML = `
      <div class="member-thumb">
        <img src="${m.photo}" alt="${primaryName}" />
      </div>
      <div class="member-info">
        <strong>${primaryName}${secondaryName}</strong>
        <small>${roleLabel} · <em>${m.category}</em></small>
      </div>
      <div class="member-row-actions">
        <button type="button" class="icon-btn" data-action="up" data-index="${index}" title="Move up">↑</button>
        <button type="button" class="icon-btn" data-action="down" data-index="${index}" title="Move down">↓</button>
        <button type="button" class="btn btn-secondary btn-sm" data-action="edit" data-index="${index}">Edit</button>
        <button type="button" class="btn btn-danger-outline btn-sm" data-action="delete" data-index="${index}">Delete</button>
      </div>
    `;

    const img = row.querySelector("img");
    const thumb = row.querySelector(".member-thumb");
    img.addEventListener("error", () => {
      thumb.textContent = m.initials || "MM";
    });

    membersAdminList.appendChild(row);
  });
}

membersAdminList.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const idx = Number(btn.dataset.index);
  const action = btn.dataset.action;

  if (action === "up" && idx > 0) {
    [state.committee[idx - 1], state.committee[idx]] = [state.committee[idx], state.committee[idx - 1]];
    saveData(state);
    renderMembersAdmin();
  } else if (action === "down" && idx < state.committee.length - 1) {
    [state.committee[idx + 1], state.committee[idx]] = [state.committee[idx], state.committee[idx + 1]];
    saveData(state);
    renderMembersAdmin();
  } else if (action === "edit") {
    openMemberModal(idx);
  } else if (action === "delete") {
    const displayLabel = state.committee[idx].name || state.committee[idx].nameMr || "this member";
    if (confirm(`Remove "${displayLabel}"?`)) {
      state.committee.splice(idx, 1);
      saveData(state);
      renderMembersAdmin();
      showToast("Member removed.");
    }
  }
});

function openMemberModal(index = null) {
  const isEdit = index !== null;
  document.getElementById("memberModalTitle").textContent = isEdit
    ? "Edit Committee Member"
    : "Add Committee Member";
  editMemberIndex.value = isEdit ? String(index) : "";

  if (isEdit) {
    const m = state.committee[index];
    fieldMemberName.value = m.name;
    if (fieldMemberNameMr) fieldMemberNameMr.value = m.nameMr || "";
    if (marathiStatus) marathiStatus.textContent = "";
    fieldMemberInitials.value = m.initials || "";
    fieldMemberDesignation.value = m.designation;
    fieldMemberLocal.value = m.localRole || "";
    fieldMemberCategory.value = m.category || "volunteers";
    tempMemberPhoto = m.photo && m.photo.startsWith("data:") ? m.photo : "";
    fieldMemberPhotoPath.value = tempMemberPhoto ? "" : (m.photo || "");
    setModalPreview(m.photo, m.initials || "Photo");
  } else {
    memberForm.reset();
    if (fieldMemberNameMr) fieldMemberNameMr.value = "";
    if (autoMarathiToggle) autoMarathiToggle.checked = true;
    if (marathiStatus) marathiStatus.textContent = "";
    tempMemberPhoto = "";
    fieldMemberCategory.value = "volunteers";
    setModalPreview("", "Photo");
  }

  memberModal.classList.add("open");
  memberModal.setAttribute("aria-hidden", "false");
}

function closeMemberModal() {
  memberModal.classList.remove("open");
  memberModal.setAttribute("aria-hidden", "true");
}

document.getElementById("addMemberBtn").addEventListener("click", () => openMemberModal(null));
document.getElementById("closeMemberModal").addEventListener("click", closeMemberModal);
document.getElementById("cancelMemberBtn").addEventListener("click", closeMemberModal);
memberModal.addEventListener("click", (e) => {
  if (e.target === memberModal) closeMemberModal();
});

modalPhotoInput.addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  tempMemberPhoto = await compressImage(file, 450, 0.8);
  fieldMemberPhotoPath.value = "";
  setModalPreview(tempMemberPhoto);
  modalPhotoInput.value = "";
});

fieldMemberPhotoPath.addEventListener("input", () => {
  tempMemberPhoto = "";
  setModalPreview(fieldMemberPhotoPath.value.trim(), fieldMemberInitials.value || "Photo");
});

if (mrDesignationChips) {
  mrDesignationChips.addEventListener("click", (e) => {
    const chip = e.target.closest(".mr-chip");
    if (!chip) return;
    fieldMemberLocal.value = chip.dataset.mr || "";
    if (!fieldMemberDesignation.value.trim() && chip.dataset.en) {
      fieldMemberDesignation.value = chip.dataset.en;
    }
    fieldMemberLocal.focus();
  });
}

/* ==========================================================
   English -> Marathi Auto Name Transliteration (Hybrid)
   Uses Google Input Tools Marathi API when online, with a
   smart offline Marathi dictionary + phonetic fallback.
   ========================================================== */
const MARATHI_NAME_DICT = {
  bhoir: "भोईर", patil: "पाटील", mhatre: "म्हात्रे", koli: "कोळी",
  deshmukh: "देशमुख", pawar: "पवार", jadhav: "जाधव", shinde: "शिंदे",
  gaikwad: "गायकवाड", kadam: "कदम", sawant: "सावंत", more: "मोरे",
  chavan: "चव्हाण", thorat: "थोरात", gharat: "घरत", thakur: "ठाकूर",
  tandel: "तांडेल", kharpatil: "खारपाटील", naik: "नाईक", raut: "राऊत",
  mali: "माळी", bhosale: "भोसले", kulkarni: "कुलकर्णी", joshi: "जोशी",
  rajesh: "राजेश", chinmay: "चिन्मय", omkar: "ओंकार", rohit: "रोहित",
  sagar: "सागर", akshay: "अक्षय", prasad: "प्रसाद", saurabh: "सौरभ",
  shubham: "शुभम", harsh: "हर्ष", harshal: "हर्षल", aditya: "आदित्य",
  nikhil: "निखिल", sanket: "संकेत", pranav: "प्रणव", prathamesh: "प्रथमेश",
  rahul: "राहुल", vishal: "विशाल", amit: "अमित", sumit: "सुमित",
  ganesh: "गणेश", mahesh: "महेश", suresh: "सुरेश", ramesh: "रमेश",
  dinesh: "दिनेश", sandeep: "संदीप", sandip: "संदीप", pradeep: "प्रदीप",
  avinash: "अविनाश", tejas: "तेजस", yash: "यश", sahil: "साहिल",
  swapnil: "स्वप्नील", amol: "अमोल", aniket: "अनिकेत", tanmay: "तन्मय",
  vivek: "विवेक", kiran: "किरण", nilesh: "निलेश", rupesh: "रुपेश",
  shailesh: "शैलेश", santosh: "संतोष", deepak: "दीपक", vinod: "विनोद",
  sanjay: "संजय", vijay: "विजय", ajay: "अजय", manoj: "मनोज",
  sachin: "सचिन", narendra: "नरेंद्र", devendra: "देवेंद्र", ravindra: "रवींद्र",
  vaibhav: "वैभव", mayur: "मयूर", krunal: "कृणाल", kunal: "कुणाल",
  tushar: "तुषार", rushikesh: "ऋषिकेश", hrishikesh: "हृषिकेश", shreyash: "श्रेयश",
  vedant: "वेदांत", atharva: "अथर्व", siddharth: "सिद्धार्थ", saurav: "सौरव",
  pratik: "प्रतीक", kartik: "कार्तिक", rishi: "ऋषी", parth: "पार्थ",
  suraj: "सूरज", akash: "आकाश", vikas: "विकास", anil: "अनिल",
  sunil: "सुनील", ashok: "अशोक", prakash: "प्रकाश", ganpat: "गणपत",
  shankar: "शंकर", narayan: "नारायण", krishna: "कृष्ण", vitthal: "विठ्ठल",
  ram: "राम", shyam: "श्याम", om: "ओम", sai: "साई", raj: "राज",
  jay: "जय", shree: "श्री", shri: "श्री", aai: "आई", baba: "बाबा"
};

function phoneticWordToDevanagari(rawWord) {
  const lower = rawWord.toLowerCase().replace(/[^a-z]/g, "");
  if (!lower) return rawWord;
  if (MARATHI_NAME_DICT[lower]) return MARATHI_NAME_DICT[lower];

  const consonants = [
    ["ksh", "क्ष"], ["gny", "ज्ञ"], ["dny", "ज्ञ"], ["kh", "ख"], ["gh", "घ"],
    ["ch", "च"], ["jh", "झ"], ["th", "थ"], ["dh", "ध"], ["ph", "फ"],
    ["bh", "भ"], ["sh", "श"], ["ng", "ंग"],
    ["k", "क"], ["g", "ग"], ["c", "क"], ["j", "ज"], ["t", "त"],
    ["d", "द"], ["n", "न"], ["p", "प"], ["f", "फ"], ["b", "ब"],
    ["m", "म"], ["y", "य"], ["r", "र"], ["l", "ल"], ["v", "व"],
    ["w", "व"], ["s", "स"], ["h", "ह"], ["z", "झ"], ["q", "क"], ["x", "क्स"]
  ];
  const vowelsStart = [
    ["aa", "आ"], ["ee", "ई"], ["oo", "ऊ"], ["ai", "ऐ"], ["au", "औ"],
    ["ou", "औ"], ["ei", "ए"], ["a", "अ"], ["i", "इ"], ["u", "उ"],
    ["e", "ए"], ["o", "ओ"]
  ];
  const matras = [
    ["aa", "ा"], ["ee", "ी"], ["oo", "ू"], ["ai", "ै"], ["au", "ौ"],
    ["ou", "ौ"], ["ei", "े"], ["a", ""], ["i", "ि"], ["u", "ु"],
    ["e", "े"], ["o", "ो"]
  ];

  let i = 0;
  let out = "";
  let prevWasConsonant = false;

  while (i < lower.length) {
    let matched = false;

    if (!prevWasConsonant) {
      for (const [k, v] of vowelsStart) {
        if (lower.startsWith(k, i)) {
          out += v;
          i += k.length;
          prevWasConsonant = false;
          matched = true;
          break;
        }
      }
      if (matched) continue;
    } else {
      for (const [k, v] of matras) {
        if (lower.startsWith(k, i)) {
          out += v;
          i += k.length;
          prevWasConsonant = false;
          matched = true;
          break;
        }
      }
      if (matched) continue;
    }

    for (const [k, v] of consonants) {
      if (lower.startsWith(k, i)) {
        if (prevWasConsonant) out += "्";
        out += v;
        i += k.length;
        prevWasConsonant = true;
        matched = true;
        break;
      }
    }
    if (!matched) {
      out += lower[i];
      i += 1;
      prevWasConsonant = false;
    }
  }
  return out;
}

function offlineTransliterateMarathi(text) {
  return text
    .trim()
    .split(/\s+/)
    .map(phoneticWordToDevanagari)
    .join(" ");
}

let mrReqSeq = 0;
let mrDebounceTimer = null;

async function generateMarathiName(force = false) {
  if (!fieldMemberName || !fieldMemberNameMr) return;
  if (!force && autoMarathiToggle && !autoMarathiToggle.checked) return;

  const englishText = fieldMemberName.value.trim();
  if (!englishText) {
    if (marathiStatus) marathiStatus.textContent = "";
    if (autoMarathiToggle && autoMarathiToggle.checked) fieldMemberNameMr.value = "";
    return;
  }

  const reqId = ++mrReqSeq;
  if (marathiStatus) marathiStatus.textContent = "Generating…";

  try {
    const url = `https://inputtools.google.com/request?text=${encodeURIComponent(englishText)}&itc=mr-t-i0-und&num=1&cp=0&cs=1&ie=utf-8&oe=utf-8&app=demopage`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);

    if (!res.ok) throw new Error("API error");
    const data = await res.json();
    if (reqId !== mrReqSeq) return;

    if (data?.[0] === "SUCCESS" && Array.isArray(data[1])) {
      const converted = data[1]
        .map((seg) => (Array.isArray(seg[1]) && seg[1][0] ? seg[1][0] : seg[0]))
        .join("");
      if (converted) {
        fieldMemberNameMr.value = converted.trim();
        if (marathiStatus) marathiStatus.textContent = "✓ Auto-generated";
        return;
      }
    }
    throw new Error("Empty result");
  } catch {
    if (reqId !== mrReqSeq) return;
    fieldMemberNameMr.value = offlineTransliterateMarathi(englishText);
    if (marathiStatus) marathiStatus.textContent = "✓ Offline mode";
  }
}

if (fieldMemberName) {
  fieldMemberName.addEventListener("input", () => {
    if (!autoMarathiToggle || !autoMarathiToggle.checked) return;
    clearTimeout(mrDebounceTimer);
    mrDebounceTimer = setTimeout(() => generateMarathiName(false), 300);
  });
}

if (autoMarathiToggle) {
  autoMarathiToggle.addEventListener("change", () => {
    if (autoMarathiToggle.checked && fieldMemberName.value.trim()) {
      generateMarathiName(true);
    } else if (marathiStatus) {
      marathiStatus.textContent = "Manual mode";
    }
  });
}

if (generateMarathiBtn) {
  generateMarathiBtn.addEventListener("click", () => generateMarathiName(true));
}

memberForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = fieldMemberName.value.trim();
  const nameMr = fieldMemberNameMr ? fieldMemberNameMr.value.trim() : "";
  const designation = fieldMemberDesignation.value.trim();
  const localRole = fieldMemberLocal.value.trim();

  if (!name && !nameMr) {
    showToast("Please enter a name in English or Marathi.");
    fieldMemberName.focus();
    return;
  }

  if (!designation && !localRole) {
    showToast("Please enter a designation in English or Marathi.");
    fieldMemberDesignation.focus();
    return;
  }

  const baseForInitials = name || nameMr;
  const autoInitials = baseForInitials
    .split(/\s+/)
    .map((w) => Array.from(w)[0] || "")
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const memberObj = {
    name,
    nameMr,
    initials: (fieldMemberInitials.value.trim() || autoInitials || "MB").toUpperCase(),
    designation,
    localRole,
    category: fieldMemberCategory.value,
    photo: tempMemberPhoto || fieldMemberPhotoPath.value.trim() || "images/committee/member.jpg"
  };

  if (editMemberIndex.value === "") {
    state.committee.push(memberObj);
  } else {
    state.committee[Number(editMemberIndex.value)] = memberObj;
  }

  if (saveData(state)) {
    renderMembersAdmin();
    closeMemberModal();
    showToast("Committee member saved!");
  }
});

/* ==========================================================
   Group Photo Manager
   ========================================================== */
const adminGroupPreview = document.getElementById("adminGroupPreview");
const adminGroupEmpty = document.getElementById("adminGroupEmpty");
const adminGroupFit = document.getElementById("adminGroupFit");

function hydrateGroupPhoto() {
  adminGroupFit.value = state.groupPhotoFit || "cover";
  adminGroupPreview.style.objectFit = state.groupPhotoFit || "cover";

  if (state.groupPhoto) {
    adminGroupPreview.src = state.groupPhoto;
    adminGroupPreview.classList.add("loaded");
    adminGroupEmpty.classList.add("hidden");
  } else {
    adminGroupPreview.removeAttribute("src");
    adminGroupPreview.classList.remove("loaded");
    adminGroupEmpty.classList.remove("hidden");
  }
}

document.getElementById("adminGroupInput").addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const compressed = await compressImage(file, 1280, 0.8);
  state.groupPhoto = compressed;
  if (saveData(state)) {
    hydrateGroupPhoto();
    showToast("Group photo saved!");
  }
});

adminGroupFit.addEventListener("change", () => {
  state.groupPhotoFit = adminGroupFit.value;
  saveData(state);
  hydrateGroupPhoto();
  showToast("Alignment updated!");
});

document.getElementById("clearGroupPhotoBtn").addEventListener("click", () => {
  state.groupPhoto = "";
  saveData(state);
  hydrateGroupPhoto();
  showToast("Uploaded group photo cleared.");
});

/* ==========================================================
   Schedule Manager
   ========================================================== */
const scheduleFields = document.getElementById("scheduleFields");

function hydrateSchedule() {
  scheduleFields.innerHTML = "";
  state.schedule.forEach((step, idx) => {
    const row = document.createElement("div");
    row.className = "schedule-item";
    row.innerHTML = `
      <label>
        <span>Time / Slot</span>
        <input type="text" data-sched-field="time" data-sched-index="${idx}" value="${step.time}" />
      </label>
      <label>
        <span>Heading</span>
        <input type="text" data-sched-field="title" data-sched-index="${idx}" value="${step.title}" />
      </label>
      <label>
        <span>Description</span>
        <input type="text" data-sched-field="description" data-sched-index="${idx}" value="${step.description}" />
      </label>
    `;
    scheduleFields.appendChild(row);
  });
}

document.getElementById("scheduleForm").addEventListener("submit", (e) => {
  e.preventDefault();
  scheduleFields.querySelectorAll("input").forEach((inp) => {
    const idx = Number(inp.dataset.schedIndex);
    const field = inp.dataset.schedField;
    state.schedule[idx][field] = inp.value.trim();
  });
  if (saveData(state)) showToast("Yatra schedule saved!");
});

/* ==========================================================
   Settings, Visibility, PIN & Backup
   ========================================================== */
const showFooterLinkToggle = document.getElementById("showFooterLinkToggle");

function hydrateSettings() {
  showFooterLinkToggle.checked = Boolean(state.showFooterAdminLink);
}

showFooterLinkToggle.addEventListener("change", () => {
  state.showFooterAdminLink = showFooterLinkToggle.checked;
  saveData(state);
  showToast(
    state.showFooterAdminLink
      ? "Subtle Admin link is now visible in footer."
      : "Admin link is now completely hidden."
  );
});

document.getElementById("pinForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const newPin = document.getElementById("newPinInput").value.trim();
  if (newPin.length < 4) return;
  localStorage.setItem(PIN_KEY, newPin);
  document.getElementById("newPinInput").value = "";
  showToast("Admin PIN updated!");
});

document.getElementById("exportBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "bhoir-ali-boys-data.json";
  a.click();
  URL.revokeObjectURL(url);
  showToast("Backup JSON downloaded.");
});

document.getElementById("importInput").addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const imported = JSON.parse(ev.target.result);
      state = { ...structuredClone(DEFAULT_DATA), ...imported };
      if (saveData(state)) {
        hydrateAll();
        showToast("Backup imported successfully!");
      }
    } catch {
      showToast("Invalid JSON file.");
    }
  };
  reader.readAsText(file);
  e.target.value = "";
});

document.getElementById("resetDemoBtn").addEventListener("click", () => {
  if (!confirm("Reset all website changes back to demo defaults?")) return;
  localStorage.removeItem(STORAGE_KEY);
  state = loadData();
  hydrateAll();
  showToast("Reset to demo defaults.");
});

/* ==========================================================
   Members List Tab (Yearly Lists -> Dynamic Sr No., Name, Size, Payment)
   ========================================================== */
const mlDirectoryView = document.getElementById("mlDirectoryView");
const mlDetailView = document.getElementById("mlDetailView");
const createListForm = document.getElementById("createListForm");
const newListNameInput = document.getElementById("newListNameInput");
const mlYearlyGrid = document.getElementById("mlYearlyGrid");
const mlBackToListsBtn = document.getElementById("mlBackToListsBtn");
const mlActiveListTitle = document.getElementById("mlActiveListTitle");

const membersListForm = document.getElementById("membersListForm");
const editListMemberIndex = document.getElementById("editListMemberIndex");
const mlName = document.getElementById("mlName");
const mlSize = document.getElementById("mlSize");
const mlPayment = document.getElementById("mlPayment");
const mlContribution = document.getElementById("mlContribution");
const mlSubmitBtn = document.getElementById("mlSubmitBtn");
const mlCancelEditBtn = document.getElementById("mlCancelEditBtn");
const mlTableBody = document.getElementById("mlTableBody");
const mlSearchInput = document.getElementById("mlSearchInput");
const mlFilterPayment = document.getElementById("mlFilterPayment");
const mlFilterSize = document.getElementById("mlFilterSize");
const mlSizeSummary = document.getElementById("mlSizeSummary");
const mlPaginationTop = document.getElementById("mlPaginationTop");
const mlPaginationBottom = document.getElementById("mlPaginationBottom");

let mlCurrentPage = 1;
let mlPageSize = 10;

const memberLogsModal = document.getElementById("memberLogsModal");
const memberLogsModalTitle = document.getElementById("memberLogsModalTitle");
const memberLogsModalSub = document.getElementById("memberLogsModalSub");
const mlModalDetailsPane = document.getElementById("mlModalDetailsPane");
const mlModalAuditPane = document.getElementById("mlModalAuditPane");
const mlLogsTableBody = document.getElementById("mlLogsTableBody");
const mlLogsCount = document.getElementById("mlLogsCount");
const mlAuditTableBody = document.getElementById("mlAuditTableBody");
const mlAuditCount = document.getElementById("mlAuditCount");

let activeListId = null;

function getActiveList() {
  return state.memberLists.find((l) => l.id === activeListId) || null;
}

function ensureLogsArray(listObj) {
  if (!Array.isArray(listObj.logs)) listObj.logs = [];
  return listObj.logs;
}

function ensureMemberId(member) {
  if (!member.id) {
    member.id = `mem_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  }
  return member.id;
}

function recordMemberLog(listObj, action, entry, previous = null, memberId = null) {
  const logs = ensureLogsArray(listObj);
  const changes = [];
  const fieldChanges = [];
  const fmtAmt = (v) => `₹${(Number(v) || 0).toLocaleString("en-IN")}`;

  if (action === "Created") {
    fieldChanges.push(
      { field: "Member's Name", prev: "—", curr: entry.name },
      { field: "T-Shirt Size", prev: "—", curr: entry.tshirtSize },
      { field: "Payment Mode", prev: "—", curr: entry.paymentMode },
      { field: "Contribution", prev: "—", curr: fmtAmt(entry.contribution) }
    );
  } else if (action === "Updated" && previous) {
    if (previous.name !== entry.name) {
      changes.push(`Name: "${previous.name}" → "${entry.name}"`);
      fieldChanges.push({ field: "Member's Name", prev: previous.name, curr: entry.name });
    }
    if (previous.tshirtSize !== entry.tshirtSize) {
      changes.push(`T-Shirt Size: "${previous.tshirtSize}" → "${entry.tshirtSize}"`);
      fieldChanges.push({ field: "T-Shirt Size", prev: previous.tshirtSize, curr: entry.tshirtSize });
    }
    if (previous.paymentMode !== entry.paymentMode) {
      changes.push(`Payment Mode: "${previous.paymentMode}" → "${entry.paymentMode}"`);
      fieldChanges.push({ field: "Payment Mode", prev: previous.paymentMode, curr: entry.paymentMode });
    }
    const prevAmt = Number(previous.contribution) || 0;
    const nextAmt = Number(entry.contribution) || 0;
    if (prevAmt !== nextAmt) {
      changes.push(`Contribution: ${fmtAmt(prevAmt)} → ${fmtAmt(nextAmt)}`);
      fieldChanges.push({ field: "Contribution", prev: fmtAmt(prevAmt), curr: fmtAmt(nextAmt) });
    }
  } else if (action === "Deleted") {
    fieldChanges.push(
      { field: "Member's Name", prev: entry.name, curr: "—" },
      { field: "T-Shirt Size", prev: entry.tshirtSize, curr: "—" },
      { field: "Payment Mode", prev: entry.paymentMode, curr: "—" },
      { field: "Contribution", prev: fmtAmt(entry.contribution), curr: "—" }
    );
  }

  logs.unshift({
    id: `log_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    memberId: memberId || entry.id || null,
    action,
    timestamp: new Date().toISOString(),
    name: entry.name,
    tshirtSize: entry.tshirtSize,
    paymentMode: entry.paymentMode,
    contribution: Number(entry.contribution) || 0,
    changes,
    fieldChanges
  });
}

function switchMemberLogModalTab(tab = "details") {
  document.querySelectorAll("[data-ml-modal-tab]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mlModalTab === tab);
  });
  mlModalDetailsPane.classList.toggle("hidden", tab !== "details");
  mlModalAuditPane.classList.toggle("hidden", tab !== "audit");
}

document.querySelectorAll("[data-ml-modal-tab]").forEach((btn) => {
  btn.addEventListener("click", () => {
    switchMemberLogModalTab(btn.dataset.mlModalTab);
  });
});

function formatLogTime(iso) {
  if (!iso) return "";
  return new Date(iso)
    .toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    })
    .replace(/\b(am|pm)\b/gi, (m) => m.toUpperCase());
}

function openMemberLogsModal(memberIdx, initialTab = "details") {
  const active = getActiveList();
  if (!active || !active.members[memberIdx]) return;
  const member = active.members[memberIdx];
  const memberId = ensureMemberId(member);
  const allLogs = ensureLogsArray(active);

  // Filter strictly by unique memberId so deleted + re-created members never inherit old logs
  const memberLogs = allLogs.filter((l) => l.memberId && l.memberId === memberId);

  memberLogsModalTitle.textContent = member.name;
  memberLogsModalSub.textContent = `${active.name} · Sr No. ${memberIdx + 1} · Size: ${member.tshirtSize} · ${member.paymentMode} · ₹${(Number(member.contribution) || 0).toLocaleString("en-IN")}`;

  // 1. Member Logs Details (Sr.No. | Date/Time | Field | Previous Value | Current Value | Action | By User | User Role)
  //    Exclude "Created" entries here — show only change/update logs (and keep Created in View Audit Logs).
  const detailRows = [];
  const fmtAmt = (v) => `₹${(Number(v) || 0).toLocaleString("en-IN")}`;

  memberLogs
    .filter((log) => log.action !== "Created")
    .forEach((log) => {
    let items = Array.isArray(log.fieldChanges) && log.fieldChanges.length ? log.fieldChanges : null;
    if (!items) {
      if (log.action === "Created") {
        items = [
          { field: "Member's Name", prev: "—", curr: log.name },
          { field: "T-Shirt Size", prev: "—", curr: log.tshirtSize },
          { field: "Payment Mode", prev: "—", curr: log.paymentMode },
          { field: "Contribution", prev: "—", curr: fmtAmt(log.contribution) }
        ];
      } else if (log.action === "Deleted") {
        items = [
          { field: "Member's Name", prev: log.name, curr: "—" },
          { field: "T-Shirt Size", prev: log.tshirtSize, curr: "—" },
          { field: "Payment Mode", prev: log.paymentMode, curr: "—" },
          { field: "Contribution", prev: fmtAmt(log.contribution), curr: "—" }
        ];
      } else if (Array.isArray(log.changes) && log.changes.length) {
        items = log.changes.map((c) => {
          const [fieldPart, rest] = c.split(": ");
          const [prevPart = "—", currPart = "—"] = (rest || "").split(" → ");
          return {
            field: fieldPart || "Field",
            prev: prevPart.replace(/^"|"$/g, ""),
            curr: currPart.replace(/^"|"$/g, "")
          };
        });
      } else {
        items = [{ field: "All Fields", prev: "—", curr: "No value changes" }];
      }
    }

    items.forEach((fc) => {
      detailRows.push({
        timestamp: log.timestamp,
        field: fc.field,
        prev: fc.prev,
        curr: fc.curr,
        action: log.action
      });
    });
  });

  mlLogsCount.textContent = `${detailRows.length} ${detailRows.length === 1 ? "row" : "rows"}`;
  mlLogsTableBody.innerHTML = "";
  if (!detailRows.length) {
    mlLogsTableBody.innerHTML = `<tr><td colspan="8" class="ml-empty">No logs recorded yet for this member. Edit this entry to generate update logs.</td></tr>`;
  } else {
    detailRows.forEach((row, idx) => {
      const cls = (row.action || "").toLowerCase();
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${idx + 1}</strong></td>
        <td style="white-space: nowrap; font-size: 0.8rem; color: var(--muted);">${formatLogTime(row.timestamp)}</td>
        <td><strong>${escapeHtml(row.field)}</strong></td>
        <td>${escapeHtml(row.prev)}</td>
        <td>${escapeHtml(row.curr)}</td>
        <td><span class="badge-action ${cls}">${escapeHtml(row.action)}</span></td>
        <td>admin</td>
        <td><span class="pill-size">ADMN</span></td>
      `;
      mlLogsTableBody.appendChild(tr);
    });
  }

  // 2. View Audit Logs
  mlAuditCount.textContent = `${memberLogs.length} ${memberLogs.length === 1 ? "entry" : "entries"}`;
  mlAuditTableBody.innerHTML = "";
  if (!memberLogs.length) {
    mlAuditTableBody.innerHTML = `<tr><td colspan="5" class="ml-empty">No audit entries recorded yet for this member.</td></tr>`;
  } else {
    memberLogs.forEach((log, idx) => {
      const cls = (log.action || "").toLowerCase();
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${idx + 1}</strong></td>
        <td style="white-space: nowrap; font-size: 0.8rem; color: var(--muted);">${formatLogTime(log.timestamp)}</td>
        <td><span class="badge-action ${cls}">${escapeHtml(log.action)}</span></td>
        <td>admin</td>
        <td><span class="pill-size">ADMN</span></td>
      `;
      mlAuditTableBody.appendChild(tr);
    });
  }

  switchMemberLogModalTab(initialTab);
  memberLogsModal.classList.add("open");
  memberLogsModal.setAttribute("aria-hidden", "false");
}

function closeMemberLogsModal() {
  memberLogsModal.classList.remove("open");
  memberLogsModal.setAttribute("aria-hidden", "true");
}

document.getElementById("closeMemberLogsModal").addEventListener("click", closeMemberLogsModal);
memberLogsModal.addEventListener("click", (e) => {
  if (e.target === memberLogsModal) closeMemberLogsModal();
});

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function showListDirectory() {
  activeListId = null;
  mlDetailView.classList.add("hidden");
  mlDirectoryView.classList.remove("hidden");
  renderYearlyLists();
}

function openYearlyList(listId) {
  activeListId = listId;
  const listObj = getActiveList();
  if (!listObj) return showListDirectory();
  mlActiveListTitle.textContent = listObj.name;
  mlDirectoryView.classList.add("hidden");
  mlDetailView.classList.remove("hidden");
  mlSearchInput.value = "";
  mlFilterPayment.value = "all";
  mlFilterSize.value = "all";
  mlCurrentPage = 1;
  resetMembersListForm();
  renderMembersList();
  mlName.focus();
}

function renderYearlyLists() {
  mlYearlyGrid.innerHTML = "";
  if (!state.memberLists.length) {
    mlYearlyGrid.innerHTML = `<div class="card"><p class="helper-text">No yearly members list created yet. Enter a name above (e.g. <strong>Yatra 2027</strong>) and click <strong>+ Create Members List</strong>.</p></div>`;
    return;
  }

  state.memberLists.forEach((list) => {
    const count = Array.isArray(list.members) ? list.members.length : 0;
    const createdLabel = list.createdAt
      ? new Date(list.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
      : "";
    const card = document.createElement("div");
    card.className = "ml-year-card";
    card.innerHTML = `
      <div class="ml-year-info">
        <strong>${escapeHtml(list.name)}</strong>
        <span class="ml-year-count">${count} ${count === 1 ? "Member" : "Members"}</span>
        <span class="ml-year-meta">${createdLabel ? `Created ${createdLabel}` : "Yearly list"}</span>
      </div>
      <div class="ml-year-actions">
        <button type="button" class="btn btn-primary btn-sm" data-yl-action="open" data-yl-id="${list.id}">Open List</button>
        <button type="button" class="btn btn-ghost btn-sm" data-yl-action="rename" data-yl-id="${list.id}">Rename</button>
        <button type="button" class="btn btn-danger-outline btn-sm" data-yl-action="delete" data-yl-id="${list.id}">Delete</button>
      </div>
    `;
    mlYearlyGrid.appendChild(card);
  });
}

createListForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = newListNameInput.value.trim();
  if (!name) return;
  const newList = {
    id: `list_${Date.now()}`,
    name,
    createdAt: new Date().toISOString(),
    members: [],
    logs: []
  };
  state.memberLists.unshift(newList);
  saveData(state);
  newListNameInput.value = "";
  showToast(`Created "${name}"!`);
  openYearlyList(newList.id);
});

mlYearlyGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-yl-action]");
  if (!btn) return;
  const id = btn.dataset.ylId;
  const action = btn.dataset.ylAction;
  const listObj = state.memberLists.find((l) => l.id === id);
  if (!listObj) return;

  if (action === "open") {
    openYearlyList(id);
  } else if (action === "rename") {
    const nextName = prompt("Rename members list:", listObj.name);
    if (nextName && nextName.trim()) {
      listObj.name = nextName.trim();
      saveData(state);
      renderYearlyLists();
      showToast("List renamed.");
    }
  } else if (action === "delete") {
    if (confirm(`Delete "${listObj.name}" and all its members?`)) {
      state.memberLists = state.memberLists.filter((l) => l.id !== id);
      saveData(state);
      renderYearlyLists();
      showToast("List deleted.");
    }
  }
});

mlBackToListsBtn.addEventListener("click", showListDirectory);

function resetMembersListForm() {
  editListMemberIndex.value = "";
  mlName.value = "";
  mlSize.value = "";
  mlPayment.value = "";
  mlContribution.value = "";
  mlSubmitBtn.textContent = "+ Add to List";
  mlCancelEditBtn.classList.add("hidden");
}

function renderMembersList() {
  const active = getActiveList();
  const list = active ? active.members : [];

  // Update summary counters
  const totalContribution = list.reduce((sum, m) => sum + (Number(m.contribution) || 0), 0);
  document.getElementById("mlTotalCount").textContent = list.length;
  document.getElementById("mlCashCount").textContent = list.filter((m) => m.paymentMode === "Cash").length;
  document.getElementById("mlGpayCount").textContent = list.filter((m) => m.paymentMode === "GPay").length;
  document.getElementById("mlBothCount").textContent = list.filter((m) => m.paymentMode === "Both").length;
  document.getElementById("mlTotalContribution").textContent = `₹${totalContribution.toLocaleString("en-IN")}`;

  // Size breakdown summary & dynamic size filter options
  const sizeCounts = {};
  list.forEach((m) => {
    const cleanSize = String(m.tshirtSize || "").trim();
    if (cleanSize) {
      sizeCounts[cleanSize] = (sizeCounts[cleanSize] || 0) + 1;
    }
  });
  const currentSizeFilter = mlFilterSize.value;
  mlFilterSize.innerHTML = `<option value="all">All Sizes</option>`;
  Object.keys(sizeCounts).forEach((size) => {
    const opt = document.createElement("option");
    opt.value = size;
    opt.textContent = size;
    mlFilterSize.appendChild(opt);
  });
  mlFilterSize.value = Object.prototype.hasOwnProperty.call(sizeCounts, currentSizeFilter)
    ? currentSizeFilter
    : "all";

  const sizeSummaryText = Object.entries(sizeCounts)
    .map(([size, count]) => `${size}: ${count}`)
    .join(" · ");
  mlSizeSummary.textContent = sizeSummaryText
    ? `T-Shirt Count — ${sizeSummaryText}`
    : "T-Shirt size breakdown will appear here once you add members.";

  // Filter & search
  const query = mlSearchInput.value.trim().toLowerCase();
  const payFilter = mlFilterPayment.value;
  const sizeFilter = mlFilterSize.value;

  const filtered = list
    .map((item, idx) => ({ item, idx, srNo: idx + 1 }))
    .filter(({ item, srNo }) => {
      const matchQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        String(srNo).includes(query);
      const matchPay = payFilter === "all" || item.paymentMode === payFilter;
      const matchSize = sizeFilter === "all" || item.tshirtSize === sizeFilter;
      return matchQuery && matchPay && matchSize;
    });

  const totalFiltered = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalFiltered / mlPageSize));
  if (mlCurrentPage > totalPages) mlCurrentPage = totalPages;
  if (mlCurrentPage < 1) mlCurrentPage = 1;

  const startIdx = (mlCurrentPage - 1) * mlPageSize;
  const endIdx = Math.min(startIdx + mlPageSize, totalFiltered);
  const pageItems = filtered.slice(startIdx, endIdx);

  renderPaginationBar(mlPaginationTop, totalFiltered, startIdx, endIdx, totalPages);
  renderPaginationBar(mlPaginationBottom, totalFiltered, startIdx, endIdx, totalPages);

  mlTableBody.innerHTML = "";
  if (!pageItems.length) {
    mlTableBody.innerHTML = `<tr><td colspan="6" class="ml-empty">No members found. Use the form above to add entries.</td></tr>`;
    return;
  }

  pageItems.forEach(({ item, idx, srNo }) => {
    const payClass = (item.paymentMode || "").toLowerCase();
    const amount = Number(item.contribution) || 0;
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${srNo}</strong></td>
      <td>
        <button type="button" class="member-name-link" data-ml-action="logs" data-ml-index="${idx}" title="Click to view Member Logs Details & View Audit Logs">
          ${escapeHtml(item.name)}
        </button>
      </td>
      <td><span class="pill-size">${escapeHtml(item.tshirtSize)}</span></td>
      <td><span class="pill-pay ${payClass}">${escapeHtml(item.paymentMode)}</span></td>
      <td><span class="amount-pill">₹${amount.toLocaleString("en-IN")}</span></td>
      <td class="col-actions">
        <button type="button" class="btn btn-secondary btn-sm" data-ml-action="edit" data-ml-index="${idx}">Edit</button>
        <button type="button" class="btn btn-danger-outline btn-sm" data-ml-action="delete" data-ml-index="${idx}">Delete</button>
      </td>
    `;
    mlTableBody.appendChild(tr);
  });
}

membersListForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const active = getActiveList();
  if (!active) return;

  const entry = {
    name: mlName.value.trim(),
    tshirtSize: mlSize.value.trim(),
    paymentMode: mlPayment.value,
    contribution: Number(mlContribution.value) || 0
  };

  if (editListMemberIndex.value === "") {
    entry.id = `mem_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    active.members.push(entry);
    recordMemberLog(active, "Created", entry, null, entry.id);
    showToast("Member added to list!");
  } else {
    const idx = Number(editListMemberIndex.value);
    const previous = { ...active.members[idx] };
    entry.id = ensureMemberId(previous);
    active.members[idx] = entry;
    recordMemberLog(active, "Updated", entry, previous, entry.id);
    showToast("Member entry updated!");
  }

  saveData(state);
  renderMembersList();
  resetMembersListForm();
  mlName.focus();
});

mlCancelEditBtn.addEventListener("click", resetMembersListForm);

mlTableBody.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-ml-action]");
  const active = getActiveList();
  if (!btn || !active) return;
  const idx = Number(btn.dataset.mlIndex);
  const action = btn.dataset.mlAction;

  if (action === "logs") {
    openMemberLogsModal(idx, "details");
  } else if (action === "edit") {
    window.location.href = `edit-member.html?list=${encodeURIComponent(active.id)}&index=${idx}`;
  } else if (action === "delete") {
    if (confirm(`Delete "${active.members[idx].name}" from ${active.name}?`)) {
      const removed = active.members[idx];
      const removedId = ensureMemberId(removed);
      active.members.splice(idx, 1);
      recordMemberLog(active, "Deleted", removed, null, removedId);
      saveData(state);
      renderMembersList();
      if (editListMemberIndex.value === String(idx)) resetMembersListForm();
      showToast("Member removed from list.");
    }
  }
});

function renderPaginationBar(container, total, startIdx, endIdx, totalPages) {
  if (!container) return;
  if (total <= 10) {
    container.innerHTML = "";
    container.classList.add("hidden");
    return;
  }
  container.classList.remove("hidden");

  const infoText = `Showing ${startIdx + 1}–${endIdx} of ${total} records`;

  let pagesHtml = "";
  pagesHtml += `<button type="button" class="page-btn" data-page="${mlCurrentPage - 1}" ${mlCurrentPage <= 1 ? "disabled" : ""}>← Prev</button>`;
  for (let p = 1; p <= totalPages; p++) {
    pagesHtml += `<button type="button" class="page-btn ${p === mlCurrentPage ? "active" : ""}" data-page="${p}">${p}</button>`;
  }
  pagesHtml += `<button type="button" class="page-btn" data-page="${mlCurrentPage + 1}" ${mlCurrentPage >= totalPages ? "disabled" : ""}>Next →</button>`;

  container.innerHTML = `
    <div class="pagination-left">
      <span>${infoText}</span>
      <label style="display:inline-flex;align-items:center;gap:0.35rem;">
        <span>Per page:</span>
        <select class="page-size-select" aria-label="Records per page">
          <option value="5" ${mlPageSize === 5 ? "selected" : ""}>5</option>
          <option value="10" ${mlPageSize === 10 ? "selected" : ""}>10</option>
          <option value="25" ${mlPageSize === 25 ? "selected" : ""}>25</option>
          <option value="50" ${mlPageSize === 50 ? "selected" : ""}>50</option>
        </select>
      </label>
    </div>
    <div class="pagination-controls">${pagesHtml}</div>
  `;

  container.querySelectorAll(".page-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = Number(btn.dataset.page);
      if (target >= 1 && target <= totalPages && target !== mlCurrentPage) {
        mlCurrentPage = target;
        renderMembersList();
      }
    });
  });

  const select = container.querySelector(".page-size-select");
  select.addEventListener("change", () => {
    mlPageSize = Number(select.value) || 10;
    mlCurrentPage = 1;
    renderMembersList();
  });
}

mlSearchInput.addEventListener("input", () => {
  mlCurrentPage = 1;
  renderMembersList();
});
mlFilterPayment.addEventListener("change", () => {
  mlCurrentPage = 1;
  renderMembersList();
});
mlFilterSize.addEventListener("change", () => {
  mlCurrentPage = 1;
  renderMembersList();
});

document.getElementById("exportMembersCsvBtn").addEventListener("click", () => {
  const active = getActiveList();
  if (!active || !active.members.length) {
    showToast("No members to export yet.");
    return;
  }
  const rows = [
    ["Sr No.", "Member Name", "T-Shirt Size", "Payment Mode", "Contribution (INR)"],
    ...active.members.map((m, idx) => [
      idx + 1,
      `"${String(m.name).replaceAll('"', '""')}"`,
      `"${String(m.tshirtSize).replaceAll('"', '""')}"`,
      m.paymentMode,
      Number(m.contribution) || 0
    ])
  ];
  const csv = rows.map((r) => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const safeName = active.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "members-list";
  const fileBase = safeName.startsWith("bhoir-ali-boys")
    ? safeName
    : `bhoir-ali-boys-${safeName}`;
  a.href = url;
  a.download = `${fileBase}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast(`Exported ${active.name} CSV.`);
});

function applyUrlNavigation() {
  const params = new URLSearchParams(window.location.search);
  const tab = params.get("tab");
  const listId = params.get("list");
  const view = params.get("view") || "table";

  if (tab) {
    const targetTabBtn = document.querySelector(`.tab-btn[data-tab="${tab}"]`);
    const targetPanel = document.getElementById(`tab-${tab}`);
    if (targetTabBtn && targetPanel) {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
      targetTabBtn.classList.add("active");
      targetPanel.classList.add("active");
    }
  }

  if (tab === "members-list" && listId) {
    openYearlyList(listId);
    const memberParam = params.get("member");
    if ((view === "logs" || view === "audit") && memberParam !== null) {
      openMemberLogsModal(Number(memberParam), view === "audit" ? "audit" : "details");
    }
  }
}

/* ==========================================================
   Expenses Tab (10 Yatra Expense Items + Balance vs Contributions)
   ========================================================== */
const expensesTableBody = document.getElementById("expensesTableBody");
const expensesForm = document.getElementById("expensesForm");
const expTotalContributionEl = document.getElementById("expTotalContribution");
const expTotalAmountEl = document.getElementById("expTotalAmount");
const expFooterTotalEl = document.getElementById("expFooterTotal");
const expFooterPaidSummaryEl = document.getElementById("expFooterPaidSummary");
const expBalanceAmountEl = document.getElementById("expBalanceAmount");
const expBalanceCard = document.getElementById("expBalanceCard");

const expenseLogsModal = document.getElementById("expenseLogsModal");
const expenseLogsModalTitle = document.getElementById("expenseLogsModalTitle");
const expenseLogsModalSub = document.getElementById("expenseLogsModalSub");
const expLogTotalCostEl = document.getElementById("expLogTotalCost");
const expLogTotalPaidEl = document.getElementById("expLogTotalPaid");
const expLogRemainingEl = document.getElementById("expLogRemaining");
const expLogDueCard = document.getElementById("expLogDueCard");
const expenseLogForm = document.getElementById("expenseLogForm");
const expLogType = document.getElementById("expLogType");
const expLogAmount = document.getElementById("expLogAmount");
const expLogMode = document.getElementById("expLogMode");
const expLogNote = document.getElementById("expLogNote");
const expenseLogsTableBody = document.getElementById("expenseLogsTableBody");

let activeExpenseIndex = null;

function getExpensePaid(exp) {
  if (!Array.isArray(exp.logs)) return 0;
  return exp.logs.reduce((sum, l) => sum + (Number(l.amount) || 0), 0);
}

function getExpenseLabel(exp) {
  const isExtra = Boolean(exp.isExtra) || exp.item === "Extra Expense";
  return isExtra ? (exp.title ? `Extra: ${exp.title}` : "Extra Expense") : exp.item;
}

function getTotalContributionsAllLists() {
  return state.memberLists.reduce((listSum, list) => {
    const members = Array.isArray(list.members) ? list.members : [];
    return listSum + members.reduce((mSum, m) => mSum + (Number(m.contribution) || 0), 0);
  }, 0);
}

function updateExpenseTotals() {
  const totalExp = state.expenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
  const totalPaid = state.expenses.reduce((sum, e) => sum + getExpensePaid(e), 0);
  const totalPending = Math.max(0, totalExp - totalPaid);
  const totalContrib = getTotalContributionsAllLists();
  const balance = totalContrib - totalExp;

  expTotalContributionEl.textContent = `₹${totalContrib.toLocaleString("en-IN")}`;
  expTotalAmountEl.textContent = `₹${totalExp.toLocaleString("en-IN")}`;
  expFooterTotalEl.textContent = `₹${totalExp.toLocaleString("en-IN")}`;
  expFooterPaidSummaryEl.textContent = `Paid: ₹${totalPaid.toLocaleString("en-IN")} · Pending: ₹${totalPending.toLocaleString("en-IN")}`;
  expBalanceAmountEl.textContent = `${balance < 0 ? "-" : ""}₹${Math.abs(balance).toLocaleString("en-IN")}`;

  expBalanceCard.classList.toggle("exp-balance-positive", balance >= 0);
  expBalanceCard.classList.toggle("exp-balance-negative", balance < 0);
}

function renderExpenses() {
  if (!Array.isArray(state.expenses) || !state.expenses.length) {
    state.expenses = structuredClone(DEFAULT_EXPENSES);
  }
  expensesTableBody.innerHTML = "";
  state.expenses.forEach((exp, idx) => {
    const tr = document.createElement("tr");
    const isExtra = Boolean(exp.isExtra) || exp.item === "Extra Expense";
    const totalCost = Number(exp.amount) || 0;
    const paid = getExpensePaid(exp);
    const due = totalCost - paid;
    const logsCount = Array.isArray(exp.logs) ? exp.logs.length : 0;

    const itemCellHtml = isExtra
      ? `<div style="display:flex;gap:0.4rem;align-items:center;">
           <input
             type="text"
             data-exp-field="title"
             data-exp-index="${idx}"
             value="${escapeHtml(exp.title || "")}"
             placeholder="Extra expense title..."
           />
           <button type="button" class="icon-btn" data-exp-remove="${idx}" title="Remove extra expense">×</button>
         </div>`
      : `<strong>${escapeHtml(exp.item)}</strong>`;

    let statusHtml = `<span class="paid">Paid: ₹${paid.toLocaleString("en-IN")}</span>`;
    if (totalCost > 0 && due > 0) {
      statusHtml += `<br><span class="due">Due: ₹${due.toLocaleString("en-IN")}</span>`;
    } else if (totalCost > 0 && due <= 0) {
      statusHtml += `<br><span class="settled">✓ Settled</span>`;
    }

    tr.innerHTML = `
      <td><strong>${idx + 1}</strong></td>
      <td>${itemCellHtml}</td>
      <td>
        <div class="currency-input">
          <span class="currency-prefix">₹</span>
          <input
            type="number"
            min="0"
            step="1"
            data-exp-field="amount"
            data-exp-index="${idx}"
            value="${totalCost}"
            placeholder="0"
          />
        </div>
      </td>
      <td class="exp-paid-meta" data-exp-status="${idx}">${statusHtml}</td>
      <td>
        <input
          type="text"
          data-exp-field="note"
          data-exp-index="${idx}"
          value="${escapeHtml(exp.note || "")}"
          placeholder="Optional note / vendor"
        />
      </td>
      <td>
        <button type="button" class="btn btn-secondary btn-sm" data-exp-logs="${idx}">
          Logs (${logsCount})
        </button>
      </td>
    `;
    expensesTableBody.appendChild(tr);
  });
  updateExpenseTotals();
}

function openExpenseLogsModal(idx) {
  activeExpenseIndex = idx;
  const exp = state.expenses[idx];
  if (!exp) return;
  if (!Array.isArray(exp.logs)) exp.logs = [];
  renderExpenseLogsModal();
  expenseLogsModal.classList.add("open");
  expenseLogsModal.setAttribute("aria-hidden", "false");
}

function closeExpenseLogsModal() {
  expenseLogsModal.classList.remove("open");
  expenseLogsModal.setAttribute("aria-hidden", "true");
  activeExpenseIndex = null;
}

function renderExpenseLogsModal() {
  const exp = state.expenses[activeExpenseIndex];
  if (!exp) return;
  if (!Array.isArray(exp.logs)) exp.logs = [];

  const totalCost = Number(exp.amount) || 0;
  const paid = getExpensePaid(exp);
  const remaining = totalCost - paid;

  expenseLogsModalTitle.textContent = `${getExpenseLabel(exp)} — Payment Logs`;
  expenseLogsModalSub.textContent = `Track Advance, Partial, and Final payments for this expense.`;
  expLogTotalCostEl.textContent = `₹${totalCost.toLocaleString("en-IN")}`;
  expLogTotalPaidEl.textContent = `₹${paid.toLocaleString("en-IN")}`;
  expLogRemainingEl.textContent = `${remaining < 0 ? "-" : ""}₹${Math.abs(remaining).toLocaleString("en-IN")}`;
  expLogDueCard.classList.toggle("exp-balance-positive", remaining <= 0);
  expLogDueCard.classList.toggle("exp-balance-negative", remaining > 0);

  expenseLogsTableBody.innerHTML = "";
  if (!exp.logs.length) {
    expenseLogsTableBody.innerHTML = `<tr><td colspan="9" class="ml-empty">No payments logged yet. Add an Advance or Final payment above.</td></tr>`;
    return;
  }

  exp.logs.forEach((log, lIdx) => {
    const typeCls = (log.type || "advance").toLowerCase();
    const payCls = (log.mode || "cash").toLowerCase();
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${lIdx + 1}</strong></td>
      <td style="white-space: nowrap; font-size: 0.8rem; color: var(--muted);">${formatLogTime(log.timestamp)}</td>
      <td><span class="badge-type ${typeCls}">${escapeHtml(log.type)}</span></td>
      <td><span class="amount-pill">₹${(Number(log.amount) || 0).toLocaleString("en-IN")}</span></td>
      <td><span class="pill-pay ${payCls}">${escapeHtml(log.mode)}</span></td>
      <td>${escapeHtml(log.note || "—")}</td>
      <td>admin</td>
      <td><span class="pill-size">ADMN</span></td>
      <td class="col-actions">
        <button type="button" class="btn btn-danger-outline btn-sm" data-exp-log-del="${lIdx}">Delete</button>
      </td>
    `;
    expenseLogsTableBody.appendChild(tr);
  });
}

document.getElementById("closeExpenseLogsModal").addEventListener("click", closeExpenseLogsModal);
expenseLogsModal.addEventListener("click", (e) => {
  if (e.target === expenseLogsModal) closeExpenseLogsModal();
});

expenseLogForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const exp = state.expenses[activeExpenseIndex];
  if (!exp) return;
  if (!Array.isArray(exp.logs)) exp.logs = [];
  exp.logs.unshift({
    id: `explog_${Date.now()}`,
    timestamp: new Date().toISOString(),
    type: expLogType.value,
    amount: Number(expLogAmount.value) || 0,
    mode: expLogMode.value,
    note: expLogNote.value.trim()
  });
  saveData(state);
  expLogAmount.value = "";
  expLogNote.value = "";
  renderExpenseLogsModal();
  renderExpenses();
  showToast("Payment log added!");
});

expenseLogsTableBody.addEventListener("click", (e) => {
  const delBtn = e.target.closest("[data-exp-log-del]");
  if (!delBtn) return;
  const exp = state.expenses[activeExpenseIndex];
  if (!exp || !Array.isArray(exp.logs)) return;
  const lIdx = Number(delBtn.dataset.expLogDel);
  if (confirm("Delete this payment log entry?")) {
    exp.logs.splice(lIdx, 1);
    saveData(state);
    renderExpenseLogsModal();
    renderExpenses();
    showToast("Payment log deleted.");
  }
});

expensesTableBody.addEventListener("input", (e) => {
  const inp = e.target.closest("[data-exp-field]");
  if (!inp) return;
  const idx = Number(inp.dataset.expIndex);
  const field = inp.dataset.expField;
  if (field === "amount") {
    state.expenses[idx].amount = Number(inp.value) || 0;
    const paid = getExpensePaid(state.expenses[idx]);
    const totalCost = state.expenses[idx].amount;
    const due = totalCost - paid;
    const statusCell = expensesTableBody.querySelector(`[data-exp-status="${idx}"]`);
    if (statusCell) {
      let html = `<span class="paid">Paid: ₹${paid.toLocaleString("en-IN")}</span>`;
      if (totalCost > 0 && due > 0) {
        html += `<br><span class="due">Due: ₹${due.toLocaleString("en-IN")}</span>`;
      } else if (totalCost > 0 && due <= 0) {
        html += `<br><span class="settled">✓ Settled</span>`;
      }
      statusCell.innerHTML = html;
    }
    updateExpenseTotals();
  } else {
    state.expenses[idx][field] = inp.value;
  }
});

expensesTableBody.addEventListener("click", (e) => {
  const logsBtn = e.target.closest("[data-exp-logs]");
  if (logsBtn) {
    openExpenseLogsModal(Number(logsBtn.dataset.expLogs));
    return;
  }
  const removeBtn = e.target.closest("[data-exp-remove]");
  if (!removeBtn) return;
  const idx = Number(removeBtn.dataset.expRemove);
  state.expenses.splice(idx, 1);
  saveData(state);
  renderExpenses();
  showToast("Extra expense removed.");
});

document.getElementById("addExtraExpenseBtn").addEventListener("click", () => {
  state.expenses.push({ item: "Extra Expense", amount: 0, note: "", isExtra: true, title: "" });
  saveData(state);
  renderExpenses();
  const titleInputs = expensesTableBody.querySelectorAll('input[data-exp-field="title"]');
  if (titleInputs.length) titleInputs[titleInputs.length - 1].focus();
});

expensesForm.addEventListener("submit", (e) => {
  e.preventDefault();
  expensesTableBody.querySelectorAll("[data-exp-field]").forEach((inp) => {
    const idx = Number(inp.dataset.expIndex);
    const field = inp.dataset.expField;
    state.expenses[idx][field] =
      field === "amount" ? Number(inp.value) || 0 : inp.value.trim();
  });
  if (saveData(state)) {
    updateExpenseTotals();
    showToast("Expenses saved!");
  }
});

document.getElementById("exportExpensesCsvBtn").addEventListener("click", () => {
  const totalExp = state.expenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
  const rows = [
    ["Sr No.", "Expense Item", "Amount (INR)", "Notes / Vendor"],
    ...state.expenses.map((e, idx) => {
      const label = (e.isExtra || e.item === "Extra Expense") && e.title
        ? `Extra: ${e.title}`
        : e.item;
      return [
        idx + 1,
        `"${String(label).replaceAll('"', '""')}"`,
        Number(e.amount) || 0,
        `"${String(e.note || "").replaceAll('"', '""')}"`
      ];
    }),
    ["", "Total", totalExp, ""]
  ];
  const csv = rows.map((r) => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "bhoir-ali-boys-expenses.csv";
  a.click();
  URL.revokeObjectURL(url);
  showToast("Expenses CSV downloaded.");
});

function hydrateAll() {
  hydrateGeneral();
  renderMembersAdmin();
  showListDirectory();
  renderExpenses();
  hydrateGroupPhoto();
  hydrateSchedule();
  hydrateSettings();
  applyUrlNavigation();
}

// Auto-unlock only AFTER all DOM references & handlers are initialized
if (sessionStorage.getItem(SESSION_KEY) === "1") {
  unlockDashboard();
}
