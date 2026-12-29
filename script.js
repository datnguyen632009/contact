// 1. Tạo Favicon bo tròn từ ảnh khuôn mặt trên thanh Tab trình duyệt
(function setRoundedAvatarFavicon() {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.src = "https://github.com/datnguyen632009.png";
  img.onload = () => {
    const size = 64;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(img, 0, 0, size, size);
    const link = document.getElementById("dynamicFavicon");
    if (link) link.href = canvas.toDataURL("image/png");
  };
})();

// 2. Smart Mobile Deep Linking — Tự động mở ứng dụng trên iOS / Android
(function initMobileDeepLinks() {
  const ua = navigator.userAgent || "";
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const isAndroid = /Android/i.test(ua);
  if (!isIOS && !isAndroid) return;

  document.querySelectorAll("a[data-app-ios], a[data-app-android]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const appUrl = isIOS ? link.dataset.appIos : link.dataset.appAndroid;
      const webUrl = link.href;
      if (!appUrl || appUrl === webUrl) return;

      e.preventDefault();
      const start = Date.now();
      window.location.href = appUrl;
      setTimeout(() => {
        if (!document.hidden && Date.now() - start < 2000) {
          window.open(webUrl, "_blank", "noopener");
        }
      }, 1200);
    });
  });
})();

// 3. Scroll Reveal Animation
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);
document.querySelectorAll(".reveal-on-scroll").forEach((el) => revealObserver.observe(el));

// 4. Thanh tiến trình cuộn & Active Dock Item
const dockItems = document.querySelectorAll(".dock-item[data-section]");
const sections = Array.from(dockItems).map((d) => document.getElementById(d.dataset.section)).filter(Boolean);

window.addEventListener("scroll", () => {
  const h = document.documentElement;
  const max = h.scrollHeight - h.clientHeight;
  const scrolled = max > 0 ? (h.scrollTop / max) * 100 : 0;
  document.getElementById("scrollProgress").style.width = `${Math.min(scrolled, 100)}%`;

  let currentId = "profile";
  sections.forEach((sec) => {
    if (window.scrollY >= sec.offsetTop - 220) currentId = sec.id;
  });
  dockItems.forEach((item) => item.classList.toggle("active", item.dataset.section === currentId));
});

