// ─── LANGUAGE SUPPORT ───────────────────────────────────────────────
let currentLang = 'en';

const translations = {
  en: {
    pGender: "Select gender", pCategory: "Select category", pState: "Select state",
    pOccupation: "Select occupation", pMarital: "Select status", pDisability: "Select option", pBpl: "Select option",
    oStAP: "Andhra Pradesh", oStAR: "Arunachal Pradesh", oStAS: "Assam", oStBR: "Bihar",
    oStCG: "Chhattisgarh", oStGA: "Goa", oStGJ: "Gujarat", oStHR: "Haryana", oStHP: "Himachal Pradesh",
    oStJH: "Jharkhand", oStKA: "Karnataka", oStKL: "Kerala", oStMP: "Madhya Pradesh", oStMH: "Maharashtra",
    oStMN: "Manipur", oStML: "Meghalaya", oStMZ: "Mizoram", oStNL: "Nagaland", oStOR: "Odisha",
    oStPB: "Punjab", oStRJ: "Rajasthan", oStSK: "Sikkim", oStTN: "Tamil Nadu", oStTG: "Telangana",
    oStTR: "Tripura", oStUP: "Uttar Pradesh", oStUT: "Uttarakhand", oStWB: "West Bengal",
    oStAN: "Andaman & Nicobar Islands", oStCH: "Chandigarh", oStDN: "Dadra & Nagar Haveli and Daman & Diu",
    oStDL: "Delhi", oStJK: "Jammu & Kashmir", oStLA: "Ladakh", oStLD: "Lakshadweep", oStPY: "Puducherry",
    heroTag: "Find Your Entitlements",
    heroTitle: `Which government schemes<br>are <span class="accent">you eligible for?</span>`,
    heroSub: "Answer 10 simple questions. We'll match you with central government schemes you may be missing out on.",
    lAge: "Age", lIncome: "Annual Family Income (₹)", lGender: "Gender",
    lCategory: "Category", lState: "State", lOccupation: "Occupation",
    lMarital: "Marital Status", oMarital1: "Single", oMarital2: "Married", oMarital3: "Widowed", oMarital4: "Divorced",
    lDisability: "Differently Abled (Disability)", oDisYes: "Yes", oDisNo: "No",
    lBpl: "BPL Card Holder", oBplYes: "Yes", oBplNo: "No",
    lChildren: "Do you have children under 10 years old?",
    oMale: "Male", oFemale: "Female",
    oCat1: "General", oCat2: "OBC", oCat3: "SC", oCat4: "ST",
    oOcc1: "Farmer", oOcc2: "Student", oOcc3: "Daily Wage Worker",
    oOcc4: "Employed (Govt/Private)", oOcc5: "Self Employed", oOcc6: "Unemployed",
    rYesLabel: "Yes", rNoLabel: "No",
    btnText: "Check My Eligibility",
    langBtn: "हिंदी",
    footerText: "Data sourced from official Government of India portals. This tool is for informational purposes only.",
    resultsCount: "SCHEMES MATCHED",
    resultsTitle: (n) => `You qualify for <span class="highlight">${n} scheme${n > 1 ? 's' : ''}</span>`,
    applyNow: "Apply Now ↗",
    emptyTitle: "No schemes matched",
    emptySub: "Try adjusting your inputs. Some schemes have very specific eligibility. You can also visit myschemesofgoi.in for a complete list.",
    errorMsg: "Please fill in all fields before checking.",
    benefitLabel: "Benefit",
  },
  hi: {
    pGender: "लिंग चुनें", pCategory: "वर्ग चुनें", pState: "राज्य चुनें",
    pOccupation: "व्यवसाय चुनें", pMarital: "स्थिति चुनें", pDisability: "विकल्प चुनें", pBpl: "विकल्प चुनें",
    oStAP: "आंध्र प्रदेश", oStAR: "अरुणाचल प्रदेश", oStAS: "असम", oStBR: "बिहार",
    oStCG: "छत्तीसगढ़", oStGA: "गोवा", oStGJ: "गुजरात", oStHR: "हरियाणा", oStHP: "हिमाचल प्रदेश",
    oStJH: "झारखंड", oStKA: "कर्नाटक", oStKL: "केरल", oStMP: "मध्य प्रदेश", oStMH: "महाराष्ट्र",
    oStMN: "मणिपुर", oStML: "मेघालय", oStMZ: "मिजोरम", oStNL: "नागालैंड", oStOR: "ओडिसा",
    oStPB: "पंजाब", oStRJ: "राजस्थान", oStSK: "सिक्किम", oStTN: "तमिलनाडु", oStTG: "तेलंगाना",
    oStTR: "त्रिपुरा", oStUP: "उत्तर प्रदेश", oStUT: "उत्तराखंड", oStWB: "पश्चिम बंगाल",
    oStAN: "अंडमान और निकोबार द्वीप समूह", oStCH: "चंडीगढ़", oStDN: "दादरा और नगर हवेली तथा दमन और दीव",
    oStDL: "दिल्ली", oStJK: "जम्मू और कश्मीर", oStLA: "लद्दाख", oStLD: "लक्षद्वीप", oStPY: "पुडुचेरी",
    heroTag: "अपने अधिकार जानें",
    heroTitle: `कौन सी सरकारी योजनाएं<br><span class="accent">आपके लिए हैं?</span>`,
    heroSub: "10 सवालों के जवाब दें। हम आपको उन योजनाओं से जोड़ेंगे जिनके आप हकदार हैं।",
    lAge: "आयु", lIncome: "वार्षिक पारिवारिक आय (₹)", lGender: "लिंग",
    lCategory: "वर्ग", lState: "राज्य", lOccupation: "व्यवसाय",
    lMarital: "वैवाहिक स्थिति", oMarital1: "अविवाहित", oMarital2: "विवाहित", oMarital3: "विधवा/विधुर", oMarital4: "तलाकशुदा",
    lDisability: "दिव्यांग (विकलांगता)", oDisYes: "हाँ", oDisNo: "नहीं",
    lBpl: "बीपीएल कार्ड धारक", oBplYes: "हाँ", oBplNo: "नहीं",
    lChildren: "क्या आपके 10 वर्ष से कम उम्र के बच्चे हैं?",
    oMale: "पुरुष", oFemale: "महिला",
    oCat1: "सामान्य", oCat2: "ओबीसी", oCat3: "अनुसूचित जाति", oCat4: "अनुसूचित जनजाति",
    oOcc1: "किसान", oOcc2: "छात्र", oOcc3: "दिहाड़ी मजदूर",
    oOcc4: "नौकरीपेशा", oOcc5: "स्व-रोजगार", oOcc6: "बेरोजगार",
    rYesLabel: "हाँ", rNoLabel: "नहीं",
    btnText: "पात्रता जाँचें",
    langBtn: "English",
    footerText: "डेटा भारत सरकार के आधिकारिक पोर्टल से लिया गया है। यह उपकरण केवल सूचनात्मक है।",
    resultsCount: "योजनाएं मिलीं",
    resultsTitle: (n) => `आप <span class="highlight">${n} योजना${n > 1 ? 'ओं' : ''}</span> के पात्र हैं`,
    applyNow: "आवेदन करें ↗",
    emptyTitle: "कोई योजना नहीं मिली",
    emptySub: "अपना विवरण जाँचें। आप myschemesofgoi.in पर पूरी सूची देख सकते हैं।",
    errorMsg: "कृपया सभी फ़ील्ड भरें।",
    benefitLabel: "लाभ",
  }
};

