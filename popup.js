const SECOND_LEVEL_ZONES = new Set([
  "com", "co", "org", "net", "gov", "edu", "ac", "mil", "int", "nom", "biz", "info"
]);

function extractRootDomain(hostname) {
  const clean = hostname.replace(/^www\./i, "").toLowerCase();
  const parts = clean.split(".");
  if (parts.length <= 2) return clean;
  const sld = parts[parts.length - 2];
  if (SECOND_LEVEL_ZONES.has(sld) && parts[parts.length - 1].length === 2) {
    return parts.slice(-3).join(".");
  }
  return parts.slice(-2).join(".");
}

const UI_LANG = {
  ru: {
    langLabel: "Язык интерфейса и предупреждений:",
    autoOpt: "Авто (язык браузера)",
    daysLabel: "Порог «молодого» сайта (дней):",
    lowDaysHint: "⚠️ Не рекомендуется ставить меньше 14 дней: базы WHOIS/RDAP могут обновляться с задержкой, а мошенники часто регистрируют домены за 1–2 недели до атаки.",
    saveBtn: "Сохранить и применить",
    savedMsg: "Сохранено! Обновляем вкладку...",
    sysPage: "Системная страница",
    sysDesc: "Проверка доменов работает только на сайтах.",
    errAddr: "Ошибка чтения адреса",
    hiddenDate: "Дата регистрации скрыта или недоступна.",
    badgeHidden: "Осторожно: дата скрыта",
    createdFmt: (date, days) => `Создан: ${date} (${days} дн. назад)`,
    badgeYoung: (t) => `Молодой сайт (≤ ${t} дн.)`,
    badgeSafe: (t) => `Проверенный возраст (> ${t} дн.)`
  },
  en: {
    langLabel: "Interface & Alert Language:",
    autoOpt: "Auto (Browser language)",
    daysLabel: "New website threshold (days):",
    lowDaysHint: "⚠️ Setting fewer than 14 days is not recommended: WHOIS/RDAP databases may update with a delay, and scammers often register domains 1–2 weeks before launching attacks.",
    saveBtn: "Save & Apply",
    savedMsg: "Saved! Reloading tab...",
    sysPage: "System Page",
    sysDesc: "Domain checks only run on active websites.",
    errAddr: "Failed to parse URL",
    hiddenDate: "Registration date hidden or unavailable.",
    badgeHidden: "Caution: date hidden",
    createdFmt: (date, days) => `Created: ${date} (${days} days ago)`,
    badgeYoung: (t) => `New website (≤ ${t} days)`,
    badgeSafe: (t) => `Verified age (> ${t} days)`
  },
  es: {
    langLabel: "Idioma de interfaz y alertas:",
    autoOpt: "Automático (idioma del navegador)",
    daysLabel: "Umbral de sitio reciente (días):",
    lowDaysHint: "⚠️ No se recomienda menos de 14 días: las bases WHOIS/RDAP pueden actualizarse con retraso y los estafadores suelen registrar dominios 1–2 semanas antes del ataque.",
    saveBtn: "Guardar y aplicar",
    savedMsg: "¡Guardado! Recargando pestaña...",
    sysPage: "Página del sistema",
    sysDesc: "La verificación solo funciona en sitios web.",
    errAddr: "Error al leer la dirección",
    hiddenDate: "Fecha de registro oculta o no disponible.",
    badgeHidden: "Precaución: fecha oculta",
    createdFmt: (date, days) => `Creado: ${date} (hace ${days} días)`,
    badgeYoung: (t) => `Sitio reciente (≤ ${t} días)`,
    badgeSafe: (t) => `Antigüedad verificada (> ${t} días)`
  },
  zh_hans: {
    langLabel: "界面与警告语言：",
    autoOpt: "自动（跟随浏览器语言）",
    daysLabel: "新注册网站判断阈值（天）：",
    lowDaysHint: "⚠️ 不建议设置少于 14 天：WHOIS/RDAP 数据库更新可能存在延迟，且诈骗分子通常会在发动攻击前 1–2 周提前注册域名。",
    saveBtn: "保存并应用",
    savedMsg: "已保存！正在刷新标签页...",
    sysPage: "系统页面",
    sysDesc: "域名检测仅在普通网页上运行。",
    errAddr: "无法解析网址",
    hiddenDate: "注册日期已隐藏或无法获取。",
    badgeHidden: "注意：注册日期隐藏",
    createdFmt: (date, days) => `注册时间：${date}（${days} 天前）`,
    badgeYoung: (t) => `新注册网站 (≤ ${t} 天)`,
    badgeSafe: (t) => `已验证老牌网站 (> ${t} 天)`
  },
  zh_hant: {
    langLabel: "介面與警告語言：",
    autoOpt: "自動（跟隨瀏覽器語言）",
    daysLabel: "新註冊網站判斷閾值（天）：",
    lowDaysHint: "⚠️ 不建議設定少於 14 天：WHOIS/RDAP 資料庫更新可能存在延遲，且詐騙集團通常會在發動攻擊前 1–2 週提前註冊網域。",
    saveBtn: "儲存並套用",
    savedMsg: "已儲存！正在重新整理分頁...",
    sysPage: "系統頁面",
    sysDesc: "網域檢測僅在一般網頁上運行。",
    errAddr: "無法解析網址",
    hiddenDate: "註冊日期已隱藏或無法取得。",
    badgeHidden: "注意：註冊日期隱藏",
    createdFmt: (date, days) => `註冊時間：${date}（${days} 天前）`,
    badgeYoung: (t) => `新註冊網站 (≤ ${t} 天)`,
    badgeSafe: (t) => `已驗證老牌網站 (> ${t} 天)`
  },
  ja: {
    langLabel: "表示および警告の言語：",
    autoOpt: "自動（ブラウザの言語）",
    daysLabel: "新規サイトの判定基準（日数）：",
    lowDaysHint: "⚠️ 14日未満の設定は推奨されません：WHOIS/RDAPデータベースの更新には遅延が生じることがあり、詐欺師は攻撃の1〜2週間前にドメインを事前登録することがよくあります。",
    saveBtn: "保存して適用",
    savedMsg: "保存しました！タブを再読み込み中...",
    sysPage: "システムページ",
    sysDesc: "ドメイン確認は通常のWebサイトでのみ動作します。",
    errAddr: "URLの読み取りエラー",
    hiddenDate: "登録日が非公開または取得できません。",
    badgeHidden: "注意：登録日非公開",
    createdFmt: (date, days) => `登録日: ${date}（${days}日前）`,
    badgeYoung: (t) => `新しいサイト (≤ ${t}日)`,
    badgeSafe: (t) => `確認済みの運営歴 (> ${t}日)`
  },
  ko: {
    langLabel: "\uc778\ud130\ud398\uc774\uc2a4 \ubc0f \uacbd\uace0 \uc5b8\uc5b4:",
    autoOpt: "\uc790\ub3d9 (\ube0c\ub77c\uc6b0\uc800 \uc5b8\uc5b4)",
    daysLabel: "\uc2e0\uaddc \uc0ac\uc774\ud2b8 \uae30\uc900 (\uc77c):",
    lowDaysHint: "\u26a0\ufe0f 14\uc77c \ubbf8\ub9cc\uc740 \uad8c\uc7a5\ud558\uc9c0 \uc54a\uc2b5\ub2c8\ub2e4: WHOIS/RDAP \ub370\uc774\ud130\ubca0\uc774\uc2a4 \uac31\uc2e0\uc774 \uc9c0\uc5f0\ub420 \uc218 \uc788\uc73c\uba70, \uc0ac\uae30\uafbc\ub4e4\uc740 \uc885\uc885 \uacf5\uaca9 1~2\uc8fc \uc804\uc5d0 \ub3c4\uba54\uc778\uc744 \ubbf8\ub9ac \ub4f1\ub85d\ud569\ub2c8\ub2e4.",
    saveBtn: "\uc800\uc7a5 \ubc0f \uc801\uc6a9",
    savedMsg: "\uc800\uc7a5\ub428! \ud0ed \uc0c8\ub85c\uace0\uce68 \uc911...",
    sysPage: "\uc2dc\uc2a4\ud15c \ud398\uc774\uc9c0",
    sysDesc: "\ub3c4\uba54\uc778 \uac80\uc0ac\ub294 \uc77c\ubc18 \uc6f9\uc0ac\uc774\ud2b8\uc5d0\uc11c\ub9cc \uc791\ub3d9\ud569\ub2c8\ub2e4.",
    errAddr: "\uc8fc\uc18c \uc77d\uae30 \uc624\ub958",
    hiddenDate: "\ub4f1\ub85d\uc77c\uc774 \uc228\uaca8\uc838 \uc788\uac70\ub098 \ud655\uc778\ud560 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.",
    badgeHidden: "\uc8fc\uc758: \ub4f1\ub85d\uc77c \uc228\uae40",
    createdFmt: (date, days) => `\ub4f1\ub85d\uc77c: ${date} (${days}\uc77c \uc804)`,
    badgeYoung: (t) => `\uc2e0\uaddc \uc0ac\uc774\ud2b8 (\u2264 ${t}\uc77c)`,
    badgeSafe: (t) => `\uac80\uc99d\ub41c \uc0ac\uc774\ud2b8 (> ${t}\uc77c)`
  },
  hi: {
    langLabel: "इंटरफ़ेस और चेतावनी भाषा:",
    autoOpt: "ऑटो (ब्राउज़र भाषा)",
    daysLabel: "नई वेबसाइट की सीमा (दिन):",
    lowDaysHint: "⚠️ 14 दिनों से कम सेट करने की अनुशंसा नहीं की जाती है: WHOIS/RDAP डेटाबेस देरी से अपडेट हो सकते हैं, और घोटालेबाज अक्सर हमले से 1–2 सप्ताह पहले डोमेन पंजीकृत करते हैं।",
    saveBtn: "सहेजें और लागू करें",
    savedMsg: "सहेजा गया! टैब रीलोड हो रहा है...",
    sysPage: "सिस्टम पेज",
    sysDesc: "डोमेन जांच केवल वेबसाइटों पर काम करती है।",
    errAddr: "पता पढ़ने में त्रुटि",
    hiddenDate: "पंजीकरण तिथि छिपी हुई या अनुपलब्ध है।",
    badgeHidden: "सावधान: तिथि छिपी है",
    createdFmt: (date, days) => `पंजीकृत: ${date} (${days} दिन पहले)`,
    badgeYoung: (t) => `नई वेबसाइट (≤ ${t} दिन)`,
    badgeSafe: (t) => `सत्यापित आयु (> ${t} दिन)`
  },
  ar: {
    langLabel: "لغة الواجهة والتنبيهات:",
    autoOpt: "تلقائي (لغة المتصفح)",
    daysLabel: "حد الموقع الجديد (بالأيام):",
    lowDaysHint: "⚠️ لا يُنصح بضبط أقل من 14 يوماً: قد تتأخر قواعد بيانات WHOIS/RDAP في التحديث، وغالباً ما يسجل المحتالون النطاقات قبل أسبوع إلى أسبوعين من الهجوم.",
    saveBtn: "حفظ وتطبيق",
    savedMsg: "تم الحفظ! جارٍ تحديث الصفحة...",
    sysPage: "صفحة النظام",
    sysDesc: "يعمل فحص النطاقات على مواقع الويب فقط.",
    errAddr: "خطأ في قراءة الرابط",
    hiddenDate: "تاريخ التسجيل مخفي أو غير متاح.",
    badgeHidden: "تنبيه: التاريخ مخفي",
    createdFmt: (date, days) => `تاريخ التسجيل: ${date} (منذ ${days} يوم)`,
    badgeYoung: (t) => `موقع جديد (≤ ${t} يوم)`,
    badgeSafe: (t) => `عمر موثق (> ${t} يوم)`
  },
  pt: {
    langLabel: "Idioma da interface e alertas:",
    autoOpt: "Automático (idioma do navegador)",
    daysLabel: "Limite de site recente (dias):",
    lowDaysHint: "⚠️ Não é recomendado definir menos de 14 dias: as bases WHOIS/RDAP podem atualizar com atraso e golpistas costumam registrar domínios 1–2 semanas antes do ataque.",
    saveBtn: "Salvar e aplicar",
    savedMsg: "Salvo! Recarregando aba...",
    sysPage: "Página do sistema",
    sysDesc: "A verificação funciona apenas em sites.",
    errAddr: "Erro ao ler endereço",
    hiddenDate: "Data de registro oculta ou indisponível.",
    badgeHidden: "Cuidado: data oculta",
    createdFmt: (date, days) => `Criado: ${date} (há ${days} dias)`,
    badgeYoung: (t) => `Site recente (≤ ${t} dias)`,
    badgeSafe: (t) => `Idade verificada (> ${t} dias)`
  },
  fr: {
    langLabel: "Langue de l'interface et des alertes :",
    autoOpt: "Auto (langue du navigateur)",
    daysLabel: "Seuil de site récent (jours) :",
    lowDaysHint: "⚠️ Moins de 14 jours est déconseillé : les bases WHOIS/RDAP peuvent se mettre à jour avec un délai et les fraudeurs enregistrent souvent les domaines 1 à 2 semaines avant l'attaque.",
    saveBtn: "Enregistrer et appliquer",
    savedMsg: "Enregistré ! Rechargement...",
    sysPage: "Page système",
    sysDesc: "La vérification fonctionne uniquement sur les sites web.",
    errAddr: "Erreur de lecture d'adresse",
    hiddenDate: "Date d'enregistrement masquée ou indisponible.",
    badgeHidden: "Attention : date masquée",
    createdFmt: (date, days) => `Créé le : ${date} (il y a ${days} j)`,
    badgeYoung: (t) => `Site récent (≤ ${t} j)`,
    badgeSafe: (t) => `Ancienneté vérifiée (> ${t} j)`
  },
  de: {
    langLabel: "Sprache für Oberfläche & Warnungen:",
    autoOpt: "Automatisch (Browsersprache)",
    daysLabel: "Schwellenwert für neue Websites (Tage):",
    lowDaysHint: "⚠️ Weniger als 14 Tage wird nicht empfohlen: WHOIS/RDAP-Datenbanken aktualisieren sich oft verzögert, und Betrüger registrieren Domains meist 1–2 Wochen vor dem Angriff.",
    saveBtn: "Speichern & Anwenden",
    savedMsg: "Gespeichert! Tab wird neu geladen...",
    sysPage: "Systemseite",
    sysDesc: "Domain-Prüfung funktioniert nur auf Websites.",
    errAddr: "Fehler beim Lesen der URL",
    hiddenDate: "Registrierungsdatum verborgen oder nicht verfügbar.",
    badgeHidden: "Vorsicht: Datum verborgen",
    createdFmt: (date, days) => `Erstellt: ${date} (vor ${days} Tagen)`,
    badgeYoung: (t) => `Neue Website (≤ ${t} Tage)`,
    badgeSafe: (t) => `Geprüftes Alter (> ${t} Tage)`
  },
  it: {
    langLabel: "Lingua interfaccia e avvisi:",
    autoOpt: "Automatica (lingua del browser)",
    daysLabel: "Soglia sito recente (giorni):",
    lowDaysHint: "⚠️ Sconsigliato impostare meno di 14 giorni: i database WHOIS/RDAP possono aggiornarsi in ritardo e i truffatori registrano spesso i domini 1–2 settimane prima dell'attacco.",
    saveBtn: "Salva e applica",
    savedMsg: "Salvato! Ricaricamento scheda...",
    sysPage: "Pagina di sistema",
    sysDesc: "Il controllo funziona solo sui siti web.",
    errAddr: "Errore lettura indirizzo",
    hiddenDate: "Data di registrazione nascosta o non disponibile.",
    badgeHidden: "Attenzione: data nascosta",
    createdFmt: (date, days) => `Creato: ${date} (${days} giorni fa)`,
    badgeYoung: (t) => `Sito recente (≤ ${t} giorni)`,
    badgeSafe: (t) => `Età verificata (> ${t} giorni)`
  },
  tr: {
    langLabel: "Arayüz ve Uyarı Dili:",
    autoOpt: "Otomatik (Tarayıcı dili)",
    daysLabel: "Yeni site eşiği (gün):",
    lowDaysHint: "⚠️ 14 günden az ayarlanması önerilmez: WHOIS/RDAP veritabanları gecikmeli güncellenebilir ve dolandırıcılar alan adlarını genellikle saldırıdan 1–2 hafta önce kaydeder.",
    saveBtn: "Kaydet ve Uygula",
    savedMsg: "Kaydedildi! Sekme yenileniyor...",
    sysPage: "Sistem Sayfası",
    sysDesc: "Alan adı kontrolü yalnızca web sitelerinde çalışır.",
    errAddr: "Adres okuma hatası",
    hiddenDate: "Kayıt tarihi gizli veya mevcut değil.",
    badgeHidden: "Dikkat: tarih gizli",
    createdFmt: (date, days) => `Oluşturuldu: ${date} (${days} gün önce)`,
    badgeYoung: (t) => `Yeni site (≤ ${t} gün)`,
    badgeSafe: (t) => `Doğrulanmış yaş (> ${t} gün)`
  },
  vi: {
    langLabel: "Ngôn ngữ giao diện & cảnh báo:",
    autoOpt: "Tự động (Ngôn ngữ trình duyệt)",
    daysLabel: "Ngưỡng trang web mới (ngày):",
    lowDaysHint: "⚠️ Không nên đặt dưới 14 ngày: cơ sở dữ liệu WHOIS/RDAP có thể cập nhật chậm trễ và kẻ lừa đảo thường đăng ký tên miền trước 1–2 tuần khi tấn công.",
    saveBtn: "Lưu và Áp dụng",
    savedMsg: "Đã lưu! Đang tải lại tab...",
    sysPage: "Trang hệ thống",
    sysDesc: "Kiểm tra tên miền chỉ hoạt động trên trang web.",
    errAddr: "Lỗi đọc địa chỉ",
    hiddenDate: "Ngày đăng ký bị ẩn hoặc không khả dụng.",
    badgeHidden: "Cảnh báo: ẩn ngày đăng ký",
    createdFmt: (date, days) => `Ngày tạo: ${date} (${days} ngày trước)`,
    badgeYoung: (t) => `Trang web mới (≤ ${t} ngày)`,
    badgeSafe: (t) => `Đã xác minh (> ${t} ngày)`
  },
  id: {
    langLabel: "Bahasa Antarmuka & Peringatan:",
    autoOpt: "Otomatis (Bahasa browser)",
    daysLabel: "Batas situs baru (hari):",
    lowDaysHint: "⚠️ Tidak disarankan mengatur kurang dari 14 hari: database WHOIS/RDAP dapat diperbarui dengan penundaan, dan penipu sering mendaftarkan domain 1–2 minggu sebelum beraksi.",
    saveBtn: "Simpan & Terapkan",
    savedMsg: "Tersimpan! Memuat ulang tab...",
    sysPage: "Halaman Sistem",
    sysDesc: "Pemeriksaan domain hanya berjalan di situs web.",
    errAddr: "Gagal membaca alamat",
    hiddenDate: "Tanggal pendaftaran disembunyikan atau tidak tersedia.",
    badgeHidden: "Waspada: tanggal disembunyikan",
    createdFmt: (date, days) => `Dibuat: ${date} (${days} hari lalu)`,
    badgeYoung: (t) => `Situs baru (≤ ${t} hari)`,
    badgeSafe: (t) => `Usia terverifikasi (> ${t} hari)`
  },
  uk: {
    langLabel: "Мова інтерфейсу та попереджень:",
    autoOpt: "Авто (мова браузера)",
    daysLabel: "Поріг «молодого» сайту (днів):",
    lowDaysHint: "⚠️ Не рекомендується ставити менше 14 днів: бази WHOIS/RDAP можуть оновлюватися із затримкою, а шахраї часто реєструють домени за 1–2 тижні до атаки.",
    saveBtn: "Зберегти та застосувати",
    savedMsg: "Збережено! Оновлюємо вкладку...",
    sysPage: "Системна сторінка",
    sysDesc: "Перевірка доменів працює лише на сайтах.",
    errAddr: "Помилка читання адреси",
    hiddenDate: "Дата реєстрації прихована або недоступна.",
    badgeHidden: "Обережно: дата прихована",
    createdFmt: (date, days) => `Створено: ${date} (${days} дн. тому)`,
    badgeYoung: (t) => `Молодий сайт (≤ ${t} дн.)`,
    badgeSafe: (t) => `Перевірений вік (> ${t} дн.)`
  },
  pl: {
    langLabel: "Język interfejsu i ostrzeżeń:",
    autoOpt: "Auto (język przeglądarki)",
    daysLabel: "Próg nowej strony (dni):",
    lowDaysHint: "⚠️ Nie zaleca się ustawiania mniej niż 14 dni: bazy WHOIS/RDAP mogą aktualizować się z opóźnieniem, a oszuści często rejestrują domeny 1–2 tygodnie przed atakiem.",
    saveBtn: "Zapisz i zastosuj",
    savedMsg: "Zapisano! Odświeżanie karty...",
    sysPage: "Strona systemowa",
    sysDesc: "Sprawdzanie domen działa tylko na stronach WWW.",
    errAddr: "Błąd odczytu adresu",
    hiddenDate: "Data rejestracji ukryta lub niedostępna.",
    badgeHidden: "Uwaga: data ukryta",
    createdFmt: (date, days) => `Utworzono: ${date} (${days} dni temu)`,
    badgeYoung: (t) => `Nowa strona (≤ ${t} dni)`,
    badgeSafe: (t) => `Zweryfikowany wiek (> ${t} dni)`
  }
};

