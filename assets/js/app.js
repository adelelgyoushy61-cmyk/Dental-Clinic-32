const CLINIC_CONFIG = {
  name: " Dental Clinic 32",
  doctor: "د. كريم رضوان",
  displayPhone: "01015248015",
  whatsappNumber: "201015248015",
  address: "6 أكتوبر - الحي الأول، شارع المركزي",
  hours: "السبت إلى الخميس: 4:00 عصراً - 10:00 مساءً (الجمعة إجازة)",
  schedule: {
    timezone: "Africa/Cairo",
    closedDays: [5], // 5 = Friday (0=Sun ... 6=Sat)
    openHour: 16,
    openMinute: 0,
    closeHour: 22,
    closeMinute: 0
  },
  maps: {
    query: "32 Dental Clinic, 1st District, Central Axis, 6th of October City, Giza, Egypt",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=32+Dental+Clinic,+6th+of+October+City,+Giza,+Egypt",
    embedUrl: "https://maps.google.com/maps?q=32+Dental+Clinic,+6th+of+October+City,+Giza,+Egypt&hl=ar&z=15&output=embed"
  },
  emergencyMessage:
    "🚨 *حالة طوارئ / ألم شديد - 32 Dental Clinic*\nالسلام عليكم، أعاني من ألم شديد في الأسنان وأحتاج أقرب موعد طوارئ متاح اليوم.",
  prices: [
    {
      category: "checkup",
      categoryLabel: "الكشف والوقاية",
      name: "كشف وتشخيص شامل + خطة علاج",
      desc: "فحص كامل للأسنان واللثة مع شرح الخيارات والتكلفة النهائية قبل البدء.",
      price: "يبدأ من 250 ج.م",
      service: "كشف عام وتشخيص",
      doctor: "د. كريم رضوان",
      page: "services.html"
    },
    {
      category: "checkup",
      categoryLabel: "الكشف والوقاية",
      name: "تنظيف الجير وتلميع الأسنان بالموجات",
      desc: "إزالة الجير والتصبغات السطحية وتلميع المينا للحفاظ على صحة اللثة.",
      price: "يبدأ من 600 ج.م",
      service: "تنظيف جير وتبييض بالليزر",
      doctor: "أول طبيب متاح حسب التخصص",
      page: "service-cosmetic.html"
    },
    {
      category: "cosmetic",
      categoryLabel: "تجميل الأسنان",
      name: "تبييض الأسنان بالليزر (جلسة كاملة)",
      desc: "تفتيح آمن لدرجة لون الأسنان مع مادة حماية للثة ومزيل للحساسية.",
      price: "يبدأ من 2,500 ج.م",
      service: "تنظيف جير وتبييض بالليزر",
      doctor: "د. كريم رضوان",
      page: "service-cosmetic.html"
    },
    {
      category: "cosmetic",
      categoryLabel: "تجميل الأسنان",
      name: "عدسة فينير إيماكس (E-Max) للسن الواحد",
      desc: "عدسات ألمانية فائقة الرقة بتصميم رقمي متناسق مع ملامح الوجه.",
      price: "تبدأ من 4,500 ج.م",
      service: "تجميل الأسنان وابتسامة هوليود (فينيرز)",
      doctor: "د. كريم رضوان",
      page: "service-cosmetic.html"
    },
    {
      category: "endo",
      categoryLabel: "علاج الجذور والحشو",
      name: "حشو تجميلي بالليزر (كمبوزيت)",
      desc: "حشو مطابق للون السن الطبيعي لمعالجة التسوس أو كسور الأسنان.",
      price: "يبدأ من 800 ج.م",
      service: "علاج الجذور وحشو تجميلي",
      doctor: "أخصائي علاج الجذور والتحفظي",
      page: "service-endo.html"
    },
    {
      category: "endo",
      categoryLabel: "علاج الجذور والحشو",
      name: "علاج عصب (جذور) بالروتاري في جلسة واحدة",
      desc: "تنظيف وتعقيم القنوات العصبية بأجهزة الروتاري وقياس الجذور الإلكتروني.",
      price: "يبدأ من 1,800 ج.م",
      service: "علاج الجذور وحشو تجميلي",
      doctor: "أخصائي علاج الجذور والتحفظي",
      page: "service-endo.html"
    },
    {
      category: "implants",
      categoryLabel: "الزراعة والتركيبات",
      name: "طربوش زيركون (تاج ثابت عالي المتانة)",
      desc: "تركيبات زيركون ألمانية خالية من المعدن لحماية الضروس وتعويض الفقد.",
      price: "يبدأ من 3,000 ج.م",
      service: "تركيبات ثابتة (زيركون / إيماكس)",
      doctor: "د. كريم رضوان",
      page: "service-implants.html"
    },
    {
      category: "implants",
      categoryLabel: "الزراعة والتركيبات",
      name: "زراعة الأسنان (غرسة كورية معتمدة)",
      desc: "تعويض دائم للسن المفقود بغرسة تيتانيوم معتمدة بدون برد الأسنان المجاورة.",
      price: "تبدأ من 11,000 ج.م",
      service: "زراعة الأسنان الفورية",
      doctor: "د. كريم رضوان",
      page: "service-implants.html"
    },
    {
      category: "implants",
      categoryLabel: "الزراعة والتركيبات",
      name: "زراعة الأسنان (غرسة ألمانية / سويسرية)",
      desc: "أنظمة غرسات سويسرية وألمانية عالية الالتحام مع عظام الفك.",
      price: "تبدأ من 16,500 ج.م",
      service: "زراعة الأسنان الفورية",
      doctor: "د. كريم رضوان",
      page: "service-implants.html"
    },
    {
      category: "ortho",
      categoryLabel: "التقويم والأطفال",
      name: "تقويم الأسنان المعدني (للفكين)",
      desc: "تعديل تزاحم الأسنان وإطباق الفكين مع نظام متابعة ودفعات شهرية مرنة.",
      price: "يبدأ من 14,000 ج.م",
      service: "تقويم الأسنان",
      doctor: "أخصائي التقويم وأسنان الأطفال",
      page: "service-ortho.html"
    },
    {
      category: "ortho",
      categoryLabel: "التقويم والأطفال",
      name: "التقويم الشفاف المتحرك (Clear Aligners)",
      desc: "قوالب شفافة غير مرئية ومريحة لتعديل الأسنان بدون أسلاك.",
      price: "يبدأ من 28,000 ج.م",
      service: "تقويم الأسنان",
      doctor: "أخصائي التقويم وأسنان الأطفال",
      page: "service-ortho.html"
    },
    {
      category: "ortho",
      categoryLabel: "التقويم والأطفال",
      name: "كشف وحشو أسنان الأطفال الوقائي",
      desc: "رعاية هادئة ومحببة للأطفال مع جلسات الفلورايد وحماية الضروس اللبنية.",
      price: "يبدأ من 500 ج.م",
      service: "طب أسنان الأطفال",
      doctor: "أخصائي التقويم وأسنان الأطفال",
      page: "service-ortho.html"
    }
  ]
};