function toggleLang() {
  currentLang = currentLang === 'en' ? 'hi' : 'en';
  applyTranslations();
  document.getElementById('results').innerHTML = '';
}

function applyTranslations() {
  const t = translations[currentLang];
  const ids = [
    'pGender', 'pCategory', 'pState', 'pOccupation', 'pMarital', 'pDisability', 'pBpl',
    'oStAP', 'oStAR', 'oStAS', 'oStBR', 'oStCG', 'oStGA', 'oStGJ', 'oStHR', 'oStHP',
    'oStJH', 'oStKA', 'oStKL', 'oStMP', 'oStMH', 'oStMN', 'oStML', 'oStMZ', 'oStNL', 'oStOR',
    'oStPB', 'oStRJ', 'oStSK', 'oStTN', 'oStTG', 'oStTR', 'oStUP', 'oStUT', 'oStWB',
    'oStAN', 'oStCH', 'oStDN', 'oStDL', 'oStJK', 'oStLA', 'oStLD', 'oStPY', 'heroTag', 'heroTitle', 'heroSub', 'lAge', 'lIncome', 'lGender', 'lCategory',
    'lState', 'lOccupation', 'lChildren', 'oMale', 'oFemale', 'oCat1', 'oCat2', 'oCat3', 'oCat4',
    'lMarital', 'oMarital1', 'oMarital2', 'oMarital3', 'oMarital4',
    'lDisability', 'oDisYes', 'oDisNo', 'lBpl', 'oBplYes', 'oBplNo',
    'oOcc1', 'oOcc2', 'oOcc3', 'oOcc4', 'oOcc5', 'oOcc6', 'rYesLabel', 'rNoLabel',
    'btnText', 'langBtn', 'footerText'];
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el && t[id] !== undefined) el.innerHTML = t[id];
  });
  // Fire event to notify dynamic elements (like dropdowns) to refresh
  document.dispatchEvent(new Event('translationsUpdated'));
}

