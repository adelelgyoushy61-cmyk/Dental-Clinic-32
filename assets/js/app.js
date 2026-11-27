const CLINIC_CONFIG = {
  name: "Dental Clinic 32",
  doctor: "د. كريم رضوان",
  displayPhone: "01015248015",
  whatsappNumber: "201015248015",
  address: "6 أكتوبر - الحي الأول، شارع المركزي",
  hours: "السبت إلى الخميس: 4:00 عصراً - 10:00 مساءً"
};

document.addEventListener("DOMContentLoaded", () => {
  initSplashScreen();
  initStatsCounter();
  initScrollReveal();
  initSmoothScroll();
  initSplashScreen();
  initTheme();
  initMobileNav();
  highlightActiveNav();
  syncFloatingWhatsApp();
  initServiceBookingLinks();
  initBookingPage();
  initCalculatorPage();
  initCasesPage();
  initServicesFaq();
  initBlogModal();
});

// 1. Floating WhatsApp Sync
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

function sendDirectWhatsApp(messageText) {
  const url = `https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(messageText)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

// 2. Dark / Light Theme Persistence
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

// 3. Mobile Navigation (مع إغلاق عند الضغط بالخارج أو زر Escape)
function initMobileNav() {
  const mobileToggle = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");
  if (!mobileToggle || !navLinks) return;

  const closeMenu = () => {
    navLinks.classList.remove("active");
    mobileToggle.setAttribute("aria-expanded", "false");
  };

  mobileToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = navLinks.classList.toggle("active");
    mobileToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (e) => {
    if (!navLinks.contains(e.target) && !mobileToggle.contains(e.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
}

// 4. Active Link Highlight
function highlightActiveNav() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });
}

// 5. Cross-Page Booking Parameter Passing
function initServiceBookingLinks() {
  document.querySelectorAll("[data-book-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const service = btn.getAttribute("data-book-service");
      const doctor = btn.getAttribute("data-book-doctor") || "";
      const notes = btn.getAttribute("data-book-notes") || "";
      if (service) localStorage.setItem("32dental_selected_service", service);
      if (doctor) localStorage.setItem("32dental_selected_doctor", doctor);
      if (notes) localStorage.setItem("32dental_selected_notes", notes);
    });
  });
}

// 6. Booking Page Logic (booking.html)
function initBookingPage() {
  const form = document.getElementById("fullBookingForm");
  if (!form) return;

  const notesInput = document.getElementById("medicalNotes");
if (notesInput) {
  notesInput.addEventListener("input", () => {
    notesInput.style.height = "auto";
    notesInput.style.height = `${Math.min(notesInput.scrollHeight, 260)}px`;
  });
}

  const previewEl = document.getElementById("liveMessagePreview");
  const dateInput = document.getElementById("bookingDate");

  const today = new Date().toISOString().split("T")[0];
  dateInput.min = today;
  dateInput.value = today;

  const savedService = localStorage.getItem("32dental_selected_service");
  const savedDoctor = localStorage.getItem("32dental_selected_doctor");
  const savedNotes = localStorage.getItem("32dental_selected_notes");

  if (savedService) {
    const serviceSelect = document.getElementById("serviceType");
    for (const opt of serviceSelect.options) {
      if (opt.value.includes(savedService) || savedService.includes(opt.value)) {
        serviceSelect.value = opt.value;
        break;
      }
    }
    localStorage.removeItem("32dental_selected_service");
  }

  if (savedDoctor) {
    const docSelect = document.getElementById("doctorChoice");
    for (const opt of docSelect.options) {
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

  document.querySelectorAll("#timeSlotGroup .radio-card").forEach((card) => {
    card.addEventListener("click", () => {
      document.querySelectorAll("#timeSlotGroup .radio-card").forEach((c) => c.classList.remove("selected"));
      card.classList.add("selected");
      card.querySelector("input").checked = true;
      updatePreview();
    });
  });

  function buildFormattedMessage() {
    const name = document.getElementById("fullName").value.trim() || "[الاسم]";
    const phone = document.getElementById("phoneNumber").value.trim() || "[رقم الموبايل]";
    const age = document.getElementById("patientAge").value.trim();
    const visitType = document.getElementById("visitType").value;
    const service = document.getElementById("serviceType").value;
    const doctor = document.getElementById("doctorChoice").value;
    const dateVal = document.getElementById("bookingDate").value;
    const timeSlot = document.querySelector('input[name="timeSlot"]:checked')?.value || "من 4:00 م إلى 6:00 م";
    const notes = document.getElementById("medicalNotes").value.trim();

    let dayLabel = dateVal;
    if (dateVal) {
      const d = new Date(`${dateVal}T00:00:00`);
      const arDay = d.toLocaleDateString("ar-EG", { weekday: "long" });
      dayLabel = `${arDay} (${dateVal})`;
    }

    return (
      `🦷 *طلب حجز موعد جديد - 32 Dental Clinic*\n` +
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
  updatePreview();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    sendDirectWhatsApp(buildFormattedMessage());
  });
}

// 7. Smart Calculator Wizard Logic (calculator.html)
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
          title: "علاج الجذور أو الحشو التجميلي الدقيق",
          desc: "يتم فحص الضرس بالأشعة الرقمية لتحديد ما إذا كان يحتاج حشو تجميلي بسيط أو علاج عصب في جلسة واحدة بدون ألم.",
          doctor: "أخصائي علاج الجذور والتحفظي",
          sessions: "1 إلى 2 جلسة"
        },
        cosmetic: {
          service: "تجميل الأسنان وابتسامة هوليود (فينيرز)",
          title: "تصميم الابتسامة الرقمية / الفينيرز / التبييض",
          desc: "نبدأ بجلسة تخطيط وتصوير للابتسامة لاختيار الدرجة والشكل الأنسب لملامح وجهك سواء بالليزر أو عدسات الإيماكس.",
          doctor: "د. كريم رضوان (مدير المركز)",
          sessions: "1 إلى 3 جلسات"
        },
        missing: {
          service: "زراعة الأسنان الفورية",
          title: "زراعة الأسنان أو التركيبات الثابتة",
          desc: "يتم عمل فحص ثلاثي الأبعاد لعظام الفك لاختيار أفضل نظام غرسات عالمي أو تركيبة زيركون ثابتة تعوض السن المفقود بالكامل.",
          doctor: "د. كريم رضوان (مدير المركز)",
          sessions: "خطة زمنية حسب حالة العظام"
        },
        ortho: {
          service: "تقويم الأسنان",
          title: "تقويم الأسنان الشفاف أو المعدني",
          desc: "فحص شامل لإطباق الفكين وتحديد أنسب نوع تقويم لتحقيق تناسق مثالي للأسنان بأقل فترة ممكنة.",
          doctor: "أخصائي التقويم وأسنان الأطفال",
          sessions: "متابعة شهرية منتظمة"
        }
      };

      const rec = { ...recommendations[state.goal] };
      if (state.patient.includes("طفل")) {
        rec.service = "طب أسنان الأطفال";
        rec.doctor = "أخصائي التقويم وأسنان الأطفال";
      }

      document.getElementById("resTitle").textContent = rec.title;
      document.getElementById("resDesc").textContent = rec.desc;
      document.getElementById("resDoctor").textContent = rec.doctor;
      document.getElementById("resSessions").textContent = rec.sessions;

      const proceedBtn = document.getElementById("proceedBookBtn");
      proceedBtn.onclick = () => {
        localStorage.setItem("32dental_selected_service", rec.service);
        localStorage.setItem("32dental_selected_doctor", rec.doctor);
        localStorage.setItem(
          "32dental_selected_notes",
          `نتيجة المساعد الذكي: ${rec.title} | الحالة: ${state.urgency} | الفئة: ${state.patient}`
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

// 8. Cases Filter & Before/After Sliders (cases.html)
function initCasesPage() {
  const filterBtns = document.querySelectorAll(".filter-btn");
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

    box.addEventListener("mousedown", (e) => { active = true; move(e.clientX); });
    window.addEventListener("mouseup", () => { active = false; });
    window.addEventListener("mousemove", (e) => { if (active) move(e.clientX); });
    box.addEventListener("touchmove", (e) => move(e.touches[0].clientX), { passive: true });
  });
}

// 9. Services FAQ Accordion (services.html)
function initServicesFaq() {
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.parentElement.classList.toggle("open");
    });
  });
}

// 10. Blog Reader Modal (blog.html)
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

// 11. Fast Session-Once Splash Screen (LCP Friendly)
function initSplashScreen() {
  const splash = document.getElementById("splashScreen");
  if (!splash) return;

  // تخطي السبلاش لو الزائر فتحها بالفعل في نفس الجلسة لتسريع التصفح و LCP
  if (sessionStorage.getItem("32dental_splashed")) {
    splash.remove();
    return;
  }

  sessionStorage.setItem("32dental_splashed", "1");
  document.body.classList.add("has-splash");

  setTimeout(() => {
    splash.classList.add("hidden");
    requestAnimationFrame(() => {
      document.body.classList.add("site-revealed");
    });

    setTimeout(() => {
      splash.remove();
      document.body.classList.remove("has-splash", "site-revealed");
    }, 650);
  }, 950);
}

// 12. Staggered Scroll Reveal Across All Pages
function initScrollReveal() {
  const targets = document.querySelectorAll(
    ".section-header, .card, .service-detail-card, .case-card, .team-member-card, .lead-doctor-card, .blog-card, .cta-banner, .faq-item, .wizard-box"
  );

  if (!targets.length || !("IntersectionObserver" in window)) return;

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
      threshold: 0.1,
      rootMargin: "0px 0px -30px 0px"
    }
  );

  targets.forEach((el) => observer.observe(el));
}

// 13. Animated Stats Counter (0 -> Target Number)
function initStatsCounter() {
  const statElements = document.querySelectorAll(".hero-stats .stat-item h3");
  if (!statElements.length) return;

  const isSplashing = Boolean(document.getElementById("splashScreen")) && !sessionStorage.getItem("32dental_splashed");
  const startDelay = isSplashing ? 1100 : 200;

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
      animateValue(el, target, decimals, prefix, suffix, 1400);
    }, startDelay);
  });
}

// 14. Smooth & Controlled Scroll (Lenis)
function initSmoothScroll() {
  // التاتش في الموبايل أصلاً ناعم طبيعي، فنطبقه على الديسكتوب واللابتوب بس
  if (typeof Lenis === "undefined" || window.matchMedia("(pointer: coarse)").matches) {
    return;
  }

  const lenis = new Lenis({
    lerp: 0.075,          // درجة النعومة والتباطؤ (كل ما الرقم يقل من 0.1 يبقى أنعم وأهدى)
    wheelMultiplier: 0.72, // بيهدّي سرعة عجلة الماوس والتاتش باد بنسبة ~28% عشان الصفحة ما تجريش
    smoothWheel: true
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // إيقاف السكرول الخلفي لو مودال المقالات في المدونة مفتوح
  const modal = document.getElementById("articleModal");
  if (modal) {
    const observer = new MutationObserver(() => {
      if (modal.classList.contains("open")) {
        lenis.stop();
      } else {
        lenis.start();
      }
    });
    observer.observe(modal, { attributes: true, attributeFilter: ["class"] });
  }
}