let domainData = null;
let checkInProgress = false;
let currentLevel = 0;
let userThreshold = 30;
let userForcedLang = "auto";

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

const TRANSLATIONS = {
  ru: {
    dangerTitle: "🚨🚨🚨 КРИТИЧЕСКАЯ УГРОЗА СКАМА!!! ВНИМАНИЕ!!!",
    dangerSiteReq: (domain, ageText, reason) => `САЙТ ${domain.toUpperCase()} (${ageText}) ЗАПРАШИВАЕТ ${reason}!!!`,
    dangerSub: "НИЧЕГО НЕ ВВОДИТЕ! У ВАС МОГУТ УКРАСТЬ ДЕНЬГИ И ЛИЧНЫЕ ДАННЫЕ!!!",
    warnTitle: "⚠️ ВНИМАНИЕ! САЙТ ОЧЕНЬ МОЛОДОЙ — БУДЬТЕ ОСТОРОЖНЫ!",
    warnBody: (domain, ageText) => `Сайт <b>${domain}</b> (${ageText}). Ваши данные могут быть скомпрометированы — не вводите пароли, телефоны и номера карт!`,
    closeBtn: "Закрыть",
    ageUnknown: "дата регистрации скрыта или недоступна",
    ageDays: (days, date) => `зарегистрирован всего ${days} дн. назад — ${date}`,
    reasons: {
      search: "ИСПОЛЬЗОВАНИЕ СТРОКИ ПОИСКА",
      form: "ВВОД ДАННЫХ В ФОРМУ НА СТРАНИЦЕ",
      qr: "ОПЛАТУ ПО QR-КОДУ",
      sbp: "ОПЛАТУ ЧЕРЕЗ СБП / БАНК",
      payment: "ОПЛАТУ ЗАКАЗА",
      oauth: "ВЫБОР АККАУНТА (OAUTH)",
      card: "ПРОВЕРКУ БАНКОВСКОЙ КАРТЫ"
    }
  },
  en: {
    dangerTitle: "🚨🚨🚨 CRITICAL SCAM THREAT!!! WARNING!!!",
    dangerSiteReq: (domain, ageText, reason) => `WEBSITE ${domain.toUpperCase()} (${ageText}) IS REQUESTING ${reason}!!!`,
    dangerSub: "DO NOT ENTER ANYTHING! YOUR MONEY AND PERSONAL DATA MAY BE STOLEN!!!",
    warnTitle: "⚠️ WARNING! VERY NEW WEBSITE — PROCEED WITH CAUTION!",
    warnBody: (domain, ageText) => `Website <b>${domain}</b> (${ageText}). Your data may be compromised — do not enter passwords, phone numbers, or card details!`,
    closeBtn: "Close",
    ageUnknown: "registration date hidden or unavailable",
    ageDays: (days, date) => `registered only ${days} days ago — ${date}`,
    reasons: {
      search: "SEARCH BAR INPUT",
      form: "DATA ENTRY INTO A WEB FORM",
      qr: "QR CODE PAYMENT",
      sbp: "BANK TRANSFER / INSTANT PAYMENT",
      payment: "ORDER PAYMENT",
      oauth: "ACCOUNT LOGIN / OAUTH ACCESS",
      card: "BANK CARD VALIDATION"
    }
  },
  es: {
    dangerTitle: "🚨🚨🚨 ¡¡¡AMENAZA CRÍTICA DE ESTAFA (SCAM)!!! ¡¡¡ATENCIÓN!!!",
    dangerSiteReq: (domain, ageText, reason) => `¡¡¡EL SITIO ${domain.toUpperCase()} (${ageText}) SOLICITA ${reason}!!!`,
    dangerSub: "¡¡¡NO INGRESE NADA! ¡PUEDEN ROBAR SU DINERO Y DATOS PERSONALES!!!",
    warnTitle: "⚠️ ¡ATENCIÓN! SITIO WEB MUY RECIENTE — ¡TENGA CUIDADO!",
    warnBody: (domain, ageText) => `El sitio <b>${domain}</b> (${ageText}). Sus datos pueden verse comprometidos: ¡no ingrese contraseñas, teléfonos ni tarjetas!`,
    closeBtn: "Cerrar",
    ageUnknown: "fecha de registro oculta o no disponible",
    ageDays: (days, date) => `registrado hace solo ${days} días — ${date}`,
    reasons: {
      search: "USO DE BARRA DE BÚSQUEDA",
      form: "INGRESO DE DATOS EN UN FORMULARIO",
      qr: "PAGO CON CÓDIGO QR",
      sbp: "TRANSFERENCIA BANCARIA / PAGO",
      payment: "PAGO DE PEDIDO",
      oauth: "SELECCIÓN DE CUENTA (OAUTH)",
      card: "VERIFICACIÓN DE TARJETA BANCARIA"
    }
  },
  zh_hans: {
    dangerTitle: "🚨🚨🚨 严重诈骗警告！！！请注意！！！",
    dangerSiteReq: (domain, ageText, reason) => `网站 ${domain.toUpperCase()}（${ageText}）正在请求${reason}！！！`,
    dangerSub: "切勿输入任何信息！您的资金和个人数据可能会被盗取！！！",
    warnTitle: "⚠️ 警告！新注册网站 — 请提高警惕！",
    warnBody: (domain, ageText) => `网站 <b>${domain}</b>（${ageText}）。您的信息可能面临泄露风险 — 请勿输入密码、手机号或银行卡号！`,
    closeBtn: "关闭",
    ageUnknown: "注册日期被隐藏或无法获取",
    ageDays: (days, date) => `仅在 ${days} 天前注册 — ${date}`,
    reasons: {
      search: "使用搜索框",
      form: "在网页表单中输入信息",
      qr: "二维码支付",
      sbp: "银行转账 / 快捷支付",
      payment: "订单支付",
      oauth: "账号登录授权",
      card: "银行卡信息验证"
    }
  },
  zh_hant: {
    dangerTitle: "🚨🚨🚨 嚴重詐騙警告！！！請注意！！！",
    dangerSiteReq: (domain, ageText, reason) => `網站 ${domain.toUpperCase()}（${ageText}）正在請求${reason}！！！`,
    dangerSub: "切勿輸入任何資訊！您的資金與個人資料可能會被盜取！！！",
    warnTitle: "⚠️ 警告！新註冊網站 — 請提高警覺！",
    warnBody: (domain, ageText) => `網站 <b>${domain}</b>（${ageText}）。您的資料可能面臨外洩風險 — 請勿輸入密碼、手機號碼或信用卡號！`,
    closeBtn: "關閉",
    ageUnknown: "註冊日期已隱藏或無法取得",
    ageDays: (days, date) => `僅在 ${days} 天前註冊 — ${date}`,
    reasons: {
      search: "使用搜尋框",
      form: "在網頁表單中輸入資料",
      qr: "QR Code 掃碼付款",
      sbp: "銀行轉帳 / 即時付款",
      payment: "訂單付款",
      oauth: "帳號登入授權",
      card: "信用卡資訊驗證"
    }
  },
  ja: {
    dangerTitle: "🚨🚨🚨 重大な詐欺（スキャム）警告！！！注意してください！！！",
    dangerSiteReq: (domain, ageText, reason) => `サイト ${domain.toUpperCase()}（${ageText}）が「${reason}」を要求しています！！！`,
    dangerSub: "何も入力しないでください！お金や個人情報が盗まれる危険があります！！！",
    warnTitle: "⚠️ 警告！開設されたばかりの非常に新しいサイトです — ご注意ください！",
    warnBody: (domain, ageText) => `サイト <b>${domain}</b>（${ageText}）。情報が漏洩する恐れがあります — パスワード、電話番号、カード番号を入力しないでください！`,
    closeBtn: "閉じる",
    ageUnknown: "登録日が非公開または取得できません",
    ageDays: (days, date) => `わずか ${days} 日前に登録 — ${date}`,
    reasons: {
      search: "検索バーへの入力",
      form: "Webフォームへのデータ入力",
      qr: "QRコード決済",
      sbp: "銀行振込・即時決済",
      payment: "注文の支払い",
      oauth: "アカウントログイン・連携",
      card: "クレジットカード情報の確認"
    }
  },
  ko: {
    dangerTitle: "\ud83d\udea8\ud83d\udea8\ud83d\udea8 \uc2ec\uac01\ud55c \uc0ac\uae30(\uc2a4\ucea0) \uacbd\uace0!!! \uc8fc\uc758\ud558\uc2ed\uc2dc\uc624!!!",
    dangerSiteReq: (domain, ageText, reason) => `\uc6f9\uc0ac\uc774\ud2b8 ${domain.toUpperCase()}(${ageText})\uc5d0\uc11c ${reason}\uc744(\ub97c) \uc694\uccad\ud558\uace0 \uc788\uc2b5\ub2c8\ub2e4!!!`,
    dangerSub: "\uc544\ubb34\uac83\ub3c4 \uc785\ub825\ud558\uc9c0 \ub9c8\uc138\uc694! \uadc0\ud558\uc758 \uc790\uae08\uacfc \uac1c\uc778\uc815\ubcf4\uac00 \ub3c4\ub09c\ub2f9\ud560 \uc218 \uc788\uc2b5\ub2c8\ub2e4!!!",
    warnTitle: "\u26a0\ufe0f \uacbd\uace0! \ub9e4\uc6b0 \ucd5c\uadfc\uc5d0 \uac1c\uc124\ub41c \uc6f9\uc0ac\uc774\ud2b8\uc785\ub2c8\ub2e4 \u2014 \uc8fc\uc758\ud558\uc138\uc694!",
    warnBody: (domain, ageText) => `\uc6f9\uc0ac\uc774\ud2b8 <b>${domain}</b>(${ageText}). \uc815\ubcf4\uac00 \uc720\ucd9c\ub420 \uc704\ud5d8\uc774 \uc788\uc2b5\ub2c8\ub2e4 \u2014 \ube44\ubc00\ubc88\ud638, \uc804\ud654\ubc88\ud638, \uce74\ub4dc \ubc88\ud638\ub97c \uc785\ub825\ud558\uc9c0 \ub9c8\uc138\uc694!`,
    closeBtn: "\ub2eb\uae30",
    ageUnknown: "\ub4f1\ub85d\uc77c\uc774 \uc228\uaca8\uc838 \uc788\uac70\ub098 \ud655\uc778\ud560 \uc218 \uc5c6\uc74c",
    ageDays: (days, date) => `\ubd88\uacfc ${days}\uc77c \uc804\uc5d0 \ub4f1\ub85d\ub428 \u2014 ${date}`,
    reasons: {
      search: "\uac80\uc0c9\ucc3d \uc785\ub825",
      form: "\uc6f9 \uc591\uc2dd \ub370\uc774\ud130 \uc785\ub825",
      qr: "QR \ucf54\ub4dc \uacb0\uc81c",
      sbp: "\uacc4\uc88c \uc774\uccb4 / \uac04\ud3b8 \uacb0\uc81c",
      payment: "\uc8fc\ubb38 \uacb0\uc81c",
      oauth: "\uacc4\uc815 \ub85c\uadf8\uc778 \ubc0f \uad8c\ud55c \ubd80\uc5ec",
      card: "\uc2e0\uc6a9\uce74\ub4dc \uc815\ubcf4 \ud655\uc778"
    }
  },
  hi: {
    dangerTitle: "🚨🚨🚨 गंभीर धोखाधड़ी (SCAM) चेतावनी!!! सावधान!!!",
    dangerSiteReq: (domain, ageText, reason) => `वेबसाइट ${domain.toUpperCase()} (${ageText}) ${reason} का अनुरोध कर रही है!!!`,
    dangerSub: "कुछ भी दर्ज न करें! आपका पैसा और व्यक्तिगत डेटा चोरी हो सकता है!!!",
    warnTitle: "⚠️ चेतावनी! यह बहुत नई वेबसाइट है — सावधान रहें!",
    warnBody: (domain, ageText) => `वेबसाइट <b>${domain}</b> (${ageText})। आपका डेटा असुरक्षित हो सकता है — पासवर्ड, फोन नंबर या कार्ड विवरण दर्ज न करें!`,
    closeBtn: "बंद करें",
    ageUnknown: "पंजीकरण तिथि छिपी हुई या अनुपलब्ध है",
    ageDays: (days, date) => `केवल ${days} दिन पहले पंजीकृत — ${date}`,
    reasons: {
      search: "सर्च बार इनपुट",
      form: "वेब फॉर्म में डेटा प्रविष्टि",
      qr: "QR कोड भुगतान",
      sbp: "बैंक ट्रांसफर / त्वरित भुगतान",
      payment: "ऑर्डर भुगतान",
      oauth: "खाता लॉगिन / OAuth एक्सेस",
      card: "बैंक कार्ड सत्यापन"
    }
  },
  ar: {
    dangerTitle: "🚨🚨🚨 تهديد احتيال خطير!!! تحذير!!!",
    dangerSiteReq: (domain, ageText, reason) => `الموقع ${domain.toUpperCase()} (${ageText}) يطلب ${reason}!!!`,
    dangerSub: "لا تُدخل أي شيء! قد تُسرق أموالك وبياناتك الشخصية!!!",
    warnTitle: "⚠️ تحذير! موقع إلكتروني حديث جداً — توخَّ الحذر!",
    warnBody: (domain, ageText) => `الموقع <b>${domain}</b> (${ageText}). قد تكون بياناتك معرضة للخطر — لا تُدخل كلمات المرور أو أرقام الهواتف أو البطاقات!`,
    closeBtn: "إغلاق",
    ageUnknown: "تاريخ التسجيل مخفي أو غير متاح",
    ageDays: (days, date) => `مسجل منذ ${days} أيام فقط — ${date}`,
    reasons: {
      search: "استخدام شريط البحث",
      form: "إدخال البيانات في نموذج ويب",
      qr: "الدفع عبر رمز QR",
      sbp: "تحويل بنكي / دفع فوري",
      payment: "دفع الطلب",
      oauth: "تسجيل الدخول للحساب",
      card: "التحقق من البطاقة البنكية"
    }
  },
  pt: {
    dangerTitle: "🚨🚨🚨 AMEAÇA CRÍTICA DE GOLPE (SCAM)!!! ATENÇÃO!!!",
    dangerSiteReq: (domain, ageText, reason) => `O SITE ${domain.toUpperCase()} (${ageText}) ESTÁ SOLICITANDO ${reason}!!!`,
    dangerSub: "NÃO INSIRA NADA! SEU DINHEIRO E DADOS PESSOAIS PODEM SER ROUBADOS!!!",
    warnTitle: "⚠️ ATENÇÃO! SITE MUITO RECENTE — TENHA CUIDADO!",
    warnBody: (domain, ageText) => `O site <b>${domain}</b> (${ageText}). Seus dados podem estar em risco — não insira senhas, telefones ou dados de cartão!`,
    closeBtn: "Fechar",
    ageUnknown: "data de registro oculta ou indisponível",
    ageDays: (days, date) => `registrado há apenas ${days} dias — ${date}`,
    reasons: {
      search: "USO DA BARRA DE PESQUISA",
      form: "INSERÇÃO DE DADOS EM FORMULÁRIO",
      qr: "PAGAMENTO VIA QR CODE / PIX",
      sbp: "TRANSFERÊNCIA BANCÁRIA / PAGAMENTO",
      payment: "PAGAMENTO DE PEDIDO",
      oauth: "ACESSO À CONTA (OAUTH)",
      card: "VALIDAÇÃO DE CARTÃO BANCÁRIO"
    }
  },
  fr: {
    dangerTitle: "🚨🚨🚨 MENACE CRITIQUE D'ARNAQUE (SCAM) !!! ATTENTION !!!",
    dangerSiteReq: (domain, ageText, reason) => `LE SITE ${domain.toUpperCase()} (${ageText}) DEMANDE : ${reason} !!!`,
    dangerSub: "N'ENTREZ RIEN ! VOTRE ARGENT ET VOS DONNÉES PERSONNELLES RISQUENT D'ÊTRE VOLÉS !!!",
    warnTitle: "⚠️ ATTENTION ! SITE WEB TRÈS RÉCENT — SOYEZ PRUDENT !",
    warnBody: (domain, ageText) => `Le site <b>${domain}</b> (${ageText}). Vos données peuvent être compromises — n'entrez ni mots de passe, ni téléphone, ni carte bancaire !`,
    closeBtn: "Fermer",
    ageUnknown: "date d'enregistrement masquée ou indisponible",
    ageDays: (days, date) => `enregistré il y a seulement ${days} jours — ${date}`,
    reasons: {
      search: "UTILISATION DE LA BARRE DE RECHERCHE",
      form: "SAISIE DE DONNÉES DANS UN FORMULAIRE",
      qr: "PAIEMENT PAR CODE QR",
      sbp: "VIREMENT BANCAIRE / PAIEMENT",
      payment: "PAIEMENT DE COMMANDE",
      oauth: "CONNEXION AU COMPTE (OAUTH)",
      card: "VÉRIFICATION DE CARTE BANCAIRE"
    }
  },
  de: {
    dangerTitle: "🚨🚨🚨 KRITISCHE BETRUGSWARNUNG (SCAM)!!! ACHTUNG!!!",
    dangerSiteReq: (domain, ageText, reason) => `DIE WEBSITE ${domain.toUpperCase()} (${ageText}) FORDERT ${reason} AN!!!`,
    dangerSub: "GEBEN SIE NICHTS EIN! IHR GELD UND IHRE DATEN KÖNNTEN GESTOHLEN WERDEN!!!",
    warnTitle: "⚠️ ACHTUNG! SEHR NEUE WEBSITE — BITTE VORSICHTIG SEIN!",
    warnBody: (domain, ageText) => `Die Website <b>${domain}</b> (${ageText}). Ihre Daten könnten gefährdet sein — geben Sie keine Passwörter, Telefonnummern oder Kartendaten ein!`,
    closeBtn: "Schließen",
    ageUnknown: "Registrierungsdatum verborgen oder nicht verfügbar",
    ageDays: (days, date) => `erst vor ${days} Tagen registriert — ${date}`,
    reasons: {
      search: "EINGABE IN DIE SUCHLEISTE",
      form: "DATENEINGABE IN EIN FORMULAR",
      qr: "QR-CODE-ZAHLUNG",
      sbp: "BANKÜBERWEISUNG / ZAHLUNG",
      payment: "BESTELLZAHLUNG",
      oauth: "KONTOANMELDUNG (OAUTH)",
      card: "BANKKARTENPRÜFUNG"
    }
  },
  it: {
    dangerTitle: "🚨🚨🚨 MINACCIA CRITICA DI TRUFFA (SCAM)!!! ATTENZIONE!!!",
    dangerSiteReq: (domain, ageText, reason) => `IL SITO ${domain.toUpperCase()} (${ageText}) RICHIEDE ${reason}!!!`,
    dangerSub: "NON INSERIRE NULLA! I TUOI SOLDI E DATI PERSONALI POTREBBERO ESSERE RUBATI!!!",
    warnTitle: "⚠️ ATTENZIONE! SITO WEB MOLTO RECENTE — FAI ATTENZIONE!",
    warnBody: (domain, ageText) => `Il sito <b>${domain}</b> (${ageText}). I tuoi dati potrebbero essere a rischio — non inserire password, numeri di telefono o carte!`,
    closeBtn: "Chiudi",
    ageUnknown: "data di registrazione nascosta o non disponibile",
    ageDays: (days, date) => `registrato solo ${days} giorni fa — ${date}`,
    reasons: {
      search: "UTILIZZO DELLA BARRA DI RICERCA",
      form: "INSERIMENTO DATI IN UN MODULO",
      qr: "PAGAMENTO TRAMITE CODICE QR",
      sbp: "BONIFICO BANCARIO / PAGAMENTO",
      payment: "PAGAMENTO ORDINE",
      oauth: "ACCESSO ACCOUNT (OAUTH)",
      card: "VERIFICA CARTA DI CREDITO"
    }
  },
  tr: {
    dangerTitle: "🚨🚨🚨 KRİTİK DOLANDIRICILIK (SCAM) TEHLİKESİ!!! DİKKAT!!!",
    dangerSiteReq: (domain, ageText, reason) => `${domain.toUpperCase()} SİTESİ (${ageText}) ${reason} TALEP EDİYOR!!!`,
    dangerSub: "HİÇBİR ŞEY GİRMEYİN! PARANIZ VE KİŞİSEL VERİLERİNİZ ÇALINABİLİR!!!",
    warnTitle: "⚠️ DİKKAT! ÇOK YENİ WEB SİTESİ — DİKKATLİ OLUN!",
    warnBody: (domain, ageText) => `<b>${domain}</b> sitesi (${ageText}). Verileriniz tehlikede olabilir — şifre, telefon veya kart bilgilerinizi girmeyin!`,
    closeBtn: "Kapat",
    ageUnknown: "kayıt tarihi gizli veya mevcut değil",
    ageDays: (days, date) => `sadece ${days} gün önce kaydedildi — ${date}`,
    reasons: {
      search: "ARAMA ÇUBUĞU KULLANIMI",
      form: "WEB FORMUNA VERİ GİRİŞİ",
      qr: "QR KOD İLE ÖDEME",
      sbp: "BANKA HAVALESİ / ANINDA ÖDEME",
      payment: "SİPARİŞ ÖDEMESİ",
      oauth: "HESAP GİRİŞİ (OAUTH)",
      card: "BANKA KARTI DOĞRULAMA"
    }
  },
  vi: {
    dangerTitle: "🚨🚨🚨 CẢNH BÁO LỪA ĐẢO (SCAM) NGHIÊM TRỌNG!!! CHÚ Ý!!!",
    dangerSiteReq: (domain, ageText, reason) => `TRANG WEB ${domain.toUpperCase()} (${ageText}) ĐANG YÊU CẦU ${reason}!!!`,
    dangerSub: "KHÔNG NHẬP BẤT CỨ THỨ GÌ! TIỀN VÀ DỮ LIỆU CÁ NHÂN CỦA BẠN CÓ THỂ BỊ ĐÁNH CẮP!!!",
    warnTitle: "⚠️ CẢNH BÁO! TRANG WEB RẤT MỚI — HÃY THẬN TRỌNG!",
    warnBody: (domain, ageText) => `Trang web <b>${domain}</b> (${ageText}). Dữ liệu của bạn có thể bị lộ — không nhập mật khẩu, số điện thoại hoặc thẻ ngân hàng!`,
    closeBtn: "Đóng",
    ageUnknown: "ngày đăng ký bị ẩn hoặc không khả dụng",
    ageDays: (days, date) => `mới được đăng ký ${days} ngày trước — ${date}`,
    reasons: {
      search: "SỬ DỤNG THANH TÌM KIẾM",
      form: "NHẬP DỮ LIỆU VÀO BIỂU MẪU",
      qr: "THANH TOÁN QUA MÃ QR",
      sbp: "CHUYỂN KHOẢN NGÂN HÀNG",
      payment: "THANH TOÁN ĐƠN HÀNG",
      oauth: "ĐĂNG NHẬP TÀI KHOẢN (OAUTH)",
      card: "XÁC MINH THẺ NGÂN HÀNG"
    }
  },
  id: {
    dangerTitle: "🚨🚨🚨 ANCAMAN PENIPUAN (SCAM) KRITIS!!! PERHATIAN!!!",
    dangerSiteReq: (domain, ageText, reason) => `SITUS ${domain.toUpperCase()} (${ageText}) MEMINTA ${reason}!!!`,
    dangerSub: "JANGAN MASUKKAN APAPUN! UANG DAN DATA PRIBADI ANDA BISA DICURI!!!",
    warnTitle: "⚠️ PERINGATAN! SITUS WEB SANGAT BARU — HARAP BERHATI-HATI!",
    warnBody: (domain, ageText) => `Situs <b>${domain}</b> (${ageText}). Data Anda berisiko bocor — jangan masukkan kata sandi, nomor telepon, atau kartu!`,
    closeBtn: "Tutup",
    ageUnknown: "tanggal pendaftaran disembunyikan atau tidak tersedia",
    ageDays: (days, date) => `baru didaftarkan ${days} hari yang lalu — ${date}`,
    reasons: {
      search: "PENGGUNAAN KOLOM PENCARIAN",
      form: "PENGISIAN DATA PADA FORMULIR",
      qr: "PEMBAYARAN KODE QR / QRIS",
      sbp: "TRANSFER BANK / PEMBAYARAN INSTAN",
      payment: "PEMBAYARAN PESANAN",
      oauth: "LOGIN AKUN (OAUTH)",
      card: "VERIFIKASI KARTU BANK"
    }
  },
  uk: {
    dangerTitle: "🚨🚨🚨 КРИТИЧНА ЗАГРОЗА ШАХРАЙСТВА (СКАМ)!!! УВАГА!!!",
    dangerSiteReq: (domain, ageText, reason) => `САЙТ ${domain.toUpperCase()} (${ageText}) ЗАПИТУЄ ${reason}!!!`,
    dangerSub: "НІЧОГО НЕ ВВОДЬТЕ! У ВАС МОЖУТЬ ВКРАСТИ ГРОШІ ТА ОСОБИСТІ ДАНІ!!!",
    warnTitle: "⚠️ УВАГА! САЙТ ДУЖЕ МОЛОДИЙ — БУДЬТЕ ОБЕРЕЖНІ!",
    warnBody: (domain, ageText) => `Сайт <b>${domain}</b> (${ageText}). Ваші дані можуть бути скомпрометовані — не вводьте паролі, телефони та номери карток!`,
    closeBtn: "Закрити",
    ageUnknown: "дата реєстрації прихована або недоступна",
    ageDays: (days, date) => `зареєстрований лише ${days} дн. тому — ${date}`,
    reasons: {
      search: "ВИКОРИСТАННЯ РЯДКА ПОШУКУ",
      form: "ВВЕДЕННЯ ДАНИХ У ФОРМУ НА СТОРІНЦІ",
      qr: "ОПЛАТУ ЗА QR-КОДОМ",
      sbp: "БАНКІВСЬКИЙ ПЕРЕКАЗ / ОПЛАТУ",
      payment: "ОПЛАТУ ЗАМОВЛЕННЯ",
      oauth: "ВИБІР АКАУНТА (OAUTH)",
      card: "ПЕРЕВІРКУ БАНКІВСЬКОЇ КАРТКИ"
    }
  },
  pl: {
    dangerTitle: "🚨🚨🚨 KRYTYCZNE ZAGROŻENIE OSZUSTWEM (SCAM)!!! UWAGA!!!",
    dangerSiteReq: (domain, ageText, reason) => `STRONA ${domain.toUpperCase()} (${ageText}) WYMAGA: ${reason}!!!`,
    dangerSub: "NICZEGO NIE WPISUJ! TWOJE PIENIĄDZE I DANE OSOBOWE MOGĄ ZOSTAĆ SKRADZIONE!!!",
    warnTitle: "⚠️ UWAGA! BARDZO NOWA STRONA INTERNETOWA — ZACHOWAJ OSTROŻNOŚĆ!",
    warnBody: (domain, ageText) => `Strona <b>${domain}</b> (${ageText}). Twoje dane mogą być zagrożone — nie podawaj haseł, numeru telefonu ani karty!`,
    closeBtn: "Zamknij",
    ageUnknown: "data rejestracji ukryta lub niedostępna",
    ageDays: (days, date) => `zarejestrowana zaledwie ${days} dni temu — ${date}`,
    reasons: {
      search: "UŻYCIA PASKA WYSZUKIWANIA",
      form: "WPISANIA DANYCH DO FORMULARZA",
      qr: "PŁATNOŚCI KODEM QR / BLIK",
      sbp: "PRZELEWU BANKOWEGO / PŁATNOŚCI",
      payment: "OPŁACENIA ZAMÓWIENIA",
      oauth: "LOGOWANIA DO KONTA (OAUTH)",
      card: "WERYFIKACJI KARTY BANKOWEJ"
    }
  }
};