// ─── SCHEMES DATABASE ─────────────────────────────────────────────────
const schemes = [
  {
    name: { en: "PM Kisan Samman Nidhi", hi: "पीएम किसान सम्मान निधि" },
    benefit: { en: "₹6,000/year in 3 installments directly to bank account", hi: "बैंक खाते में ₹6,000/वर्ष 3 किस्तों में" },
    category: "farmer",
    badgeClass: "badge-farmer",
    badgeText: { en: "Farmers", hi: "किसान" },
    applyAt: "pmkisan.gov.in",
    criteria: { en: "Small & marginal farmers", hi: "लघु और सीमांत किसान" },
    check: (d) => d.occupation === 'farmer' && d.income <= 600000
  },
  {
    name: { en: "Ayushman Bharat (PMJAY)", hi: "आयुष्मान भारत (पीएमजेएवाई)" },
    benefit: { en: "₹5 lakh/year health insurance cover per family", hi: "परिवार को ₹5 लाख/वर्ष स्वास्थ्य बीमा" },
    category: "health",
    badgeClass: "badge-health",
    badgeText: { en: "Health", hi: "स्वास्थ्य" },
    applyAt: "pmjay.gov.in",
    criteria: { en: "BPL families, income ≤ ₹1L", hi: "बीपीएल परिवार, आय ≤ ₹1 लाख" },
    check: (d) => d.bpl === 'yes' || d.income <= 100000
  },
  {
    name: { en: "PM Awas Yojana (Urban/Rural)", hi: "पीएम आवास योजना" },
    benefit: { en: "Subsidy of ₹1.2L–2.5L for construction/purchase of home", hi: "घर बनाने/खरीदने पर ₹1.2–2.5 लाख की सब्सिडी" },
    category: "housing",
    badgeClass: "badge-housing",
    badgeText: { en: "Housing", hi: "आवास" },
    applyAt: "pmaymis.gov.in",
    criteria: { en: "No pucca house, income ≤ ₹3L", hi: "कोई पक्का घर नहीं, आय ≤ ₹3 लाख" },
    check: (d) => d.income <= 300000
  },
  {
    name: { en: "Sukanya Samriddhi Yojana", hi: "सुकन्या समृद्धि योजना" },
    benefit: { en: "8.2% interest rate savings scheme for girl child's future", hi: "बेटी के भविष्य के लिए 8.2% ब्याज दर बचत योजना" },
    category: "women",
    badgeClass: "badge-women",
    badgeText: { en: "Women & Girls", hi: "महिला एवं बालिका" },
    applyAt: "Post Office or any nationalized bank",
    criteria: { en: "Girl child ≤ 10 yrs", hi: "10 वर्ष से कम आयु की बेटी" },
    check: (d) => d.hasYoungChild && d.gender === 'female'
  },
  {
    name: { en: "Beti Bachao Beti Padhao", hi: "बेटी बचाओ बेटी पढ़ाओ" },
    benefit: { en: "Education support and welfare programs for girl child", hi: "बालिकाओं के लिए शिक्षा सहायता एवं कल्याण कार्यक्रम" },
    category: "women",
    badgeClass: "badge-women",
    badgeText: { en: "Women & Girls", hi: "महिला एवं बालिका" },
    applyAt: "wcd.nic.in",
    criteria: { en: "Families with girl child", hi: "बालिका वाले परिवार" },
    check: (d) => d.hasYoungChild
  },
  {
    name: { en: "National Scholarship Portal (NSP)", hi: "राष्ट्रीय छात्रवृत्ति पोर्टल (NSP)" },
    benefit: { en: "₹10,000–25,000/year for students in professional courses", hi: "व्यावसायिक पाठ्यक्रम में ₹10,000–25,000/वर्ष छात्रवृत्ति" },
    category: "student",
    badgeClass: "badge-student",
    badgeText: { en: "Education", hi: "शिक्षा" },
    applyAt: "scholarships.gov.in",
    criteria: { en: "Age 18–25, student, income ≤ ₹6L", hi: "आयु 18–25, छात्र, आय ≤ ₹6 लाख" },
    check: (d) => d.age >= 18 && d.age <= 25 && d.occupation === 'student' && d.income <= 600000
  },
  {
    name: { en: "PM Scholarship for Central Armed Police Forces", hi: "केंद्रीय सशस्त्र बलों के लिए पीएम छात्रवृत्ति" },
    benefit: { en: "₹3,000/month for boys, ₹3,600/month for girls", hi: "लड़कों को ₹3,000/माह, लड़कियों को ₹3,600/माह" },
    category: "student",
    badgeClass: "badge-student",
    badgeText: { en: "Education", hi: "शिक्षा" },
    applyAt: "ksb.gov.in",
    criteria: { en: "Student, age ≤ 25, min 60% in 12th", hi: "छात्र, आयु ≤ 25, 12वीं में न्यूनतम 60%" },
    check: (d) => d.occupation === 'student' && d.age >= 18 && d.age <= 25
  },
  {
    name: { en: "PM Jan Dhan Yojana", hi: "पीएम जन धन योजना" },
    benefit: { en: "Free bank account + ₹2L accident insurance + ₹30K life cover", hi: "निःशुल्क बैंक खाता + ₹2 लाख दुर्घटना बीमा + ₹30K जीवन बीमा" },
    category: "financial",
    badgeClass: "badge-central",
    badgeText: { en: "Financial", hi: "वित्तीय" },
    applyAt: "pmjdy.gov.in",
    criteria: { en: "Any unbanked citizen", hi: "कोई भी बिना बैंक खाते वाला नागरिक" },
    check: (d) => d.income <= 250000
  },
  {
    name: { en: "PM Ujjwala Yojana", hi: "पीएम उज्ज्वला योजना" },
    benefit: { en: "Free LPG gas connection + first cylinder free", hi: "मुफ्त LPG गैस कनेक्शन + पहला सिलेंडर मुफ्त" },
    category: "women",
    badgeClass: "badge-women",
    badgeText: { en: "Women", hi: "महिला" },
    applyAt: "pmuy.gov.in",
    criteria: { en: "BPL women, income ≤ ₹1.5L", hi: "बीपीएल महिला, आय ≤ ₹1.5 लाख" },
    check: (d) => d.gender === 'female' && (d.bpl === 'yes' || d.income <= 150000)
  },
  {
    name: { en: "eShram Card (Unorganised Workers)", hi: "ई-श्रम कार्ड (असंगठित मजदूर)" },
    benefit: { en: "₹2L accident insurance + access to welfare schemes", hi: "₹2 लाख दुर्घटना बीमा + कल्याण योजनाओं तक पहुंच" },
    category: "labor",
    badgeClass: "badge-labor",
    badgeText: { en: "Labour", hi: "श्रम" },
    applyAt: "eshram.gov.in",
    criteria: { en: "Daily wage / unorganised worker, age 16–59", hi: "दिहाड़ी/असंगठित मजदूर, आयु 16–59" },
    check: (d) => (d.occupation === 'daily_wage' || d.occupation === 'self_employed') && d.age >= 16 && d.age <= 59
  },
  {
    name: { en: "PM Fasal Bima Yojana", hi: "पीएम फसल बीमा योजना" },
    benefit: { en: "Crop insurance against natural disasters at low premium", hi: "कम प्रीमियम पर प्राकृतिक आपदा से फसल बीमा" },
    category: "farmer",
    badgeClass: "badge-farmer",
    badgeText: { en: "Farmers", hi: "किसान" },
    applyAt: "pmfby.gov.in",
    criteria: { en: "All farmers with crop loan or otherwise", hi: "सभी किसान" },
    check: (d) => d.occupation === 'farmer'
  },
  {
    name: { en: "Atal Pension Yojana (APY)", hi: "अटल पेंशन योजना (APY)" },
    benefit: { en: "Guaranteed pension of ₹1,000–₹5,000/month after age 60", hi: "60 वर्ष के बाद ₹1,000–₹5,000/माह गारंटीड पेंशन" },
    category: "financial",
    badgeClass: "badge-central",
    badgeText: { en: "Pension", hi: "पेंशन" },
    applyAt: "enps.nsdl.com or any bank",
    criteria: { en: "Age 18–40, unorganised sector", hi: "आयु 18–40, असंगठित क्षेत्र" },
    check: (d) => d.age >= 18 && d.age <= 40 && (d.occupation === 'daily_wage' || d.occupation === 'self_employed' || d.occupation === 'unemployed')
  },
  {
    name: { en: "Indira Gandhi National Widow Pension Scheme", hi: "इंदिरा गांधी राष्ट्रीय विधवा पेंशन योजना" },
    benefit: { en: "Monthly pension of ₹300-₹500 for life", hi: "जीवन भर के लिए ₹300-₹500 प्रति माह पेंशन" },
    category: "women",
    badgeClass: "badge-central",
    badgeText: { en: "Pension", hi: "पेंशन" },
    applyAt: "nsap.nic.in",
    criteria: { en: "Widowed women, BPL category, age 40+", hi: "विधवा महिला, बीपीएल श्रेणी, आयु 40+" },
    check: (d) => d.marital === 'widowed' && d.gender === 'female' && d.age >= 40 && (d.bpl === 'yes' || d.income <= 150000)
  },
  {
    name: { en: "Niramaya Health Insurance Scheme", hi: "निरामय स्वास्थ्य बीमा योजना" },
    benefit: { en: "Health insurance cover up to ₹1.0 Lakh", hi: "₹1.0 लाख तक का स्वास्थ्य बीमा कवर" },
    category: "health",
    badgeClass: "badge-health",
    badgeText: { en: "Health", hi: "स्वास्थ्य" },
    applyAt: "thenationaltrust.gov.in",
    criteria: { en: "Differently abled individuals", hi: "दिव्यांग व्यक्ति" },
    check: (d) => d.disability === 'yes'
  }
];