const PATIENT_PROFILE_KEY = "32dental_patient_profile";

document.addEventListener("DOMContentLoaded", () => {
  initSplashScreen();
  initStatsCounter();
  initScrollReveal();
  initTheme();
  initMobileNav();
  highlightActiveNav();
  syncClinicContactLinks();
  syncFloatingWhatsApp();
  syncEmergencyButtons();
  initClinicOpenStatus();
  initServiceBookingLinks();
  initPricesPage();
  initBookingPage();
  initCalculatorPage();
  initCasesPage();
  initServicesFaq();
  initBlogModal();
  initAftercarePage();
});

// Helper: Cairo current date/time parts
function getCairoNowParts() {
  const now = new Date();
  try {
    const dtf = new Intl.DateTimeFormat("en-US", {
      timeZone: CLINIC_CONFIG.schedule.timezone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    });
    const parts = {};
    dtf.formatToParts(now).forEach((p) => {
      if (p.type !== "literal") parts[p.type] = p.value;
    });
    const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    let hour = parseInt(parts.hour, 10);
    if (hour === 24) hour = 0;
    return {
      year: parseInt(parts.year, 10),
      month: parseInt(parts.month, 10),
      day: parseInt(parts.day, 10),
      weekday: dayMap[parts.weekday] ?? now.getDay(),
      hour,
      minute: parseInt(parts.minute, 10)
    };
  } catch (e) {
    return {
      year: now.getFullYear(),
      month: now.getMonth() + 1,
      day: now.getDate(),
      weekday: now.getDay(),
      hour: now.getHours(),
      minute: now.getMinutes()
    };
  }
}

function formatYMD(year, month, day) {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function addDaysToYMD(ymd, daysToAdd) {
  const [y, m, d] = ymd.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + daysToAdd));
  return formatYMD(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
}