// 5. Từ điển song ngữ 100% (VI / EN)
const dict = {
  vi: {
    page_title: "Nguyễn Tiến Đạt — Trang Liên Hệ Cá Nhân",
    search_btn: "Tìm nhanh",
    qr_btn: "Mã QR",
    bio: "Chào mừng bạn đến với trang thông tin liên hệ chính thức của <strong>Nguyễn Tiến Đạt</strong>. Toàn bộ mạng xã hội, số điện thoại, hộp thư Gmail và thông tin chuyển khoản MB Bank đều được tổng hợp đầy đủ tại đây để bạn kết nối nhanh chóng và chính xác nhất.",
    cta_msg: "Gửi Gmail trực tiếp",
    cta_bank: "VietQR MB Bank",
    cta_vcf: "Lưu danh bạ",
    cta_share: "Chia sẻ",
    direct_label: "Thông tin liên hệ",
    phone_label: "Di động / Zalo",
    email_personal: "Email chính",
    email_work: "Email phụ",
    btn_copy: "Copy",
    btn_copied: "✓ Đã copy",
    stat_channels: "Kênh chính chủ",
    stat_app: "Mở thẳng ứng dụng",
    stat_qr: "VietQR MB Bank",
    stat_vcf: "Lưu danh bạ vCard",
    social_label: "Mạng xã hội & Kênh kết nối",
    social_hint: "Trên điện thoại tự động mở ứng dụng",
    call_now: "Gọi trực tiếp",
    sms_now: "Nhắn tin SMS",
    bank_label: "Thông tin ngân hàng",
    bank_holder: "CHỦ TÀI KHOẢN",
    copy_acc: "Copy STK",
    open_qr_card: "Tạo mã QR chuyển khoản",
    form_label: "Gửi tin nhắn trực tiếp tới Gmail",
    lbl_name: "Họ và tên",
    lbl_email: "Email của bạn",
    lbl_target: "Hộp thư nhận",
    lbl_msg: "Nội dung tin nhắn",
    ph_name: "Nhập tên của bạn",
    ph_email: "email@example.com",
    ph_msg: "Chào Đạt, mình muốn nhắn...",
    opt_primary: "datnguyen632009@gmail.com (Email chính)",
    opt_secondary: "datnttd01666@gmail.com (Email phụ)",
    btn_send: "Gửi thẳng về Gmail",
    btn_sending: "Đang gửi về Gmail...",
    footer_tip: "Nhấn",
    footer_tip2: "để mở tìm kiếm nhanh",
    dock_profile: "Hồ sơ",
    dock_socials: "MXH",
    qr_tab_bank: "VietQR MB Bank",
    qr_tab_page: "QR Trang Web",
    qr_bank_title: "Chuyển khoản MB Bank",
    qr_lbl_amount: "Số tiền (VNĐ)",
    qr_ph_amount: "VD: 100.000 (tùy chọn)",
    qr_lbl_note: "Nội dung chuyển khoản",
    qr_ph_note: "VD: Chuyen khoan cho Dat...",
    qr_btn_update: "Cập nhật QR",
    qr_btn_download: "Tải QR",
    btn_close_win: "Đóng cửa sổ",
    qr_page_title: "Quét mở trang liên hệ",
    qr_page_sub: "Chia sẻ nhanh trang cá nhân qua điện thoại",
    btn_close: "Đóng lại",
    cmd_ph: "Tìm mạng xã hội, mở QR MB Bank, sao chép SĐT...",
    cmd_empty: "Không tìm thấy lệnh phù hợp",
    toast_copied: "Đã sao chép:",
    toast_accent: "Đã đổi màu chủ đạo!",
    toast_dark: "Đã chuyển Giao diện Tối",
    toast_light: "Đã chuyển Giao diện Sáng",
    toast_qr_updated: "Đã cập nhật mã VietQR MB Bank!",
    toast_qr_saved: "Đã tải ảnh VietQR về máy!",
    toast_vcf: "Đã tải danh bạ NguyenTienDat.vcf",
    toast_share: "Đã sao chép đường dẫn trang liên hệ!",
    form_missing: "Vui lòng điền đầy đủ Họ tên, Email và Nội dung tin nhắn.",
    form_file_err: "Đang mở ở chế độ tệp cục bộ (file://). Hãy đẩy lên GitHub Pages để gửi tự động, hoặc",
    form_file_link: "bấm vào đây để gửi qua ứng dụng Mail ngay",
    form_success: "✓ Đã gửi thành công tới",
    form_success_sub: "Mình sẽ phản hồi sớm nhất.",
    form_fail: "Chưa thể gửi tự động lúc này.",
    form_fail_link: "Bấm vào đây để gửi ngay qua ứng dụng Gmail/Mail"
  },
  en: {
    page_title: "Nguyễn Tiến Đạt — Personal Contact Hub",
    search_btn: "Quick find",
    qr_btn: "QR Code",
    bio: "Welcome to the official personal contact hub of <strong>Nguyễn Tiến Đạt</strong>. All my social channels, phone number, Gmail inboxes, and MB Bank transfer details are gathered here for fast and accurate connection.",
    cta_msg: "Send Gmail",
    cta_bank: "MB Bank VietQR",
    cta_vcf: "Save Contact",
    cta_share: "Share",
    direct_label: "Direct Contact",
    phone_label: "Mobile / Zalo",
    email_personal: "Primary Email",
    email_work: "Secondary Email",
    btn_copy: "Copy",
    btn_copied: "✓ Copied",
    stat_channels: "Verified Channels",
    stat_app: "Auto-Open Mobile App",
    stat_qr: "MB Bank VietQR",
    stat_vcf: "vCard Export",
    social_label: "Social Media & Channels",
    social_hint: "Auto-opens native app on mobile",
    call_now: "Direct Call",
    sms_now: "Send SMS",
    bank_label: "Bank Information",
    bank_holder: "ACCOUNT HOLDER",
    copy_acc: "Copy No.",
    open_qr_card: "Generate VietQR Code",
    form_label: "Send Directly to Gmail",
    lbl_name: "Your Name",
    lbl_email: "Your Email",
    lbl_target: "Recipient Inbox",
    lbl_msg: "Message",
    ph_name: "Enter your name",
    ph_email: "email@example.com",
    ph_msg: "Hi Dat, I'd like to reach out about...",
    opt_primary: "datnguyen632009@gmail.com (Primary)",
    opt_secondary: "datnttd01666@gmail.com (Secondary)",
    btn_send: "Send to Gmail",
    btn_sending: "Sending to Gmail...",
    footer_tip: "Press",
    footer_tip2: "for quick search",
    dock_profile: "Profile",
    dock_socials: "Socials",
    qr_tab_bank: "MB Bank VietQR",
    qr_tab_page: "Website QR",
    qr_bank_title: "MB Bank Transfer",
    qr_lbl_amount: "Amount (VND)",
    qr_ph_amount: "e.g. 100,000 (optional)",
    qr_lbl_note: "Transfer Note",
    qr_ph_note: "e.g. Transfer to Dat...",
    qr_btn_update: "Update QR",
    qr_btn_download: "Save QR",
    btn_close_win: "Close window",
    qr_page_title: "Scan to open Contact Hub",
    qr_page_sub: "Quick mobile sharing",
    btn_close: "Close",
    cmd_ph: "Search socials, open MB Bank QR, copy phone...",
    cmd_empty: "No matching command found",
    toast_copied: "Copied:",
    toast_accent: "Accent color updated!",
    toast_dark: "Switched to Dark Mode",
    toast_light: "Switched to Light Mode",
    toast_qr_updated: "MB Bank VietQR updated!",
    toast_qr_saved: "VietQR image downloaded!",
    toast_vcf: "Downloaded NguyenTienDat.vcf",
    toast_share: "Contact page link copied!",
    form_missing: "Please fill in your Name, Email, and Message.",
    form_file_err: "Opened via local file (file://). Deploy to GitHub Pages for auto-send, or",
    form_file_link: "click here to send via your Mail app",
    form_success: "✓ Sent successfully to",
    form_success_sub: "I will get back to you soon.",
    form_fail: "Unable to send automatically right now.",
    form_fail_link: "Click here to send via Gmail/Mail app"
  }
};

