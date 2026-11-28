(function injectSharedLayout() {
  const headerHTML = `
  <header>
    <div class="container nav-wrapper">
      <div class="nav-right-group">
        <button type="button" class="menu-drawer-btn" id="drawerToggle" aria-label="فتح القائمة الجانبية" aria-controls="sideDrawer" aria-expanded="false">
          <span class="menu-icon" aria-hidden="true">☰</span>
          <span class="menu-label">القائمة</span>
        </button>
        <a href="#index.html" class="logo">
          <div>
            Dental Clinic 32
            <span>د. كريم رضوان لطب وتجميل الأسنان</span>
          </div>
        </a>
      </div>

      <div class="nav-actions">
        <button class="theme-btn" id="themeToggle" aria-label="تغيير المظهر">🌙</button>
        <a href="booking.html" class="btn btn-primary">احجز موعدك</a>
      </div>
    </div>
  </header>

  <div class="drawer-overlay" id="drawerOverlay" aria-hidden="true"></div>
  <aside class="side-drawer" id="sideDrawer" aria-label="قائمة صفحات العيادة" aria-hidden="true">
    <div class="drawer-header">
      <a href="#index.html" class="logo">
        <div>
          Dental Clinic 32
          <span>د. كريم رضوان لطب وتجميل الأسنان</span>
        </div>
      </a>
      <button type="button" class="drawer-close-btn" id="drawerClose" aria-label="إغلاق القائمة">✕</button>
    </div>

 

    <div class="drawer-body">
      <div class="drawer-group-title">الصفحات الرئيسية</div>
      <ul class="drawer-nav">
        <li><a href="index.html"><span class="nav-ico">🏠</span><span>الرئيسية</span></a></li>
        <li><a href="services.html"><span class="nav-ico">🦷</span><span>الخدمات والتخصصات</span></a></li>
        <li><a href="prices.html"><span class="nav-ico">💰</span><span>الأسعار</span></a></li>
        <li><a href="cases.html"><span class="nav-ico">✨</span><span>نتائج قبل وبعد</span></a></li>
        <li><a href="doctors.html"><span class="nav-ico">👨‍⚕️</span><span>الفريق الطبي</span></a></li>
      </ul>

      <div class="drawer-group-title">التخصصات بالتفصيل</div>
      <ul class="drawer-nav">
        <li><a href="service-cosmetic.html"><span class="nav-ico">💎</span><span>تجميل الأسنان والفينيرز</span></a></li>
        <li><a href="service-implants.html"><span class="nav-ico">🔩</span><span>زراعة الأسنان الفورية</span></a></li>
        <li><a href="service-endo.html"><span class="nav-ico">🔬</span><span>علاج الجذور والحشو</span></a></li>
        <li><a href="service-ortho.html"><span class="nav-ico">😁</span><span>تقويم الأسنان والأطفال</span></a></li>
      </ul>

      <div class="drawer-group-title">أدوات ومساعدة المريض</div>
      <ul class="drawer-nav">
        <li><a href="calculator.html"><span class="nav-ico">🩺</span><span>مساعد الأعراض الذكي</span></a></li>
        <li><a href="aftercare.html"><span class="nav-ico">📋</span><span>تعليمات قبل وبعد العلاج</span></a></li>
        <li><a href="blog.html"><span class="nav-ico">📰</span><span>المدونة الطبية</span></a></li>
        <li><a href="contact.html"><span class="nav-ico">📍</span><span>تواصل معنا والخريطة</span></a></li>
      </ul>
    </div>

    <div class="drawer-footer">
      <a href="booking.html" class="btn btn-primary">📅 احجز موعدك الآن</a>
      <a href="#" class="btn btn-emergency" data-emergency-wa>🚨 ألم شديد؟ طوارئ فورية</a>
    </div>
  </aside>`;

  const footerHTML = `
  <footer>
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand">32 Dental Clinic</div>
          <p>المركز المتكامل لطب وتجميل وزراعة الأسنان بقيادة د. كريم رضوان في 6 أكتوبر. نلتزم بأعلى معايير الجودة والتعقيم لابتسامة تدوم.</p>
          <div class="footer-status-wrap">
            <div class="clinic-status-pill" data-open-status>جاري التحقق من حالة العيادة...</div>
          </div>
        </div>
        <div>
          <div class="footer-title">روابط سريعة</div>
          <ul class="footer-links">
            <li><a href="services.html">الخدمات والتخصصات</a></li>
            <li><a href="prices.html">الأسعار التقريبية</a></li>
            <li><a href="aftercare.html">تعليمات قبل وبعد العلاج</a></li>
            <li><a href="cases.html">نتائج قبل وبعد</a></li>
            <li><a href="calculator.html">المساعد الذكي</a></li>
            <li><a href="booking.html">حجز موعد</a></li>
          </ul>
        </div>
        <div>
          <div class="footer-title">تواصل معنا</div>
          <ul class="footer-links">
            <li>📍 6 أكتوبر - الحي الأول، شارع المركزي</li>
            <li>🕒 السبت - الخميس (4 م : 10 م) • الجمعة إجازة</li>
            <li>📞 <a href="tel:+201015248015" data-clinic-phone>01015248015</a></li>
            <li>
              <a href="contact.html" class="footer-directions-btn" data-maps-directions>🗺️ اتجاهات على خرائط جوجل</a>
            </li>
          </ul>
        </div>
      </div>
      <div class="footer-copy">© 2026 جميع الحقوق محفوظة لـ 32 Dental Clinic - د. كريم رضوان</div>
    </div>
  </footer>

  <a href="#" class="emergency-float" data-emergency-wa aria-label="حجز طوارئ لألم شديد">🚨 ألم شديد؟ طوارئ</a>
  <a href="#" class="wa-float" aria-label="تواصل عبر واتساب"><span>واتساب العيادة</span> 💬</a>`;

  const headerMount = document.getElementById("site-header");
  if (headerMount) headerMount.outerHTML = headerHTML;

  const footerMount = document.getElementById("site-footer");
  if (footerMount) footerMount.outerHTML = footerHTML;
})();