function getLangPack() {
  if (userForcedLang && userForcedLang !== "auto" && TRANSLATIONS[userForcedLang]) {
    return TRANSLATIONS[userForcedLang];
  }
  const rawLang = (navigator.language || "en").toLowerCase();
  if (rawLang.startsWith("zh")) {
    if (
      rawLang.includes("hant") ||
      rawLang.includes("-tw") ||
      rawLang.includes("-hk") ||
      rawLang.includes("-mo")
    ) {
      return TRANSLATIONS.zh_hant;
    }
    return TRANSLATIONS.zh_hans;
  }
  const shortCode = rawLang.split("-")[0];
  return TRANSLATIONS[shortCode] || TRANSLATIONS.en;
}

function getAllInputs(root = document) {
  let inputs = Array.from(root.querySelectorAll("input"));
  const allElements = root.querySelectorAll("*");
  for (const el of allElements) {
    if (el.shadowRoot) {
      inputs = inputs.concat(getAllInputs(el.shadowRoot));
    }
  }
  return inputs;
}

function getAllText(root = document) {
  let text = root.body ? root.body.innerText : (root.textContent || "");
  const allElements = root.querySelectorAll("*");
  for (const el of allElements) {
    if (el.shadowRoot) {
      text += " " + getAllText(el.shadowRoot);
    }
  }
  return text.toLowerCase();
}