// ─── MAIN LOGIC ───────────────────────────────────────────────────────
function checkEligibility() {
  const t = translations[currentLang];
  const errorEl = document.getElementById('errorMsg');

  const age = parseInt(document.getElementById('age').value);
  const income = parseInt(document.getElementById('income').value);
  const gender = document.getElementById('gender').value;
  const category = document.getElementById('category').value;
  const state = document.getElementById('state').value;
  const occupation = document.getElementById('occupation').value;
  const marital = document.getElementById('marital').value;
  const disability = document.getElementById('disability').value;
  const bpl = document.getElementById('bpl').value;
  const hasYoungChild = document.querySelector('input[name="children"]:checked').value === 'yes';

  // Validation
  if (!age || isNaN(income) || !gender || !category || !state || !occupation || !marital || !disability || !bpl) {
    showError(t.errorMsg);
    return;
  }
  clearError();

  const userData = { age, income, gender, category, state, occupation, marital, disability, bpl, hasYoungChild };
  const matched = schemes.filter(s => s.check(userData));

  renderResults(matched, userData);
}

function renderResults(matched, userData) {
  const t = translations[currentLang];
  const resultsDiv = document.getElementById('results');

  if (matched.length === 0) {
    resultsDiv.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🔍</div>
        <div class="empty-title">${t.emptyTitle}</div>
        <div class="empty-sub">${t.emptySub}</div>
      </div>`;
    return;
  }

  const cards = matched.map((s, i) => `
    <div class="scheme-card" style="animation-delay: ${i * 0.07}s">
      <div class="scheme-top">
        <div class="scheme-name">${s.name[currentLang]}</div>
        <span class="scheme-badge ${s.badgeClass}">${s.badgeText[currentLang]}</span>
      </div>
      <div class="scheme-benefit">
        <span class="benefit-icon">✅</span>
        <div class="benefit-text">${s.benefit[currentLang]}</div>
      </div>
      <div class="scheme-meta">
        <span class="meta-tag">📋 ${s.criteria[currentLang]}</span>
        <a class="apply-link" href="https://${s.applyAt}" target="_blank" rel="noopener">${t.applyNow}</a>
      </div>
    </div>
  `).join('');

  resultsDiv.innerHTML = `
    <div class="results-header">
      <div class="results-count">${matched.length} ${t.resultsCount}</div>
      <div class="results-title">${t.resultsTitle(matched.length)}</div>
    </div>
    ${cards}
  `;

  resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function showError(msg) {
  let el = document.getElementById('errorMsg');
  if (!el) {
    el = document.createElement('div');
    el.id = 'errorMsg';
    el.className = 'error-msg';
    document.querySelector('.check-btn').before(el);
  }
  el.textContent = msg;
  el.classList.add('show');
}

function clearError() {
  const el = document.getElementById('errorMsg');
  if (el) el.classList.remove('show');
}
