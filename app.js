
const TRANSLATIONS = { 
  en: { 
    login: "Login", 
    createAccount: "Create Account (Buy card)", 
    chooseCard: "Choose card type", 
    simulatePay: "Proceed to PayPal", 
    userDashboard: "User Dashboard", 
    yourCards: "Your Cards", 
    requestBonus: "Request Bonus", 
    logout: "Logout", 
    adminPanel: "Admin Panel", 
    prices: "Prices", 
    bonuses: "Bonuses (amount)", 
    paypal: "PayPal", 
    saveSettings: "Save Settings", 
    createFree: "Create Free User & Grant N Cards", 
    generate: "Generate Codes", 
    pending: "Pending Bonus Requests", 
    usersCodes: "Users & Codes", 
    footer: "© BZM — demo (local only)", 
    fullName: "Full Name", 
    email: "Email", 
    passwordPH: "Password", 
    referral: "Referral Code (required to buy)", 
    yourPrice: "Your price", 
    yourBonus: "Your bonus" 
  },
  ar: { 
    login: "تسجيل الدخول", 
    createAccount: "إنشاء حساب (شراء بطاقة)", 
    chooseCard: "اختر نوع البطاقة", 
    simulatePay: "التوجه إلى باي بال", 
    userDashboard: "لوحة المستخدم", 
    yourCards: "بطاقاتك", 
    requestBonus: "طلب مكافأة", 
    logout: "تسجيل الخروج", 
    adminPanel: "لوحة الإدارة", 
    prices: "الأسعار", 
    bonuses: "المكافآت (الكمية)", 
    paypal: "باي بال", 
    saveSettings: "حفظ الإعدادات", 
    createFree: "إنشاء مستخدم مجاني ومنح N بطاقات", 
    generate: "توليد الأكواد", 
    pending: "طلبات المكافأة المعلقة", 
    usersCodes: "المستخدمون والأكواد", 
    footer: "© BZM — ديمو (محلي فقط)", 
    fullName: "الاسم الكامل", 
    email: "البريد الإلكتروني", 
    passwordPH: "كلمة المرور", 
    referral: "كود الإحالة (مطلوب للشراء)", 
    yourPrice: "سعرك", 
    yourBonus: "مكافأتك"
  },
  fr: { 
    login: "Se connecter", 
    createAccount: "Créer un compte", 
    chooseCard: "Choisir le type de carte", 
    simulatePay: "Passer à PayPal", 
    userDashboard: "Tableau de bord utilisateur", 
    yourCards: "Vos cartes", 
    requestBonus: "Demander un bonus", 
    logout: "Se déconnecter", 
    adminPanel: "Panneau d'administration", 
    prices: "Prix", 
    bonuses: "Bonus (montant)", 
    paypal: "PayPal", 
    saveSettings: "Enregistrer les paramètres", 
    createFree: "Créer un utilisateur gratuit et attribuer N cartes", 
    generate: "Générer des codes", 
    pending: "Demandes de bonus en attente", 
    usersCodes: "Utilisateurs et codes", 
    footer: "© BZM — démo (local uniquement)", 
    fullName: "Nom complet", 
    email: "Email", 
    passwordPH: "Mot de passe", 
    referral: "Code de parrainage (requis pour acheter)", 
    yourPrice: "Votre prix", 
    yourBonus: "Votre bonus"
  },
  de: { 
    login: "Anmelden", 
    createAccount: "Konto erstellen", 
    chooseCard: "Kartentyp auswählen", 
    simulatePay: "Zu PayPal weiterleiten", 
    userDashboard: "Benutzer-Dashboard", 
    yourCards: "Ihre Karten", 
    requestBonus: "Bonus anfordern", 
    logout: "Abmelden", 
    adminPanel: "Admin-Panel", 
    prices: "Preise", 
    bonuses: "Bonusse (Menge)", 
    paypal: "PayPal", 
    saveSettings: "Einstellungen speichern", 
    createFree: "Kostenlosen Benutzer erstellen und N Karten zuweisen", 
    generate: "Codes generieren", 
    pending: "Ausstehende Bonusanfragen", 
    usersCodes: "Benutzer & Codes", 
    footer: "© BZM — Demo (nur lokal)", 
    fullName: "Vollständiger Name", 
    email: "Email", 
    passwordPH: "Passwort", 
    referral: "Referral-Code (erforderlich zum Kauf)", 
    yourPrice: "Ihr Preis", 
    yourBonus: "Ihr Bonus"
  },
  // يمكن إضافة المزيد من اللغات هنا
};

let CURRENT_LANG = 'en'; // Default language is English

document.getElementById("lang-select").addEventListener("change", (event) => {
  CURRENT_LANG = event.target.value;
  updateText();
});

function updateText() {
  const translation = TRANSLATIONS[CURRENT_LANG];
  document.getElementById("txt-login").textContent = translation.login;
  document.getElementById("txt-create").textContent = translation.createAccount;
  document.getElementById("txt-choose").textContent = translation.chooseCard;
  document.getElementById("txt-user-dashboard").textContent = translation.userDashboard;
  document.getElementById("txt-your-cards").textContent = translation.yourCards;
  document.getElementById("txt-refcode").textContent = translation.referral;
  document.getElementById("txt-prices").textContent = translation.prices;
  document.getElementById("txt-bonuses").textContent = translation.bonuses;
  document.getElementById("txt-save-settings").textContent = translation.saveSettings;
  document.getElementById("txt-footer").textContent = translation.footer;
  // Update other text elements as necessary
}
