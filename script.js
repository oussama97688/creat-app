
const prices = {
  mobile: 50,
  website: 35,
  game: 100,
  store: 90
};

const translations = {
  ar: {
    home:"الرئيسية",services:"الخدمات",portfolio:"أعمالنا",calculator:"الأثمنة",contact:"اتصل بنا",
    heroTitle:'فكرتك تستاهل<br>تولي <span>تطبيق!</span>',
    heroDesc:"نصايبو ليك تطبيقات ومواقع احترافية حسب اختيارك وبأثمنة مناسبة.",
    discover:"اكتشف خدماتنا",contactUs:"تواصل معنا",
    differentServices:"خدمات مختلفة",languages:"لغات",support:"التواصل",
    ourServices:"خدماتنا وأثمنتنا",chooseService:"اختار الخدمة المناسبة ليك",
    mobile:"تطبيق الهاتف",mobileDesc:"تصميم تطبيق احترافي حسب فكرتك.",
    website:"المواقع الإلكترونية",websiteDesc:"مواقع شخصية وتجارية احترافية.",
    game:"تطبيق الألعاب",gameDesc:"مشاريع وتطبيقات خاصة بالألعاب.",
    store:"تطبيق المتاجر",storeDesc:"متجر إلكتروني لمنتجاتك وخدماتك.",
    select:"اختار الخدمة",
    offerTitle:"عندك فكرة؟ بدا مشروعك اليوم!",
    offerDesc:"خدمات رقمية بأثمنة مناسبة وواضحة.",calculate:"احسب الثمن",
    ourWork:"نماذج من الأعمال",portfolioDesc:"أمثلة بصرية لأنواع المشاريع التي يمكن إنجازها.",
    portfolio1:"متجر إلكتروني",portfolio1Desc:"منتجات وتصميم وتسوق.",
    portfolio2:"منصة تعليمية",portfolio2Desc:"دروس وتعلم إلكتروني.",
    portfolio3:"مشروع ألعاب",portfolio3Desc:"تصميم ألعاب وواجهات.",
    demoNote:"هذه صور توضيحية للخدمات وليست بالضرورة مشاريع منفذة من طرفنا.",
    priceTitle:"حاسبة الأثمنة",priceDesc:"اختار الخدمة وشوف الثمن ديالها مباشرة.",
    serviceType:"نوع الخدمة",chooseOption:"اختار الخدمة",
    displayPrice:"الثمن المعلن",
    extraNote:"الثمن للخدمة الأساسية، وقد يتغير حسب الخصائص الإضافية.",
    orderNow:"اطلب الآن",
    howTitle:"كيفاش كنخدمو؟",
    step1:"شرح الفكرة",step1Desc:"كتشرح لينا المشروع ديالك.",
    step2:"الاتفاق",step2Desc:"كنحددو التفاصيل والثمن.",
    step3:"التصميم والبرمجة",step3Desc:"كنخدمو على المشروع.",
    step4:"تسليم المشروع",step4Desc:"كتستلم المشروع المتفق عليه.",
    whyTitle:"علاش تختار OUSSAMA CREAT؟",
    why1:"تصميم جذاب",why1Desc:"واجهة منظمة وعصرية.",
    why2:"أثمنة واضحة",why2Desc:"الثمن معروف قبل الاتفاق.",
    why3:"تواصل مباشر",why3Desc:"نتفاهمو على مشروعك.",
    why4:"حسب الطلب",why4Desc:"حسب الخصائص اللي محتاج.",
    reviewsTitle:"آراء الزبناء",reviewsComing:"آراء العملاء قريباً",
    reviewsDesc:"يمكن إضافة تقييمات حقيقية بعد إنجاز المشاريع.",
    faqTitle:"أسئلة شائعة",
    q1:"كيفاش نطلب تطبيق؟",a1:"اختار الخدمة وعمر الاستمارة وصيفط الطلب عبر واتساب.",
    q2:"واش الأثمنة ثابتة؟",a2:"هذه أثمنة الخدمات الأساسية، والخصائص الإضافية يتم الاتفاق عليها.",
    q3:"شنو طرق الأداء؟",a3:"Orange Money أو Cash حسب الاتفاق.",
    q4:"شحال كتحتاج الخدمة؟",a4:"المدة كتختلف حسب حجم المشروع والخصائص المطلوبة.",
    orderTitle:"اطلب مشروعك الآن ❤️",orderDesc:"عمر المعلومات وصيفط الطلب مباشرة لواتساب.",
    nameLabel:"الاسم الكامل",phoneLabel:"رقم الهاتف",
    projectLabel:"اسم المشروع",detailsLabel:"شرح الفكرة ديالك",
    paymentLabel:"طريقة الأداء",paymentNote:"الأداء بعد الاتفاق وتأكيد تفاصيل المشروع.",
    send:"📲 إرسال الطلب عبر واتساب",
    contactTitle:"عندك فكرة؟ تواصل معنا!",contactDesc:"مرحبا بجميع المشاريع والأفكار.",
    footer:"نحوّل أفكارك إلى مشاريع رقمية ❤️"
  },

  fr: {
    home:"Accueil",services:"Services",portfolio:"Portfolio",calculator:"Tarifs",contact:"Contact",
    heroTitle:'Votre idée mérite<br>une <span>application !</span>',
    heroDesc:"Nous créons des applications et des sites web selon vos besoins.",
    discover:"Découvrir nos services",contactUs:"Nous contacter",
    differentServices:"Services",languages:"Langues",support:"Contact",
    ourServices:"Nos services et tarifs",chooseService:"Choisissez votre service",
    mobile:"Application mobile",mobileDesc:"Application professionnelle selon votre idée.",
    website:"Sites web",websiteDesc:"Sites personnels et commerciaux.",
    game:"Application de jeux",gameDesc:"Projets et applications de jeux.",
    store:"Application boutique",storeDesc:"Boutique en ligne pour vos produits.",
    select:"Choisir le service",
    offerTitle:"Une idée ? Lancez votre projet !",
    offerDesc:"Des services numériques à des prix clairs.",calculate:"Calculer le prix",
    ourWork:"Exemples de projets",portfolioDesc:"Exemples visuels des projets possibles.",
    portfolio1:"Boutique en ligne",portfolio1Desc:"Produits et shopping.",
    portfolio2:"Plateforme éducative",portfolio2Desc:"Cours et apprentissage.",
    portfolio3:"Projet gaming",portfolio3Desc:"Design de jeux.",
    demoNote:"Images illustratives, pas nécessairement des projets réalisés par notre équipe.",
    priceTitle:"Calculateur de prix",priceDesc:"Choisissez un service pour voir son prix.",
    serviceType:"Type de service",chooseOption:"Choisir un service",
    displayPrice:"Prix affiché",
    extraNote:"Prix du service de base. Les options supplémentaires peuvent modifier le coût.",
    orderNow:"Commander",howTitle:"Comment travaillons-nous ?",
    step1:"Votre idée",step1Desc:"Expliquez votre projet.",
    step2:"Accord",step2Desc:"Définissons les détails et le prix.",
    step3:"Création",step3Desc:"Nous réalisons votre projet.",
    step4:"Livraison",step4Desc:"Recevez le projet convenu.",
    whyTitle:"Pourquoi choisir OUSSAMA CREAT ?",
    why1:"Beau design",why1Desc:"Interface moderne.",
    why2:"Prix clairs",why2Desc:"Prix annoncé à l'avance.",
    why3:"Contact direct",why3Desc:"Discutons de votre projet.",
    why4:"Sur mesure",why4Desc:"Selon vos besoins.",
    reviewsTitle:"Avis clients",reviewsComing:"Avis bientôt disponibles",
    reviewsDesc:"Les vrais avis pourront être ajoutés après les projets.",
    faqTitle:"Questions fréquentes",
    q1:"Comment commander ?",a1:"Choisissez un service et envoyez le formulaire par WhatsApp.",
    q2:"Les prix sont-ils fixes ?",a2:"Les prix concernent les services de base. Les options sont convenues séparément.",
    q3:"Quels moyens de paiement ?",a3:"Orange Money ou espèces, selon accord.",
    q4:"Combien de temps ?",a4:"Cela dépend du projet et des fonctionnalités.",
    orderTitle:"Commandez votre projet ❤️",orderDesc:"Remplissez les informations et envoyez votre demande.",
    nameLabel:"Nom complet",phoneLabel:"Téléphone",
    projectLabel:"Nom du projet",detailsLabel:"Description de votre idée",
    paymentLabel:"Moyen de paiement",paymentNote:"Paiement après accord et confirmation du projet.",
    send:"📲 Envoyer via WhatsApp",
    contactTitle:"Une idée ? Contactez-nous !",contactDesc:"Bienvenue à tous vos projets.",
    footer:"Nous transformons vos idées en projets numériques ❤️"
  },

  en: {
    home:"Home",services:"Services",portfolio:"Portfolio",calculator:"Prices",contact:"Contact",
    heroTitle:'Your idea deserves<br>an <span>app!</span>',
    heroDesc:"We create professional apps and websites based on your ideas.",
    discover:"Explore services",contactUs:"Contact us",
    differentServices:"Services",languages:"Languages",support:"Contact",
    ourServices:"Our services and prices",chooseService:"Choose your service",
    mobile:"Mobile application",mobileDesc:"A professional app based on your idea.",
    website:"Websites",websiteDesc:"Personal and business websites.",
    game:"Gaming application",gameDesc:"Gaming projects and applications.",
    store:"Online store app",storeDesc:"An online store for your products.",
    select:"Choose service",
    offerTitle:"Have an idea? Start your project today!",
    offerDesc:"Digital services at clear and affordable prices.",calculate:"Calculate price",
    ourWork:"Project examples",portfolioDesc:"Visual examples of possible projects.",
    portfolio1:"Online store",portfolio1Desc:"Products and shopping.",
    portfolio2:"Education platform",portfolio2Desc:"Lessons and online learning.",
    portfolio3:"Gaming project",portfolio3Desc:"Game and interface design.",
    demoNote:"These are illustrative images, not necessarily completed projects by our team.",
    priceTitle:"Price calculator",priceDesc:"Choose a service to see its price.",
    serviceType:"Service type",chooseOption:"Choose a service",
    displayPrice:"Listed price",
    extraNote:"Base service price. Additional features may change the cost.",
    orderNow:"Order now",howTitle:"How we work",
    step1:"Your idea",step1Desc:"Tell us about your project.",
    step2:"Agreement",step2Desc:"Confirm details and price.",
    step3:"Creation",step3Desc:"We work on your project.",
    step4:"Delivery",step4Desc:"Receive the agreed project.",
    whyTitle:"Why choose OUSSAMA CREAT?",
    why1:"Great design",why1Desc:"Modern interface.",
    why2:"Clear prices",why2Desc:"Know the price beforehand.",
    why3:"Direct contact",why3Desc:"Discuss your project with us.",
    why4:"Custom work",why4Desc:"Based on your needs.",
    reviewsTitle:"Customer reviews",reviewsComing:"Reviews coming soon",
    reviewsDesc:"Real reviews can be added after projects are completed.",
    faqTitle:"Frequently asked questions",
    q1:"How do I order?",a1:"Choose a service and send the form through WhatsApp.",
    q2:"Are prices fixed?",a2:"These are base prices. Additional features are agreed separately.",
    q3:"What payment methods?",a3:"Orange Money or Cash, by agreement.",
    q4:"How long does it take?",a4:"Timing depends on the project and its features.",
    orderTitle:"Order your project ❤️",orderDesc:"Fill in the information and send your request.",
    nameLabel:"Full name",phoneLabel:"Phone number",
    projectLabel:"Project name",detailsLabel:"Describe your idea",
    paymentLabel:"Payment method",paymentNote:"Payment after agreement and project confirmation.",
    send:"📲 Send order via WhatsApp",
    contactTitle:"Have an idea? Contact us!",contactDesc:"All projects and ideas are welcome.",
    footer:"Turning your ideas into digital projects ❤️"
  }
};