function getWeekdayFromYMD(ymd) {
  const [y, m, d] = ymd.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

function getArabicDayNameFromYMD(ymd) {
  const names = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  return names[getWeekdayFromYMD(ymd)] || "";
}

function normalizeArabicDigits(str) {
  return String(str || "")
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
    .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
}

function normalizeEgyptianPhone(raw) {
  let cleaned = normalizeArabicDigits(raw).replace(/[\s\-().+]/g, "");
  if (cleaned.startsWith("0020")) cleaned = cleaned.slice(4);
  else if (cleaned.startsWith("20") && cleaned.length === 12) cleaned = cleaned.slice(2);
  if (cleaned.length === 10 && cleaned.startsWith("1")) cleaned = "0" + cleaned;
  return cleaned;
}

function isValidEgyptianMobile(raw) {
  const normalized = normalizeEgyptianPhone(raw);
  return /^01[0125]\d{8}$/.test(normalized);
}

// 1. Clinic Phone & Maps Directions Sync
function syncClinicContactLinks() {
  document.querySelectorAll("[data-clinic-phone]").forEach((el) => {
    el.textContent = CLINIC_CONFIG.displayPhone;
    if (el.tagName === "A") {
      el.href = `tel:+2${CLINIC_CONFIG.displayPhone}`;
    }
  });

  document.querySelectorAll("[data-maps-directions]").forEach((el) => {
    el.href = CLINIC_CONFIG.maps.directionsUrl;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  });

  document.querySelectorAll("[data-maps-embed]").forEach((iframe) => {
    iframe.src = CLINIC_CONFIG.maps.embedUrl;
  });
}

// 2. Floating WhatsApp & Emergency Buttons Sync
function syncFloatingWhatsApp() {
  const floatBtn = document.querySelector(".wa-float");
  if (!floatBtn) return;

  const defaultMsg = `مساء الخير ${CLINIC_CONFIG.name} 👋\nأرغب في الاستفسار وحجز موعد.`;
  floatBtn.href = `https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(defaultMsg)}`;
  floatBtn.target = "_blank";
  floatBtn.rel = "noopener noreferrer";

  const waSvgIcon = `
    <svg viewBox="0 0 32 32" width="22" height="22" fill="currentColor" aria-hidden="true">
      <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.2 28.8l6.564-1.72a12.74 12.74 0 0 0 6.24 1.624h.006c7.058 0 12.794-5.74 12.794-12.8 0-3.42-1.332-6.634-3.75-9.052A12.716 12.716 0 0 0 16.004 3.2zm0 23.344h-.004a10.61 10.61 0 0 1-5.41-1.482l-.388-.23-3.896 1.022 1.04-3.798-.254-.402a10.59 10.59 0 0 1-1.626-5.654c0-5.866 4.772-10.638 10.64-10.638 2.842 0 5.512 1.108 7.52 3.118a10.568 10.568 0 0 1 3.116 7.522c0 5.866-4.774 10.642-10.638 10.642zm5.836-7.968c-.32-.16-1.892-.934-2.186-1.04-.292-.106-.506-.16-.72.16-.212.32-.824 1.04-1.012 1.254-.186.212-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.894-1.778-2.214-.186-.32-.02-.494.14-.652.144-.144.32-.374.48-.56.16-.186.212-.32.32-.534.106-.212.054-.4-.026-.56-.08-.16-.72-1.734-.986-2.374-.26-.624-.524-.54-.72-.55l-.614-.01c-.212 0-.56.08-.852.4-.292.32-1.118 1.094-1.118 2.668s1.144 3.094 1.304 3.308c.16.212 2.252 3.438 5.456 4.822.762.33 1.356.526 1.82.674.766.244 1.462.21 2.012.128.614-.092 1.892-.774 2.158-1.52.266-.748.266-1.388.186-1.52-.08-.134-.292-.214-.612-.374z"/>
    </svg>
  `;

  floatBtn.innerHTML = `${waSvgIcon}<span>واتساب العيادة</span>`;
}

function syncEmergencyButtons() {
  const emergencyUrl = `https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(CLINIC_CONFIG.emergencyMessage)}`;
  document.querySelectorAll("[data-emergency-wa]").forEach((btn) => {
    btn.href = emergencyUrl;
    btn.target = "_blank";
    btn.rel = "noopener noreferrer";
  });
}

function sendDirectWhatsApp(messageText) {
  const url = `https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(messageText)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

// 3. Live Clinic Open / Closed Status (Cairo Time)
function computeClinicStatus() {
  const now = getCairoNowParts();
  const s = CLINIC_CONFIG.schedule;
  const nowMinutes = now.hour * 60 + now.minute;
  const openMinutes = s.openHour * 60 + s.openMinute;
  const closeMinutes = s.closeHour * 60 + s.closeMinute;
  const isClosedDay = s.closedDays.includes(now.weekday);

  if (isClosedDay) {
    return {
      isOpen: false,
      label: "مغلق اليوم (إجازة الجمعة) • نفتح السبت 4:00 عصراً"
    };
  }

  if (nowMinutes >= openMinutes && nowMinutes < closeMinutes) {
    return {
      isOpen: true,
      label: "مفتوح الآن • حتى 10:00 مساءً"
    };
  }

  if (nowMinutes < openMinutes) {
    return {
      isOpen: false,
      label: "مغلق الآن • نفتح اليوم 4:00 عصراً"
    };
  }

  // After closing hour: check if tomorrow is Friday
  const tomorrowWeekday = (now.weekday + 1) % 7;
  if (s.closedDays.includes(tomorrowWeekday)) {
    return {
      isOpen: false,
      label: "مغلق الآن • نفتح السبت 4:00 عصراً"
    };
  }

  return {
    isOpen: false,
    label: "مغلق الآن • نفتح غداً 4:00 عصراً"
  };
}

function initClinicOpenStatus() {
  const badges = document.querySelectorAll("[data-open-status]");
  if (!badges.length) return;

  const render = () => {
    const status = computeClinicStatus();
    badges.forEach((badge) => {
      badge.classList.remove("is-open", "is-closed");
      badge.classList.add(status.isOpen ? "is-open" : "is-closed");
      badge.innerHTML = `<span class="status-dot" aria-hidden="true"></span><span>${status.label}</span>`;
    });
  };

  render();
  setInterval(render, 60000);
}

// 4. Dark / Light Theme Persistence
function initTheme() {
  const themeToggle = document.getElementById("themeToggle");
  const htmlEl = document.documentElement;
  const savedTheme = localStorage.getItem("32dental_theme") || "light";

  htmlEl.setAttribute("data-theme", savedTheme);
  if (themeToggle) {
    themeToggle.textContent = savedTheme === "dark" ? "☀️" : "🌙";
    themeToggle.addEventListener("click", () => {
      const current = htmlEl.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      htmlEl.setAttribute("data-theme", next);
      localStorage.setItem("32dental_theme", next);
      themeToggle.textContent = next === "dark" ? "☀️" : "🌙";
    });
  }
}

// 5. Right-Side Dashboard Drawer Navigation
function initMobileNav() {
  const openBtn = document.getElementById("drawerToggle");
  const closeBtn = document.getElementById("drawerClose");
  const drawer = document.getElementById("sideDrawer");
  const overlay = document.getElementById("drawerOverlay");
  if (!openBtn || !drawer || !overlay) return;

  const openDrawer = () => {
    drawer.classList.add("open");
    overlay.classList.add("open");
    document.body.classList.add("drawer-open");
    openBtn.setAttribute("aria-expanded", "true");
    drawer.setAttribute("aria-hidden", "false");
  };

  const closeDrawer = () => {
    drawer.classList.remove("open");
    overlay.classList.remove("open");
    document.body.classList.remove("drawer-open");
    openBtn.setAttribute("aria-expanded", "false");
    drawer.setAttribute("aria-hidden", "true");
  };

  openBtn.addEventListener("click", () => {
    if (drawer.classList.contains("open")) closeDrawer();
    else openDrawer();
  });

  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  overlay.addEventListener("click", closeDrawer);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) {
      closeDrawer();
    }
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });
}

// 6. Active Link Highlight (Drawer + Nav)
function highlightActiveNav() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".drawer-nav a, .nav-links a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.add("active");
    }
  });
}

// 7. Cross-Page Booking Parameter Passing
function initServiceBookingLinks() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-book-service]");
    if (!btn) return;
    const service = btn.getAttribute("data-book-service");
    const doctor = btn.getAttribute("data-book-doctor") || "";
    const notes = btn.getAttribute("data-book-notes") || "";
    if (service) localStorage.setItem("32dental_selected_service", service);
    if (doctor) localStorage.setItem("32dental_selected_doctor", doctor);
    if (notes) localStorage.setItem("32dental_selected_notes", notes);
  });
}

// 8. Prices Page Rendering & Filtering (prices.html)
function initPricesPage() {
  const grid = document.getElementById("pricesGrid");
  if (!grid) return;

  const renderCards = (category) => {
    const items =
      category === "all"
        ? CLINIC_CONFIG.prices
        : CLINIC_CONFIG.prices.filter((item) => item.category === category);

    grid.innerHTML = items
      .map(
        (item) => `
        <article class="price-card">
          <div>
            <span class="price-cat-tag">${item.categoryLabel}</span>
            <h3>${item.name}</h3>
            <p>${item.desc}</p>
          </div>
          <div>
            <div class="price-amount-box">
              <span>التكلفة التقريبية</span>
              <strong>${item.price}</strong>
            </div>
            <div class="price-card-actions" style="margin-top: 12px;">
              <a href="booking.html" class="btn btn-primary" data-book-service="${item.service}" data-book-doctor="${item.doctor}">احجز الآن ←</a>
              <a href="${item.page}" class="btn btn-outline">تفاصيل الخدمة</a>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  };

  renderCards("all");

  document.querySelectorAll("[data-price-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-price-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCards(btn.getAttribute("data-price-filter"));
    });
  });
}