function detectReasonKey() {
  const inputs = getAllInputs();

  for (const input of inputs) {
    if (
      input.type === "hidden" ||
      input.disabled ||
      input.type === "submit" ||
      input.type === "button" ||
      input.type === "checkbox" ||
      input.type === "radio"
    ) {
      continue;
    }

    if (input.offsetParent !== null) {
      const attrs = (
        (input.type || "") + " " +
        (input.name || "") + " " +
        (input.id || "") + " " +
        (input.placeholder || "") + " " +
        (input.getAttribute("aria-label") || "")
      ).toLowerCase();

      if (
        attrs.includes("search") ||
        attrs.includes("поиск") ||
        attrs.includes("искать") ||
        attrs.includes("пошук") ||
        attrs.includes("szukaj") ||
        attrs.includes("buscar") ||
        attrs.includes("pesquisar") ||
        attrs.includes("rechercher") ||
        attrs.includes("suche") ||
        attrs.includes("cerca") ||
        attrs.includes("ara") ||
        attrs.includes("cari") ||
        attrs.includes("tìm") ||
        attrs.includes("搜索") ||
        attrs.includes("搜尋") ||
        attrs.includes("検索") ||
        attrs.includes("\uac80\uc0c9") ||
        attrs.includes("بحث") ||
        attrs.includes("खोज")
      ) {
        return "search";
      }
      return "form";
    }
  }

  const pageText = getAllText();
  const paymentMarkers = [
    { phrase: "отсканируйте qr", key: "qr" },
    { phrase: "оплата по qr", key: "qr" },
    { phrase: "qr-код", key: "qr" },
    { phrase: "qr код", key: "qr" },
    { phrase: "scan qr", key: "qr" },
    { phrase: "qr code", key: "qr" },
    { phrase: "código qr", key: "qr" },
    { phrase: "codigo qr", key: "qr" },
    { phrase: "pix", key: "qr" },
    { phrase: "blik", key: "qr" },
    { phrase: "qris", key: "qr" },
    { phrase: "扫码", key: "qr" },
    { phrase: "掃碼", key: "qr" },
    { phrase: "二维码", key: "qr" },
    { phrase: "二維碼", key: "qr" },
    { phrase: "qrコード", key: "qr" },
    { phrase: "qr \ucf54\ub4dc", key: "qr" },
    { phrase: "сбп", key: "sbp" },
    { phrase: "завершите платёж", key: "payment" },
    { phrase: "завершите платеж", key: "payment" },
    { phrase: "детали платежа", key: "payment" },
    { phrase: "complete payment", key: "payment" },
    { phrase: "payment details", key: "payment" },
    { phrase: "completar pago", key: "payment" },
    { phrase: "detalles del pago", key: "payment" },
    { phrase: "finalizar pagamento", key: "payment" },
    { phrase: "确认支付", key: "payment" },
    { phrase: "確認付款", key: "payment" },
    { phrase: "お支払い", key: "payment" },
    { phrase: "\uacb0\uc81c\ud558\uae30", key: "payment" },
    { phrase: "выберите аккаунт", key: "oauth" },
    { phrase: "choose an account", key: "oauth" },
    { phrase: "elige una cuenta", key: "oauth" },
    { phrase: "选择账号", key: "oauth" },
    { phrase: "選擇帳號", key: "oauth" },
    { phrase: "アカウントの選択", key: "oauth" },
    { phrase: "\uacc4\uc815 \uc120\ud0dd", key: "oauth" }
  ];

  for (const marker of paymentMarkers) {
    if (pageText.includes(marker.phrase)) {
      return marker.key;
    }
  }

  const pageSource = document.documentElement.innerHTML.toLowerCase();
  if (pageSource.includes("luhn") || pageSource.includes("алгоритм луна")) {
    return "card";
  }

  return null;
}