const serviceNames = {
  ar: {
    mobile:"تطبيق الهاتف",
    website:"المواقع الإلكترونية",
    game:"تطبيق الألعاب",
    store:"تطبيق المتاجر"
  },
  fr: {
    mobile:"Application mobile",
    website:"Sites web",
    game:"Application de jeux",
    store:"Application boutique"
  },
  en: {
    mobile:"Mobile application",
    website:"Websites",
    game:"Gaming application",
    store:"Online store application"
  }
};

let currentLanguage = "ar";

function fillSelect(select) {
  const oldValue = select.value;
  const dict = translations[currentLanguage];

  select.innerHTML = "";

  const first = document.createElement("option");
  first.value = "";
  first.textContent = dict.chooseOption;
  select.appendChild(first);

  Object.keys(prices).forEach(key => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent =
      serviceNames[currentLanguage][key] + " - " + prices[key] + " DH";
    select.appendChild(option);
  });

  select.value = oldValue;
}

function changeLanguage(lang) {
  currentLanguage = lang;
  const dict = translations[lang];

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-t]").forEach(element => {
    const key = element.dataset.t;
    if (dict[key]) element.innerHTML = dict[key];
  });

  fillSelect(document.getElementById("calcService"));
  fillSelect(document.getElementById("orderService"));

  updateCalculator();
  updateOrderPrice();
}