// 9. Booking Page Logic (booking.html) — Friday Block + Egyptian Phone + Returning Patient Memory
function initBookingPage() {
  const form = document.getElementById("fullBookingForm");
  if (!form) return;

  const previewEl = document.getElementById("liveMessagePreview");
  const fullNameInput = document.getElementById("fullName");
  const phoneInput = document.getElementById("phoneNumber");
  const ageInput = document.getElementById("patientAge");
  const dateInput = document.getElementById("bookingDate");
  const phoneFeedback = document.getElementById("phoneFeedback");
  const dateFeedback = document.getElementById("dateFeedback");
  const returningBanner = document.getElementById("returningPatientBanner");
  const returningNameEl = document.getElementById("returningPatientName");
  const clearSavedBtn = document.getElementById("clearSavedPatientBtn");

  // Compute Cairo today & skip Friday as default
  const cairoNow = getCairoNowParts();
  const todayYMD = formatYMD(cairoNow.year, cairoNow.month, cairoNow.day);
  const defaultYMD = CLINIC_CONFIG.schedule.closedDays.includes(getWeekdayFromYMD(todayYMD))
    ? addDaysToYMD(todayYMD, 1)
    : todayYMD;

  dateInput.min = todayYMD;
  dateInput.value = defaultYMD;

  // Restore returning patient profile from localStorage
  try {
    const rawProfile = localStorage.getItem(PATIENT_PROFILE_KEY);
    if (rawProfile) {
      const profile = JSON.parse(rawProfile);
      if (profile && (profile.fullName || profile.phoneNumber)) {
        if (profile.fullName) fullNameInput.value = profile.fullName;
        if (profile.phoneNumber) phoneInput.value = profile.phoneNumber;
        if (profile.patientAge) ageInput.value = profile.patientAge;
        if (returningBanner && returningNameEl && profile.fullName) {
          returningNameEl.textContent = profile.fullName;
          returningBanner.classList.add("visible");
        }
      }
    }
  } catch (e) {
    // Ignore storage errors
  }

  if (clearSavedBtn) {
    clearSavedBtn.addEventListener("click", () => {
      localStorage.removeItem(PATIENT_PROFILE_KEY);
      fullNameInput.value = "";
      phoneInput.value = "";
      ageInput.value = "";
      if (returningBanner) returningBanner.classList.remove("visible");
      validatePhone(false);
      updatePreview();
    });
  }

  // Restore cross-page pre-selected service/doctor/notes
  const savedService = localStorage.getItem("32dental_selected_service");
  const savedDoctor = localStorage.getItem("32dental_selected_doctor");
  const savedNotes = localStorage.getItem("32dental_selected_notes");

  if (savedService) {
    const serviceSelect = document.getElementById("serviceType");
    for (let opt of serviceSelect.options) {
      if (opt.value.includes(savedService) || savedService.includes(opt.value)) {
        serviceSelect.value = opt.value;
        break;
      }
    }
    localStorage.removeItem("32dental_selected_service");
  }

  if (savedDoctor) {
    const docSelect = document.getElementById("doctorChoice");
    for (let opt of docSelect.options) {
      if (opt.value.includes(savedDoctor)) {
        docSelect.value = opt.value;
        break;
      }
    }
    localStorage.removeItem("32dental_selected_doctor");
  }

  if (savedNotes) {
    document.getElementById("medicalNotes").value = savedNotes;
    localStorage.removeItem("32dental_selected_notes");
  }

  // Validation helpers
  function validateDate(showMessages = true) {
    const val = dateInput.value;
    if (!val) {
      dateInput.classList.add("input-error");
      dateInput.classList.remove("input-valid");
      if (dateFeedback && showMessages) {
        dateFeedback.className = "field-feedback is-error";
        dateFeedback.textContent = "يرجى اختيار يوم مناسب للحجز.";
      }
      return false;
    }

    if (val < todayYMD) {
      dateInput.classList.add("input-error");
      dateInput.classList.remove("input-valid");
      if (dateFeedback && showMessages) {
        dateFeedback.className = "field-feedback is-error";
        dateFeedback.textContent = "لا يمكن اختيار تاريخ سابق لليوم.";
      }
      return false;
    }

    const weekday = getWeekdayFromYMD(val);
    if (CLINIC_CONFIG.schedule.closedDays.includes(weekday)) {
      const nextSat = addDaysToYMD(val, 1);
      dateInput.classList.add("input-error");
      dateInput.classList.remove("input-valid");
      dateInput.setCustomValidity("يوم الجمعة إجازة رسمية للعيادة");
      if (dateFeedback && showMessages) {
        dateFeedback.className = "field-feedback is-error";
        dateFeedback.innerHTML =
          `يوم الجمعة إجازة رسمية للعيادة — يرجى اختيار يوم من السبت إلى الخميس. ` +
          `<br><button type="button" class="quick-fix-btn" data-set-date="${nextSat}">اختيار يوم السبت (${nextSat})</button>`;
        const fixBtn = dateFeedback.querySelector("[data-set-date]");
        if (fixBtn) {
          fixBtn.addEventListener("click", () => {
            dateInput.value = nextSat;
            validateDate(true);
            updatePreview();
          });
        }
      }
      return false;
    }

    dateInput.setCustomValidity("");
    dateInput.classList.remove("input-error");
    dateInput.classList.add("input-valid");
    if (dateFeedback) {
      dateFeedback.className = "field-feedback is-valid";
      dateFeedback.textContent = `✓ يوم ${getArabicDayNameFromYMD(val)} متاح للحجز (4:00 م - 10:00 م).`;
    }
    return true;
  }

  function validatePhone(showMessages = true) {
    const raw = phoneInput.value.trim();
    if (!raw) {
      phoneInput.classList.remove("input-error", "input-valid");
      phoneInput.setCustomValidity("");
      if (phoneFeedback) {
        phoneFeedback.className = "field-feedback";
        phoneFeedback.textContent = "";
      }
      return false;
    }

    if (!isValidEgyptianMobile(raw)) {
      phoneInput.classList.add("input-error");
      phoneInput.classList.remove("input-valid");
      phoneInput.setCustomValidity("يرجى إدخال رقم موبايل مصري صحيح مكون من 11 رقم يبدأ بـ 01");
      if (phoneFeedback && showMessages) {
        phoneFeedback.className = "field-feedback is-error";
        phoneFeedback.textContent = "يرجى إدخال رقم موبايل مصري صحيح (11 رقم يبدأ بـ 010 أو 011 أو 012 أو 015).";
      }
      return false;
    }

    phoneInput.setCustomValidity("");
    phoneInput.classList.remove("input-error");
    phoneInput.classList.add("input-valid");
    if (phoneFeedback) {
      phoneFeedback.className = "field-feedback is-valid";
      phoneFeedback.textContent = "✓ رقم موبايل مصري صحيح.";
    }
    return true;
  }

  function savePatientProfile() {
    try {
      const name = fullNameInput.value.trim();
      const phone = normalizeEgyptianPhone(phoneInput.value.trim());
      const age = ageInput.value.trim();
      if (name || isValidEgyptianMobile(phone)) {
        localStorage.setItem(
          PATIENT_PROFILE_KEY,
          JSON.stringify({
            fullName: name,
            phoneNumber: isValidEgyptianMobile(phone) ? phone : phoneInput.value.trim(),
            patientAge: age
          })
        );
      }
    } catch (e) {
      // Ignore storage errors
    }
  }

  dateInput.addEventListener("change", () => {
    validateDate(true);
    updatePreview();
  });

  phoneInput.addEventListener("input", () => {
    validatePhone(true);
    savePatientProfile();
    updatePreview();
  });

  fullNameInput.addEventListener("input", savePatientProfile);
  ageInput.addEventListener("input", savePatientProfile);

  document.querySelectorAll("#timeSlotGroup .radio-card").forEach((card) => {
    card.addEventListener("click", () => {
      document.querySelectorAll("#timeSlotGroup .radio-card").forEach((c) => c.classList.remove("selected"));
      card.classList.add("selected");
      card.querySelector("input").checked = true;
      updatePreview();
    });
  });

  function buildFormattedMessage() {
    const name = fullNameInput.value.trim() || "[الاسم]";
    const rawPhone = phoneInput.value.trim();
    const phone = isValidEgyptianMobile(rawPhone) ? normalizeEgyptianPhone(rawPhone) : rawPhone || "[رقم الموبايل]";
    const age = ageInput.value.trim();
    const visitType = document.getElementById("visitType").value;
    const service = document.getElementById("serviceType").value;
    const doctor = document.getElementById("doctorChoice").value;
    const dateVal = dateInput.value;
    const timeSlot = document.querySelector('input[name="timeSlot"]:checked')?.value || "من 4:00 م إلى 6:00 م";
    const notes = document.getElementById("medicalNotes").value.trim();

    let dayLabel = dateVal;
    if (dateVal) {
      dayLabel = `${getArabicDayNameFromYMD(dateVal)} (${dateVal})`;
    }

    return (
      `🦷 *طلب حجز موعد جديد - ${CLINIC_CONFIG.name}*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `👤 *الاسم:* ${name}\n` +
      `📱 *الموبايل:* ${phone}\n` +
      (age ? `🎂 *السن:* ${age} سنة\n` : "") +
      `📋 *نوع الزيارة:* ${visitType}\n` +
      `✨ *الخدمة المطلوبة:* ${service}\n` +
      `👨‍⚕️ *الطبيب:* ${doctor}\n` +
      `📅 *التاريخ المفضل:* ${dayLabel}\n` +
      `⏰ *الفترة:* ${timeSlot}\n` +
      (notes ? `📝 *ملاحظات الحالة:* ${notes}\n` : "") +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `برجاء تأكيد الموعد. شكراً لكم!`
    );
  }

  function updatePreview() {
    previewEl.textContent = buildFormattedMessage();
  }

  form.addEventListener("input", updatePreview);
  form.addEventListener("change", updatePreview);

  validateDate(true);
  if (phoneInput.value.trim()) validatePhone(true);
  updatePreview();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const phoneOk = validatePhone(true);
    const dateOk = validateDate(true);

    if (!phoneOk) {
      phoneInput.focus();
      return;
    }
    if (!dateOk) {
      dateInput.focus();
      return;
    }

    phoneInput.value = normalizeEgyptianPhone(phoneInput.value);
    savePatientProfile();
    sendDirectWhatsApp(buildFormattedMessage());
  });
}

// 10. Improved Smart Symptom Assistant (calculator.html)
function initCalculatorPage() {
  const wizardBox = document.getElementById("smartWizard");
  if (!wizardBox) return;

  const state = { goal: "", urgency: "", patient: "" };
  const step1 = document.getElementById("step1");
  const step2 = document.getElementById("step2");
  const step3 = document.getElementById("step3");
  const resultBox = document.getElementById("resultBox");
  const progressFill = document.getElementById("progressFill");

  document.querySelectorAll("[data-goal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.goal = btn.getAttribute("data-goal");
      step1.style.display = "none";
      step2.style.display = "block";
      progressFill.style.width = "66.6%";
    });
  });

  document.querySelectorAll("[data-urgency]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.urgency = btn.getAttribute("data-urgency");
      step2.style.display = "none";
      step3.style.display = "block";
      progressFill.style.width = "100%";
    });
  });

  document.querySelectorAll("[data-patient]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.patient = btn.getAttribute("data-patient");
      step3.style.display = "none";
      resultBox.style.display = "block";

      const recommendations = {
        pain: {
          service: "علاج الجذور وحشو تجميلي",
          title: "ترشيح مبدئي: فحص ألم الضرس (حشو تجميلي أو علاج جذور)",
          desc: "أعراضك تشير غالباً لحاجة الضرس إلى فحص بالأشعة الرقمية لتحديد ما إذا كان يكفي حشو تجميلي بسيط أو علاج عصب بالروتاري في جلسة واحدة بدون ألم.",
          doctor: "أخصائي علاج الجذور والتحفظي",
          sessions: "1 إلى 2 جلسة",
          price: "يبدأ من 800 ج.م (حشو) / 1,800 ج.م (عصب)",
          servicePage: "service-endo.html",
          steps: [
            "أشعة رقمية فورية لتحديد عمق التسوس أو التهاب العصب.",
            "تخدير موضعي مريح وإنهاء مصدر الألم في نفس الجلسة.",
            "شرح تكلفة الحشو أو الطربوش النهائي قبل الاستكمال."
          ]
        },
        cosmetic: {
          service: "تجميل الأسنان وابتسامة هوليود (فينيرز)",
          title: "ترشيح مبدئي: استشارة تجميل الابتسامة (تبييض أو فينيرز إيماكس)",
          desc: "نبدأ بجلسة تقييم وتصوير رقمي للابتسامة لتحديد الأنسب لحالتك سواء تبييض بالليزر أو عدسات إيماكس طبيعية متناسقة مع ملامح الوجه.",
          doctor: "د. كريم رضوان (مدير المركز)",
          sessions: "1 إلى 3 جلسات",
          price: "يبدأ من 2,500 ج.م (تبييض) / 4,500 ج.م للسن (فينيرز)",
          servicePage: "service-cosmetic.html",
          steps: [
            "فحص صحة اللثة والمينا قبل أي إجراء تجميلي.",
            "تجربة شكل مبدئي للابتسامة (Mock-up) في حالات الفينيرز.",
            "اختيار الدرجة الطبيعية الأنسب لبشرتك."
          ]
        },
        missing: {
          service: "زراعة الأسنان الفورية",
          title: "ترشيح مبدئي: تعويض الأسنان المفقودة (زراعة أو تركيبة ثابتة)",
          desc: "أفضل خطوة أولى هي فحص المسافة وعظام الفك بالأشعة المقطعية لتحديد إمكانية الزراعة الفورية أو اختيار تركيبة زيركون ثابتة.",
          doctor: "د. كريم رضوان (مدير المركز)",
          sessions: "30 - 45 دقيقة للغرسة + متابعة التركيب",
          price: "تبدأ من 11,000 ج.م للغرسة / 3,000 ج.م للزيركون",
          servicePage: "service-implants.html",
          steps: [
            "فحص بالأشعة المقطعية 3D لتقييم كثافة العظام.",
            "عرض أنظمة الغرسات المتاحة (كوري / ألماني / سويسري) بالأسعار.",
            "وضع خطة زمنية واضحة حتى تركيب التاج النهائي."
          ]
        },
        ortho: {
          service: "تقويم الأسنان",
          title: "ترشيح مبدئي: استشارة تقويم الأسنان (معدني أو شفاف)",
          desc: "يتم فحص إطباق الفكين ودرجة التزاحم لتحديد النوع الأنسب لحالتك والمدة المتوقعة ونظام الدفعات الشهرية.",
          doctor: "أخصائي التقويم وأسنان الأطفال",
          sessions: "متابعة كل 3 إلى 4 أسابيع",
          price: "يبدأ من 14,000 ج.م (معدني) / 28,000 ج.م (شفاف)",
          servicePage: "service-ortho.html",
          steps: [
            "أخذ قياسات رقمية وتقييم إطباق الفكين.",
            "مقارنة بين التقويم المعدني والخزفي والشفاف لحالتك.",
            "تحديد خطة التقسيط الشهري والمدة المتوقعة."
          ]
        }
      };

      const rec = { ...recommendations[state.goal] };
      if (state.patient.includes("طفل")) {
        rec.service = "طب أسنان الأطفال";
        rec.doctor = "أخصائي التقويم وأسنان الأطفال";
        rec.title = `ترشيح مبدئي لطفل: ${rec.title.replace("ترشيح مبدئي: ", "")}`;
        rec.price = "يبدأ من 500 ج.م (كشف وحشو أطفال)";
        rec.servicePage = "service-ortho.html";
      }

      document.getElementById("resTitle").textContent = rec.title;
      document.getElementById("resDesc").textContent = rec.desc;
      document.getElementById("resDoctor").textContent = rec.doctor;
      document.getElementById("resSessions").textContent = rec.sessions;

      const priceEl = document.getElementById("resPrice");
      if (priceEl) priceEl.textContent = rec.price;

      const urgencyEl = document.getElementById("resUrgency");
      if (urgencyEl) urgencyEl.textContent = state.urgency;

      const stepsList = document.getElementById("resStepsList");
      if (stepsList) {
        stepsList.innerHTML = rec.steps.map((s) => `<li>${s}</li>`).join("");
      }

      const servicePageBtn = document.getElementById("resServicePageBtn");
      if (servicePageBtn) {
        servicePageBtn.href = rec.servicePage;
      }

      const urgentBox = document.getElementById("resUrgentBox");
      if (urgentBox) {
        if (state.urgency.includes("عاجلة")) {
          urgentBox.classList.add("visible");
        } else {
          urgentBox.classList.remove("visible");
        }
      }

      const proceedBtn = document.getElementById("proceedBookBtn");
      proceedBtn.onclick = () => {
        localStorage.setItem("32dental_selected_service", rec.service);
        localStorage.setItem("32dental_selected_doctor", rec.doctor);
        localStorage.setItem(
          "32dental_selected_notes",
          `ترشيح مساعد الأعراض (مبدئي): ${rec.title} | الحالة: ${state.urgency} | الفئة: ${state.patient}`
        );
      };
    });
  });

  const resetBtn = document.getElementById("resetWizardBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      resultBox.style.display = "none";
      step1.style.display = "block";
      progressFill.style.width = "33.3%";
    });
  }
}

// 11. Cases Filter & Before/After Sliders (cases.html)
function initCasesPage() {
  const filterBtns = document.querySelectorAll(".filter-btn[data-filter]");
  if (filterBtns.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.getAttribute("data-filter");
        document.querySelectorAll(".case-card").forEach((card) => {
          card.style.display = filter === "all" || card.getAttribute("data-category") === filter ? "block" : "none";
        });
      });
    });
  }

  document.querySelectorAll(".ba-box").forEach((box) => {
    const beforeImg = box.querySelector(".ba-before-layer");
    const line = box.querySelector(".ba-line");
    let active = false;

    const move = (clientX) => {
      const rect = box.getBoundingClientRect();
      const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
      const pct = (x / rect.width) * 100;
      beforeImg.style.clipPath = `inset(0 0 0 ${pct}%)`;
      line.style.left = `${pct}%`;
    };

    box.addEventListener("mousedown", (e) => {
      active = true;
      move(e.clientX);
    });
    window.addEventListener("mouseup", () => {
      active = false;
    });
    window.addEventListener("mousemove", (e) => {
      if (active) move(e.clientX);
    });
    box.addEventListener("touchmove", (e) => move(e.touches[0].clientX), { passive: true });
  });
}

// 12. Services FAQ Accordion
function initServicesFaq() {
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.parentElement.classList.toggle("open");
    });
  });
}

// 13. Blog Reader Modal (blog.html)
function initBlogModal() {
  const modal = document.getElementById("articleModal");
  if (!modal) return;

  const titleEl = document.getElementById("modalArticleTitle");
  const bodyEl = document.getElementById("modalArticleBody");
  const closeBtn = document.getElementById("closeArticleModal");

  document.querySelectorAll("[data-article-title]").forEach((btn) => {
    btn.addEventListener("click", () => {
      titleEl.textContent = btn.getAttribute("data-article-title");
      bodyEl.textContent = btn.getAttribute("data-article-content");
      modal.classList.add("open");
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => modal.classList.remove("open"));
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
}

// 14. Aftercare Page (aftercare.html) — Accordion + WhatsApp Self-Send + Copy
function initAftercarePage() {
  const cards = document.querySelectorAll(".aftercare-card");
  if (!cards.length) return;

  // Open target card if URL hash matches
  const hashId = window.location.hash.replace("#", "");
  if (hashId) {
    const target = document.getElementById(hashId);
    if (target && target.classList.contains("aftercare-card")) {
      cards.forEach((c) => c.classList.remove("open"));
      target.classList.add("open");
    }
  }

  cards.forEach((card) => {
    const head = card.querySelector(".ac-head");
    if (head) {
      head.addEventListener("click", () => {
        card.classList.toggle("open");
      });
    }

    const buildText = () => {
      const title = card.querySelector(".ac-title-text")?.textContent.trim() || "";
      const sections = [];
      card.querySelectorAll(".ac-col").forEach((col) => {
        const heading = col.querySelector("h4")?.textContent.trim() || "";
        const items = Array.from(col.querySelectorAll("li")).map((li) => `• ${li.textContent.trim()}`);
        sections.push(`*${heading}*\n${items.join("\n")}`);
      });
      const warn = card.querySelector(".ac-warning")?.textContent.trim() || "";
      return (
        `🦷 *${title}*\n` +
        `من ${CLINIC_CONFIG.name} - ${CLINIC_CONFIG.doctor}\n` +
        `━━━━━━━━━━━━━━━━━━━━\n` +
        sections.join("\n\n") +
        (warn ? `\n\n⚠️ ${warn}` : "") +
        `\n\n📞 للتواصل أو الطوارئ: ${CLINIC_CONFIG.displayPhone}`
      );
    };

    const waBtn = card.querySelector("[data-wa-self]");
    if (waBtn) {
      waBtn.addEventListener("click", () => {
        const url = `https://wa.me/?text=${encodeURIComponent(buildText())}`;
        window.open(url, "_blank", "noopener,noreferrer");
      });
    }

    const copyBtn = card.querySelector("[data-copy-guide]");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const text = buildText();
        try {
          await navigator.clipboard.writeText(text);
          const oldLabel = copyBtn.textContent;
          copyBtn.textContent = "✓ تم نسخ التعليمات";
          setTimeout(() => {
            copyBtn.textContent = oldLabel;
          }, 2200);
        } catch (e) {
          window.prompt("انسخ التعليمات:", text);
        }
      });
    }
  });
}

