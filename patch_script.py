import re

with open('script.js', 'r') as f:
    content = f.read()

en_adds = """    pGender: "Select gender", pCategory: "Select category", pState: "Select state",
    pOccupation: "Select occupation", pMarital: "Select status", pDisability: "Select option", pBpl: "Select option",
    oStAP: "Andhra Pradesh", oStAR: "Arunachal Pradesh", oStAS: "Assam", oStBR: "Bihar",
    oStCG: "Chhattisgarh", oStGA: "Goa", oStGJ: "Gujarat", oStHR: "Haryana", oStHP: "Himachal Pradesh",
    oStJH: "Jharkhand", oStKA: "Karnataka", oStKL: "Kerala", oStMP: "Madhya Pradesh", oStMH: "Maharashtra",
    oStMN: "Manipur", oStML: "Meghalaya", oStMZ: "Mizoram", oStNL: "Nagaland", oStOR: "Odisha",
    oStPB: "Punjab", oStRJ: "Rajasthan", oStSK: "Sikkim", oStTN: "Tamil Nadu", oStTG: "Telangana",
    oStTR: "Tripura", oStUP: "Uttar Pradesh", oStUT: "Uttarakhand", oStWB: "West Bengal",
    oStAN: "Andaman & Nicobar Islands", oStCH: "Chandigarh", oStDN: "Dadra & Nagar Haveli and Daman & Diu",
    oStDL: "Delhi", oStJK: "Jammu & Kashmir", oStLA: "Ladakh", oStLD: "Lakshadweep", oStPY: "Puducherry",
"""

hi_adds = """    pGender: "लिंग चुनें", pCategory: "वर्ग चुनें", pState: "राज्य चुनें",
    pOccupation: "व्यवसाय चुनें", pMarital: "स्थिति चुनें", pDisability: "विकल्प चुनें", pBpl: "विकल्प चुनें",
    oStAP: "आंध्र प्रदेश", oStAR: "अरुणाचल प्रदेश", oStAS: "असम", oStBR: "बिहार",
    oStCG: "छत्तीसगढ़", oStGA: "गोवा", oStGJ: "गुजरात", oStHR: "हरियाणा", oStHP: "हिमाचल प्रदेश",
    oStJH: "झारखंड", oStKA: "कर्नाटक", oStKL: "केरल", oStMP: "मध्य प्रदेश", oStMH: "महाराष्ट्र",
    oStMN: "मणिपुर", oStML: "मेघालय", oStMZ: "मिजोरम", oStNL: "नागालैंड", oStOR: "ओडिसा",
    oStPB: "पंजाब", oStRJ: "राजस्थान", oStSK: "सिक्किम", oStTN: "तमिलनाडु", oStTG: "तेलंगाना",
    oStTR: "त्रिपुरा", oStUP: "उत्तर प्रदेश", oStUT: "उत्तराखंड", oStWB: "पश्चिम बंगाल",
    oStAN: "अंडमान और निकोबार द्वीप समूह", oStCH: "चंडीगढ़", oStDN: "दादरा और नगर हवेली तथा दमन और दीव",
    oStDL: "दिल्ली", oStJK: "जम्मू और कश्मीर", oStLA: "लद्दाख", oStLD: "लक्षद्वीप", oStPY: "पुडुचेरी",
"""

id_adds = """'pGender', 'pCategory', 'pState', 'pOccupation', 'pMarital', 'pDisability', 'pBpl',
    'oStAP', 'oStAR', 'oStAS', 'oStBR', 'oStCG', 'oStGA', 'oStGJ', 'oStHR', 'oStHP',
    'oStJH', 'oStKA', 'oStKL', 'oStMP', 'oStMH', 'oStMN', 'oStML', 'oStMZ', 'oStNL', 'oStOR',
    'oStPB', 'oStRJ', 'oStSK', 'oStTN', 'oStTG', 'oStTR', 'oStUP', 'oStUT', 'oStWB',
    'oStAN', 'oStCH', 'oStDN', 'oStDL', 'oStJK', 'oStLA', 'oStLD', 'oStPY', """

content = content.replace('en: {\n', 'en: {\n' + en_adds)
content = content.replace('hi: {\n', 'hi: {\n' + hi_adds)
content = content.replace("const ids = ['heroTag',", "const ids = [\n    " + id_adds + "'heroTag',")

with open('script.js', 'w') as f:
    f.write(content)