document.getElementById("language").addEventListener("change", event => {
  changeLanguage(event.target.value);
});

function updateCalculator() {
  const key = document.getElementById("calcService").value;
  document.getElementById("calcPrice").textContent =
    key ? prices[key] + " DH" : "0 DH";
}

function updateOrderPrice() {
  const key = document.getElementById("orderService").value;
  document.getElementById("orderPrice").textContent =
    key ? prices[key] + " DH" : "0 DH";
}

document.getElementById("calcService")
  .addEventListener("change", updateCalculator);

document.getElementById("orderService")
  .addEventListener("change", updateOrderPrice);

function chooseService(key) {
  document.getElementById("orderService").value = key;
  updateOrderPrice();

  document.getElementById("order").scrollIntoView({
    behavior: "smooth"
  });
}

document.getElementById("orderForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const service = document.getElementById("orderService").value;
  const project = document.getElementById("projectName").value.trim();
  const details = document.getElementById("details").value.trim();

  const payment = document.querySelector(
    'input[name="payment"]:checked'
  );

  if (!name || !phone || !service || !details || !payment) {
    alert("المرجو إكمال المعلومات واختيار طريقة الأداء.");
    return;
  }

  const message = `
🔥 طلب جديد من OUSSAMA CREAT

👤 الاسم: ${name}
📞 هاتف الزبون: ${phone}

🛠️ الخدمة: ${serviceNames.ar[service]}
💰 الثمن المعلن: ${prices[service]} DH

🏷️ اسم المشروع: ${project || "غير محدد"}

📝 تفاصيل المشروع:
${details}

💳 طريقة الأداء: ${payment.value}

━━━━━━━━━━━━━━
❤️ OUSSAMA CREAT
`;

  const whatsappNumber = "212779583670";
  const url = "https://wa.me/" + whatsappNumber +
    "?text=" + encodeURIComponent(message);

  window.open(url, "_blank");
});

// تشغيل الموقع باللغة العربية
fillSelect(document.getElementById("calcService"));
fillSelect(document.getElementById("orderService"));
updateCalculator();
updateOrderPrice();