// 15. Smooth Cross-Dissolve Splash Screen -> Main Page
function initSplashScreen() {
  const splash = document.getElementById("splashScreen");
  if (!splash) return;

  document.body.classList.add("has-splash");

  setTimeout(() => {
    splash.classList.add("hidden");
    requestAnimationFrame(() => {
      document.body.classList.add("site-revealed");
    });

    setTimeout(() => {
      splash.remove();
      document.body.classList.remove("has-splash", "site-revealed");
    }, 1200);
  }, 2100);
}

// 16. Staggered Scroll Reveal Across All Pages
function initScrollReveal() {
  const targets = document.querySelectorAll(
    ".section-header, .card, .service-detail-card, .case-card, .team-member-card, .lead-doctor-card, .blog-card, .cta-banner, .faq-item, .wizard-box, .visit-step-card, .aftercare-card, .price-card"
  );

  if (!targets.length) return;

  targets.forEach((el) => el.classList.add("reveal-item"));

  const observer = new IntersectionObserver(
    (entries, obs) => {
      let batchIndex = 0;
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = batchIndex * 90;
          setTimeout(() => {
            entry.target.classList.add("is-visible");
          }, delay);
          batchIndex++;
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: "0px 0px -30px 0px"
    }
  );

  targets.forEach((el) => observer.observe(el));
}