function renderBanner(level, domain, isUnknown, ageDays, createdDate, reasonKey) {
  if (window.top !== window.self) {
    if (chrome.runtime?.id) {
      chrome.runtime.sendMessage({
        action: "showTopBanner",
        level,
        domain,
        isUnknown,
        ageDays,
        createdDate,
        reasonKey
      });
    }
    return;
  }

  if (!document.body) return;

  const existing = document.getElementById("scam-shield-banner");
  if (currentLevel >= level && existing) return;

  if (existing) existing.remove();

  currentLevel = level;
  const isDanger = level === 2;
  const lang = getLangPack();

  const ageText = isUnknown
    ? lang.ageUnknown
    : lang.ageDays(ageDays, createdDate);

  const banner = document.createElement("div");
  banner.id = "scam-shield-banner";
  banner.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    background: ${isDanger ? "#b71c1c" : "#ef6c00"};
    color: #ffffff;
    z-index: 2147483647;
    padding: ${isDanger ? "20px 26px" : "14px 24px"};
    font-family: Arial, sans-serif;
    font-size: ${isDanger ? "17px" : "15px"};
    border-bottom: ${isDanger ? "4px solid #ffeb3b" : "2px solid #ffe082"};
    box-shadow: 0 6px 20px rgba(0,0,0,0.5);
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-sizing: border-box;
  `;

  if (isDanger) {
    const reasonText = lang.reasons[reasonKey] || lang.reasons.form;
    banner.innerHTML = `
      <div style="line-height: 1.4;">
        <strong style="font-size: 20px; letter-spacing: 0.5px;">${lang.dangerTitle}</strong><br>
        <b>${lang.dangerSiteReq(domain, ageText, reasonText)}</b><br>
        <span style="background: #ffeb3b; color: #000000; padding: 2px 6px; font-weight: bold; border-radius: 3px;">
          ${lang.dangerSub}
        </span>
      </div>
      <button id="scam-shield-close" style="
        background: #ffffff;
        color: #b71c1c;
        border: none;
        padding: 10px 18px;
        font-weight: bold;
        font-size: 15px;
        border-radius: 4px;
        cursor: pointer;
        margin-left: 20px;
      ">${lang.closeBtn}</button>
    `;
  } else {
    banner.innerHTML = `
      <div style="line-height: 1.4;">
        <strong style="font-size: 17px;">${lang.warnTitle}</strong><br>
        ${lang.warnBody(domain, ageText)}
      </div>
      <button id="scam-shield-close" style="
        background: #ffffff;
        color: #ef6c00;
        border: none;
        padding: 8px 16px;
        font-weight: bold;
        border-radius: 4px;
        cursor: pointer;
        margin-left: 20px;
      ">${lang.closeBtn}</button>
    `;
  }

  document.body.prepend(banner);
  document.getElementById("scam-shield-close").onclick = () => {
    banner.remove();
    currentLevel = 99;
  };
}

chrome.runtime.onMessage.addListener((request) => {
  if (request.action === "showTopBanner" && window.top === window.self) {
    renderBanner(
      request.level,
      request.domain,
      request.isUnknown,
      request.ageDays,
      request.createdDate,
      request.reasonKey
    );
  }
});

function evaluatePage() {
  if (!domainData || !document.body) return;

  const isYoung = domainData.unknown || domainData.ageDays <= userThreshold;
  if (!isYoung) return;

  const reasonKey = detectReasonKey();
  if (reasonKey) {
    renderBanner(
      2,
      domainData.domain,
      Boolean(domainData.unknown),
      domainData.ageDays,
      domainData.createdDate,
      reasonKey
    );
  } else {
    renderBanner(
      1,
      domainData.domain,
      Boolean(domainData.unknown),
      domainData.ageDays,
      domainData.createdDate,
      null
    );
  }
}

function runCheck() {
  if (!chrome.runtime?.id) return;

  if (domainData) {
    evaluatePage();
    return;
  }

  if (checkInProgress) return;

    const rootDomain = extractRootDomain(window.location.hostname);
    if (!rootDomain || !rootDomain.includes(".")) return;

  checkInProgress = true;
  chrome.storage.local.get(["thresholdDays", "forcedLang"], (settings) => {
    if (settings.thresholdDays !== undefined) userThreshold = settings.thresholdDays;
    if (settings.forcedLang) userForcedLang = settings.forcedLang;

    chrome.runtime.sendMessage(
      { action: "checkDomainAge", domain: rootDomain },
      (res) => {
        checkInProgress = false;
        if (!res) return;
        domainData = { ...res, domain: rootDomain };
        evaluatePage();
      }
    );
  });
}

runCheck();
document.addEventListener("DOMContentLoaded", runCheck);
window.addEventListener("load", runCheck);
document.addEventListener("focusin", runCheck);
setInterval(runCheck, 500);