const rolesByLang = {
  vi: ["Trang Liên Hệ Cá Nhân", "Kết Nối Mạng Xã Hội", "Hỗ Trợ Nhanh Qua Zalo & Gmail"],
  en: ["Personal Contact Hub", "Social Media & Channels", "Quick Connect via Zalo & Gmail"]
};

let currentLang = localStorage.getItem("lang") || "vi";
const langBtn = document.getElementById("langToggle");

// 6. Đồng hồ GMT+7 & Lời chào theo khung giờ
document.getElementById("year").textContent = new Date().getFullYear();

function updateClockAndGreeting() {
  const now = new Date();
  const timeStr = new Intl.DateTimeFormat("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  }).format(now);
  document.getElementById("localClock").textContent = `${timeStr} GMT+7`;

  const hour = Number(
    new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Ho_Chi_Minh", hour: "2-digit", hour12: false }).format(now)
  );
  const greetingEl = document.getElementById("timeGreeting");
  if (currentLang === "vi") {
    greetingEl.textContent =
      hour < 12 ? "Chào buổi sáng • Liên Hệ" : hour < 18 ? "Chào buổi chiều • Liên Hệ" : "Chào buổi tối • Liên Hệ";
  } else {
    greetingEl.textContent =
      hour < 12 ? "Good Morning • Contact" : hour < 18 ? "Good Afternoon • Contact" : "Good Evening • Contact";
  }
}

// 7. Hiệu ứng gõ chữ tự động theo ngôn ngữ
const typingEl = document.getElementById("typingText");
let roleIdx = 0, charIdx = 0, deleting = false, typingTimer = null;

function typeLoop() {
  const list = rolesByLang[currentLang];
  const current = list[roleIdx % list.length];
  typingEl.textContent = current.slice(0, charIdx);
  if (!deleting && charIdx < current.length) {
    charIdx++;
    typingTimer = setTimeout(typeLoop, 60);
  } else if (deleting && charIdx > 0) {
    charIdx--;
    typingTimer = setTimeout(typeLoop, 32);
  } else {
    deleting = !deleting;
    if (!deleting) roleIdx = (roleIdx + 1) % list.length;
    typingTimer = setTimeout(typeLoop, deleting ? 1800 : 350);
  }
}

function resetTyping() {
  clearTimeout(typingTimer);
  roleIdx = 0;
  charIdx = 0;
  deleting = false;
  typeLoop();
}

// 8. Áp dụng ngôn ngữ toàn trang
function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem("lang", lang);
  document.documentElement.lang = lang;
  document.title = dict[lang].page_title;
  langBtn.textContent = lang === "vi" ? "VI" : "EN";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[lang][key]) el.innerHTML = dict[lang][key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[lang][key]) el.placeholder = dict[lang][key];
  });

  updateClockAndGreeting();
  resetTyping();
}