// 17. Animated Stats Counter (0 -> Target Number)
function initStatsCounter() {
  const statElements = document.querySelectorAll(".hero-stats .stat-item h3");
  if (!statElements.length) return;

  const hasSplash = Boolean(document.getElementById("splashScreen"));
  const startDelay = hasSplash ? 2250 : 250;

  const animateValue = (el, target, decimals, prefix, suffix, duration) => {
    let startTime = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;

      const formatted = decimals > 0 ? current.toFixed(decimals) : Math.floor(current);
      el.textContent = `${prefix}${formatted}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        const finalFormatted = decimals > 0 ? target.toFixed(decimals) : target;
        el.textContent = `${prefix}${finalFormatted}${suffix}`;
      }
    };

    requestAnimationFrame(step);
  };

  statElements.forEach((el) => {
    const rawText = el.textContent.trim();
    const match = rawText.match(/^(.*?)(\d+(?:\.\d+)?)(.*)$/);
    if (!match) return;

    const prefix = match[1];
    const target = parseFloat(match[2]);
    const suffix = match[3];
    const decimals = match[2].includes(".") ? match[2].split(".")[1].length : 0;

    el.textContent = `${prefix}${decimals > 0 ? (0).toFixed(decimals) : 0}${suffix}`;

    setTimeout(() => {
      animateValue(el, target, decimals, prefix, suffix, 1600);
    }, startDelay);
  });
}