function resolveLang(forced) {
  if (forced && forced !== "auto" && UI_LANG[forced]) {
    return UI_LANG[forced];
  }
  const raw = (navigator.language || "en").toLowerCase();
  if (raw.startsWith("zh")) {
    return (raw.includes("hant") || raw.includes("-tw") || raw.includes("-hk") || raw.includes("-mo"))
      ? UI_LANG.zh_hant
      : UI_LANG.zh_hans;
  }
  const code = raw.split("-")[0];
  return UI_LANG[code] || UI_LANG.en;
}

document.addEventListener("DOMContentLoaded", () => {
  const langSelect = document.getElementById("lang-select");
  const daysInput = document.getElementById("days-input");
  const thresholdHint = document.getElementById("threshold-hint");
  const saveBtn = document.getElementById("save-btn");
  const statusMsg = document.getElementById("status-msg");
  const domainLabel = document.getElementById("domain-label");
  const ageLabel = document.getElementById("age-label");
  const badgeBox = document.getElementById("badge-box");
  const lblLang = document.getElementById("lbl-lang");
  const optAuto = document.getElementById("opt-auto");
  const lblDays = document.getElementById("lbl-days");

  let lastDomainData = null;

  function renderUI(langCode) {
    const t = resolveLang(langCode);
    const rawVal = parseInt(daysInput.value, 10);
    const threshold = isNaN(rawVal) ? 30 : Math.max(1, rawVal);

    lblLang.textContent = t.langLabel;
    optAuto.textContent = t.autoOpt;
    lblDays.textContent = t.daysLabel;
    saveBtn.textContent = t.saveBtn;

    if (threshold < 14) {
      thresholdHint.textContent = t.lowDaysHint;
      thresholdHint.style.display = "block";
    } else {
      thresholdHint.style.display = "none";
    }

    if (!lastDomainData) return;

    if (lastDomainData.type === "sys") {
      domainLabel.textContent = t.sysPage;
      ageLabel.textContent = t.sysDesc;
      badgeBox.innerHTML = "";
    } else if (lastDomainData.type === "err") {
      domainLabel.textContent = t.errAddr;
      ageLabel.textContent = "";
      badgeBox.innerHTML = "";
    } else if (lastDomainData.unknown) {
      domainLabel.textContent = lastDomainData.domain;
      ageLabel.textContent = t.hiddenDate;
      badgeBox.innerHTML = `<span class="badge badge-warn">${t.badgeHidden}</span>`;
    } else {
      domainLabel.textContent = lastDomainData.domain;
      ageLabel.textContent = t.createdFmt(lastDomainData.createdDate, lastDomainData.ageDays);
      if (lastDomainData.ageDays <= threshold) {
        badgeBox.innerHTML = `<span class="badge badge-warn">${t.badgeYoung(threshold)}</span>`;
      } else {
        badgeBox.innerHTML = `<span class="badge badge-safe">${t.badgeSafe(threshold)}</span>`;
      }
    }
  }

  chrome.storage.local.get(["thresholdDays", "forcedLang"], (settings) => {
    const threshold = settings.thresholdDays !== undefined ? settings.thresholdDays : 30;
    const forcedLang = settings.forcedLang || "auto";
    daysInput.value = threshold;
    langSelect.value = forcedLang;

    renderUI(forcedLang);

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs[0];
      if (!tab || !tab.url || !tab.url.startsWith("http")) {
        lastDomainData = { type: "sys" };
        renderUI(langSelect.value);
        return;
      }

      try {
        const hostname = new URL(tab.url).hostname;
        const rootDomain = extractRootDomain(hostname);
        domainLabel.textContent = rootDomain;

        chrome.runtime.sendMessage({ action: "checkDomainAge", domain: rootDomain }, (res) => {
          if (chrome.runtime.lastError || !res || res.unknown) {
            lastDomainData = { domain: rootDomain, unknown: true };
          } else {
            lastDomainData = {
              domain: rootDomain,
              unknown: false,
              createdDate: res.createdDate,
              ageDays: res.ageDays
            };
          }
          renderUI(langSelect.value);
        });
      } catch (e) {
        lastDomainData = { type: "err" };
        renderUI(langSelect.value);
      }
    });
  });

  langSelect.addEventListener("change", () => {
    renderUI(langSelect.value);
  });

  daysInput.addEventListener("input", () => {
    renderUI(langSelect.value);
  });

  saveBtn.addEventListener("click", () => {
    const newDays = Math.max(1, parseInt(daysInput.value, 10) || 30);
    const newLang = langSelect.value;
    const t = resolveLang(newLang);

    chrome.storage.local.set({ thresholdDays: newDays, forcedLang: newLang }, () => {
      statusMsg.textContent = t.savedMsg;
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0] && tabs[0].id) {
          chrome.tabs.reload(tabs[0].id);
        }
      });
      setTimeout(() => { statusMsg.textContent = ""; }, 2000);
    });
  });
});