applyLang(currentLang);
setInterval(updateClockAndGreeting, 1000);

langBtn.addEventListener("click", () => {
  applyLang(currentLang === "vi" ? "en" : "vi");
  showToast(currentLang === "vi" ? "Đã chuyển sang Tiếng Việt (VI)" : "Switched to English (EN)");
});

// 9. Spotlight & 3D Tilt (chỉ bật trên thiết bị có chuột)
if (window.matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".spotlight").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  const tiltCard = document.getElementById("tiltBankCard");
  const bankShine = document.getElementById("bankShine");
  if (tiltCard) {
    tiltCard.addEventListener("mousemove", (e) => {
      const rect = tiltCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 14;
      const rotateX = ((y / rect.height) - 0.5) * -14;
      tiltCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.015)`;
      bankShine.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.28), transparent 55%)`;
    });
    tiltCard.addEventListener("mouseleave", () => {
      tiltCard.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
    });
  }
}

// 10. Toast & Copy
const toastEl = document.getElementById("toast");
let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2800);
}

async function copyText(text, label, btnEl = null) {
  let ok = false;
  try {
    await navigator.clipboard.writeText(text);
    ok = true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    ok = document.execCommand("copy");
    document.body.removeChild(ta);
  }
  if (ok) {
    showToast(label || `${dict[currentLang].toast_copied} ${text}`);
    if (btnEl) {
      const oldText = btnEl.textContent;
      btnEl.textContent = dict[currentLang].btn_copied;
      btnEl.classList.add("copied");
      setTimeout(() => {
        btnEl.textContent = oldText;
        btnEl.classList.remove("copied");
      }, 1500);
    }
  }
}

document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", () => copyText(btn.dataset.copy, null, btn));
});

// 11. Theme & Accent Color Switcher
const htmlEl = document.documentElement;
const savedTheme = localStorage.getItem("theme");
if (savedTheme) htmlEl.setAttribute("data-theme", savedTheme);

const savedAccent = localStorage.getItem("accent") || "emerald";
function setAccent(accent) {
  htmlEl.setAttribute("data-accent", accent);
  localStorage.setItem("accent", accent);
  document.querySelectorAll("[data-set-accent]").forEach((dot) => {
    dot.classList.toggle("active", dot.dataset.setAccent === accent);
  });
}
setAccent(savedAccent);

document.querySelectorAll("[data-set-accent]").forEach((dot) => {
  dot.addEventListener("click", () => {
    setAccent(dot.dataset.setAccent);
    showToast(dict[currentLang].toast_accent);
  });
});

function toggleTheme() {
  const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
  htmlEl.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  showToast(next === "dark" ? dict[currentLang].toast_dark : dict[currentLang].toast_light);
}
document.getElementById("themeToggle").addEventListener("click", toggleTheme);

// 12. VietQR MB Bank (0914340309)
const qrModal = document.getElementById("qrModal");
const qrFrame = document.getElementById("qrFrame");
const bankQrImg = document.getElementById("bankQrImg");
const pageQrImg = document.getElementById("pageQrImg");
const qrAmountInput = document.getElementById("qrAmount");
const qrNoteInput = document.getElementById("qrNote");

function getCleanAmount() {
  return qrAmountInput.value.replace(/\D/g, "");
}

qrAmountInput.addEventListener("input", () => {
  const digits = getCleanAmount();
  qrAmountInput.value = digits ? Number(digits).toLocaleString("vi-VN") : "";
  document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
});

function buildBankQr() {
  const amount = getCleanAmount();
  const note = qrNoteInput.value.trim();
  const params = new URLSearchParams({ accountName: "NGUYEN TIEN DAT" });
  if (amount && Number(amount) > 0) params.set("amount", amount);
  if (note) params.set("addInfo", note);
  return `https://img.vietqr.io/image/MB-0914340309-compact2.png?${params.toString()}`;
}

function refreshBankQr(notify = false) {
  qrFrame.classList.add("loading");
  bankQrImg.onload = () => qrFrame.classList.remove("loading");
  bankQrImg.onerror = () => qrFrame.classList.remove("loading");
  bankQrImg.src = buildBankQr();
  if (notify) showToast(dict[currentLang].toast_qr_updated);
}

function openQrModal(defaultTab = "bank") {
  refreshBankQr(false);
  pageQrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(window.location.href)}`;
  switchQrTab(defaultTab);
  qrModal.classList.add("open");
}

function switchQrTab(tabName) {
  document.querySelectorAll(".qr-tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === tabName));
  document.getElementById("tabBank").classList.toggle("active", tabName === "bank");
  document.getElementById("tabPage").classList.toggle("active", tabName === "page");
}

document.querySelectorAll(".qr-tab").forEach((tab) => {
  tab.addEventListener("click", () => switchQrTab(tab.dataset.tab));
});

document.querySelectorAll(".preset-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    qrAmountInput.value = Number(btn.dataset.amount).toLocaleString("vi-VN");
    refreshBankQr(true);
  });
});

document.getElementById("qrBtn").addEventListener("click", () => openQrModal("bank"));
document.getElementById("dockQrBtn").addEventListener("click", () => openQrModal("bank"));
document.getElementById("openBankQrBtn").addEventListener("click", () => openQrModal("bank"));
document.getElementById("openQrFromCard").addEventListener("click", () => openQrModal("bank"));
document.getElementById("updateQrBtn").addEventListener("click", () => refreshBankQr(true));

document.getElementById("downloadQrBtn").addEventListener("click", async () => {
  try {
    const res = await fetch(buildBankQr());
    const blob = await res.blob();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "VietQR-MBBank-NguyenTienDat.png";
    a.click();
    URL.revokeObjectURL(a.href);
    showToast(dict[currentLang].toast_qr_saved);
  } catch {
    window.open(buildBankQr(), "_blank");
  }
});

document.getElementById("closeQr").addEventListener("click", () => qrModal.classList.remove("open"));
document.getElementById("closeQr2").addEventListener("click", () => qrModal.classList.remove("open"));
qrModal.addEventListener("click", (e) => { if (e.target === qrModal) qrModal.classList.remove("open"); });

// 13. Gửi Gmail thật qua Web3Forms (FormData) + Dự phòng Mailto
const WEB3FORMS_ACCESS_KEY = "a8abc3a9-1e98-4bce-af97-2ecfcb311e31";
const form = document.getElementById("form");
const submitBtn = form.querySelector('button[type="submit"]');
const submitText = document.getElementById("submitText");
const submitSpinner = document.getElementById("submitSpinner");
const formStatus = document.getElementById("formStatus");

function showFormStatus(type, html) {
  formStatus.className = `form-status field full ${type}`;
  formStatus.innerHTML = html;
  formStatus.style.display = "block";
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const d = dict[currentLang];

  const name = document.getElementById("senderName").value.trim();
  const email = document.getElementById("senderEmail").value.trim();
  const target = document.getElementById("targetEmail").value;
  const message = document.getElementById("senderMsg").value.trim();

  if (!name || !email || !message) {
    showFormStatus("error", d.form_missing);
    return;
  }

  const mailtoUrl = `mailto:${target}?subject=${encodeURIComponent(`[Contact Hub] Message from ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;

  if (window.location.protocol === "file:") {
    showFormStatus("error", `${d.form_file_err} <a href="${mailtoUrl}">${d.form_file_link}</a>.`);
    return;
  }

  document.getElementById("formSubject").value = `[Contact Hub] New message from ${name} -> ${target}`;

  const formData = new FormData(form);
  formData.set("access_key", WEB3FORMS_ACCESS_KEY);
  formData.set("from_name", name);
  formData.set("replyto", email);

  const originalText = submitText ? submitText.textContent : submitBtn.textContent;
  submitBtn.disabled = true;
  if (submitSpinner) submitSpinner.style.display = "inline-block";
  if (submitText) submitText.textContent = d.btn_sending;
  formStatus.style.display = "none";

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
      signal: controller.signal
    });
    clearTimeout(timer);

    const data = await response.json().catch(() => ({}));

    if (response.ok && data.success) {
      form.reset();
      showFormStatus("success", `${d.form_success} <strong>${target}</strong>! ${d.form_success_sub}`);
      showToast(`${d.form_success} ${target}!`);
    } else {
      const errMsg = data.message || d.form_fail;
      showFormStatus("error", `${errMsg} <a href="${mailtoUrl}">${d.form_fail_link}</a>.`);
    }
  } catch {
    showFormStatus("error", `${d.form_fail} <a href="${mailtoUrl}">${d.form_fail_link}</a>.`);
  } finally {
    submitBtn.disabled = false;
    if (submitSpinner) submitSpinner.style.display = "none";
    if (submitText) submitText.textContent = originalText;
  }
});

// 14. Lưu danh bạ (.vcf) & Chia sẻ
function downloadVCard() {
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "FN:Nguyen Tien Dat",
    "TEL;TYPE=CELL:0914340309",
    "EMAIL;TYPE=HOME:datnguyen632009@gmail.com",
    "EMAIL;TYPE=WORK:datnttd01666@gmail.com",
    "NOTE:MB Bank 0914340309 - NGUYEN TIEN DAT",
    "URL:https://www.facebook.com/datnttd01666",
    "END:VCARD"
  ].join("\n");
  const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "NguyenTienDat.vcf";
  a.click();
  URL.revokeObjectURL(a.href);
  showToast(dict[currentLang].toast_vcf);
}
document.getElementById("downloadVcf").addEventListener("click", downloadVCard);

document.getElementById("shareBtn").addEventListener("click", async () => {
  if (navigator.share) {
    try { await navigator.share({ title: document.title, url: window.location.href }); return; } catch {}
  }
  copyText(window.location.href, dict[currentLang].toast_share);
});

// 15. Command Palette (Ctrl + K) song ngữ
function getCommands() {
  const isVi = currentLang === "vi";
  return [
    { name: isVi ? "Mở VietQR MB Bank" : "Open MB Bank VietQR", hint: "0914340309", action: () => openQrModal("bank") },
    { name: "Facebook", hint: "@datnttd01666", action: () => window.open("https://www.facebook.com/datnttd01666", "_blank") },
    { name: "Zalo", hint: "0914 340 309", action: () => window.open("https://zalo.me/0914340309", "_blank") },
    { name: "TikTok", hint: "@tdat632009", action: () => window.open("https://www.tiktok.com/@tdat632009", "_blank") },
    { name: "Instagram", hint: "@datnttd01666", action: () => window.open("https://www.instagram.com/datnttd01666/", "_blank") },
    { name: "Threads", hint: "@datnttd01666", action: () => window.open("https://www.threads.net/@datnttd01666", "_blank") },
    { name: "GitHub", hint: "@datnguyen632009", action: () => window.open("https://github.com/datnguyen632009", "_blank") },
    { name: "LinkedIn", hint: "Tiến Đạt Nguyễn", action: () => window.open("https://www.linkedin.com/in/ti%E1%BA%BFn-%C4%91%E1%BA%A1t-nguy%E1%BB%85n-1441423a7", "_blank") },
    { name: isVi ? "Gọi điện thoại" : "Direct Call", hint: "0914 340 309", action: () => (window.location.href = "tel:0914340309") },
    { name: isVi ? "Nhắn tin SMS" : "Send SMS", hint: "0914 340 309", action: () => (window.location.href = "sms:0914340309") },
    { name: isVi ? "Mở Google Maps" : "Open Google Maps", hint: "Địa chỉ", action: () => window.open("https://www.google.com/maps", "_blank") },
    { name: isVi ? "Copy STK MB Bank" : "Copy MB Bank No.", hint: "0914340309", action: () => copyText("0914340309") },
    { name: isVi ? "Copy Email chính" : "Copy Primary Email", hint: "datnguyen632009@gmail.com", action: () => copyText("datnguyen632009@gmail.com") },
    { name: isVi ? "Copy Email phụ" : "Copy Secondary Email", hint: "datnttd01666@gmail.com", action: () => copyText("datnttd01666@gmail.com") },
    { name: isVi ? "Lưu danh bạ (.vcf)" : "Save Contact (.vcf)", hint: "vCard", action: downloadVCard },
    { name: isVi ? "Đổi giao diện Sáng / Tối" : "Toggle Light / Dark Mode", hint: "Theme", action: toggleTheme }
  ];
}

const cmdModal = document.getElementById("cmdModal");
const cmdInput = document.getElementById("cmdInput");
const cmdList = document.getElementById("cmdList");

function renderCommands(filter = "") {
  const q = filter.trim().toLowerCase();
  const matched = getCommands().filter((c) => c.name.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
  cmdList.innerHTML = matched.length
    ? matched.map((c, i) => `<button class="cmd-item" data-idx="${i}"><strong>${c.name}</strong><span>${c.hint}</span></button>`).join("")
    : `<div style="padding:14px; text-align:center; color:var(--muted); font-size:0.86rem;">${dict[currentLang].cmd_empty}</div>`;

  cmdList.querySelectorAll(".cmd-item").forEach((el, idx) => {
    el.addEventListener("click", () => {
      matched[idx].action();
      cmdModal.classList.remove("open");
    });
  });
}

function openCmd() {
  cmdModal.classList.add("open");
  cmdInput.value = "";
  renderCommands();
  setTimeout(() => cmdInput.focus(), 50);
}

document.getElementById("cmdTrigger").addEventListener("click", openCmd);
cmdInput.addEventListener("input", (e) => renderCommands(e.target.value));
cmdModal.addEventListener("click", (e) => { if (e.target === cmdModal) cmdModal.classList.remove("open"); });

window.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    cmdModal.classList.contains("open") ? cmdModal.classList.remove("open") : openCmd();
  } else if (e.key === "Escape") {
    cmdModal.classList.remove("open");
    qrModal.classList.remove("open");
  }
});
