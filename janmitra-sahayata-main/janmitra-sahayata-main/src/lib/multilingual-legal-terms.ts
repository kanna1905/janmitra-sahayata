export interface LegalTerm {
  english: string;
  hindi: string;
  bengali: string;
  telugu: string;
  marathi: string;
  tamil: string;
  gujarati: string;
  kannada: string;
  malayalam: string;
  punjabi: string;
  odia: string;
  assamese: string;
  category: string;
  description: string;
}

export const legalTerms: LegalTerm[] = [
  // LEGAL RIGHTS & PROCEDURES
  {
    english: "Fundamental Rights",
    hindi: "मौलिक अधिकार",
    bengali: "মৌলিক অধিকার",
    telugu: "ప్రాథమిక హక్కులు",
    marathi: "मूलभूत हक्क",
    tamil: "அடிப்படை உரிமைகள்",
    gujarati: "મૂળભૂત અધિકારો",
    kannada: "ಮೂಲಭೂತ ಹಕ್ಕುಗಳು",
    malayalam: "അടിസ്ഥാന അവകാശങ്ങൾ",
    punjabi: "ਮੂਲ ਅਧਿਕਾਰ",
    odia: "ମୌଳିକ ଅଧିକାର",
    assamese: "মৌলিক অধিকাৰ",
    category: "constitutional",
    description: "Basic rights guaranteed by the Indian Constitution"
  },
  {
    english: "First Information Report (FIR)",
    hindi: "प्रथम सूचना रिपोर्ट (एफआईआर)",
    bengali: "প্রথম তথ্য প্রতিবেদন (এফআইআর)",
    telugu: "మొదటి సమాచార నివేదిక (ఎఫ్.ఐ.ఆర్)",
    marathi: "प्रथम माहिती अहवाल (एफआयआर)",
    tamil: "முதல் தகவல் அறிக்கை (எஃப்ஐஆர்)",
    gujarati: "પ્રથમ માહિતી અહેવાલ (એફઆઈઆર)",
    kannada: "ಮೊದಲ ಮಾಹಿತಿ ವರದಿ (ಎಫ್.ಐ.ಆರ್)",
    malayalam: "ആദ്യ വിവര റിപ്പോർട്ട് (എഫ്.ഐ.ആർ)",
    punjabi: "ਪਹਿਲੀ ਜਾਣਕਾਰੀ ਰਿਪੋਰਟ (ਐਫ.ਆਈ.ਆਰ)",
    odia: "ପ୍ରଥମ ସୂଚନା ରିପୋର୍ଟ (ଏଫ୍.ଆଇ.ଆର୍)",
    assamese: "প্ৰথম তথ্য প্ৰতিবেদন (এফ.আই.আৰ)",
    category: "criminal",
    description: "First report of a cognizable offence to police"
  },
  {
    english: "Consumer Rights",
    hindi: "उपभोक्ता अधिकार",
    bengali: "ভোক্তা অধিকার",
    telugu: "వినియోగదారుల హక్కులు",
    marathi: "ग्राहक हक्क",
    tamil: "நுகர்வோர் உரிமைகள்",
    gujarati: "ગ્રાહક અધિકારો",
    kannada: "ಗ್ರಾಹಕ ಹಕ್ಕುಗಳು",
    malayalam: "ഉപഭോക്തൃ അവകാശങ്ങൾ",
    punjabi: "ਗ੍ਰਾਹਕ ਅਧਿਕਾਰ",
    odia: "ଗ୍ରାହକ ଅଧିକାର",
    assamese: "ভোক্তা অধিকাৰ",
    category: "consumer",
    description: "Rights of consumers under Consumer Protection Act"
  },
  {
    english: "Right to Information (RTI)",
    hindi: "सूचना का अधिकार (आरटीआई)",
    bengali: "তথ্যের অধিকার (আরটিআই)",
    telugu: "సమాచార హక్కు (ఆర్.టి.ఐ)",
    marathi: "माहितीचा अधिकार (आरटीआय)",
    tamil: "தகவல் உரிமை (ஆர்டிஐ)",
    gujarati: "માહિતીનો અધિકાર (આરટીઆઈ)",
    kannada: "ಮಾಹಿತಿಯ ಹಕ್ಕು (ಆರ್.ಟಿ.ಐ)",
    malayalam: "വിവരാവകാശം (ആർ.ടി.ഐ)",
    punjabi: "ਜਾਣਕਾਰੀ ਦਾ ਅਧਿਕਾਰ (ਆਰ.ਟੀ.ਆਈ)",
    odia: "ସୂଚନାର ଅଧିକାର (ଆର୍.ଟି.ଆଇ)",
    assamese: "তথ্যৰ অধিকাৰ (আৰ.টি.আই)",
    category: "transparency",
    description: "Right to seek information from public authorities"
  },
  {
    english: "Domestic Violence",
    hindi: "घरेलू हिंसा",
    bengali: "গার্হস্থ্য সহিংসতা",
    telugu: "గృహాంతర్గత హింస",
    marathi: "घरगुती हिंसा",
    tamil: "வீட்டு வன்முறை",
    gujarati: "ઘરેલુ હિંસા",
    kannada: "ಮನೆಗೆಲಸದ ಹಿಂಸೆ",
    malayalam: "ഗാർഹിക ഹിംസ",
    punjabi: "ਘਰੇਲੂ ਹਿੰਸਾ",
    odia: "ଘରୋଇ ହିଂସା",
    assamese: "পাৰিবাৰিক হিংসা",
    category: "women-rights",
    description: "Violence within domestic relationships"
  },
  {
    english: "Sexual Harassment",
    hindi: "यौन उत्पीड़न",
    bengali: "যৌন হয়রানি",
    telugu: "లైంగిక వేధింపు",
    marathi: "लैंगिक छळ",
    tamil: "பாலியல் துன்புறுத்தல்",
    gujarati: "લૈંગિક હેરાનગતી",
    kannada: "ಲೈಂಗಿಕ ಕಿರುಕುಳ",
    malayalam: "ലൈംഗിക പീഡനം",
    punjabi: "ਲਿੰਗਕ ਪਰੇਸ਼ਾਨੀ",
    odia: "ଲିଙ୍ଗିକ ଉତ୍ପୀଡ଼ନ",
    assamese: "যৌন হয়ৰাণি",
    category: "women-rights",
    description: "Unwelcome sexual advances or behavior"
  },
  {
    english: "Child Protection",
    hindi: "बाल संरक्षण",
    bengali: "শিশু সুরক্ষা",
    telugu: "బాలల రక్షణ",
    marathi: "बाल संरक्षण",
    tamil: "குழந்தை பாதுகாப்பு",
    gujarati: "બાળ સંરક્ષણ",
    kannada: "ಮಕ್ಕಳ ರಕ್ಷಣೆ",
    malayalam: "കുട്ടികളുടെ സംരക്ഷണം",
    punjabi: "ਬੱਚਿਆਂ ਦੀ ਸੁਰੱਖਿਆ",
    odia: "ଶିଶୁ ସୁରକ୍ଷା",
    assamese: "শিশু সুৰক্ষা",
    category: "child-rights",
    description: "Protection of children from abuse and exploitation"
  },
  {
    english: "Cyber Crime",
    hindi: "साइबर अपराध",
    bengali: "সাইবার অপরাধ",
    telugu: "సైబర్ నేరం",
    marathi: "सायबर गुन्हा",
    tamil: "சைபர் குற்றம்",
    gujarati: "સાઇબર ગુનો",
    kannada: "ಸೈಬರ್ ಅಪರಾಧ",
    malayalam: "സൈബർ കുറ്റകൃത്യം",
    punjabi: "ਸਾਈਬਰ ਅਪਰਾਧ",
    odia: "ସାଇବର ଅପରାଧ",
    assamese: "চাইবাৰ অপৰাধ",
    category: "cyber",
    description: "Crimes committed using computers or internet"
  },
  {
    english: "Property Dispute",
    hindi: "संपत्ति विवाद",
    bengali: "সম্পত্তি বিরোধ",
    telugu: "ఆస్తి వివాదం",
    marathi: "मालमत्ता विवाद",
    tamil: "சொத்து பிரச்சினை",
    gujarati: "મિલકત વિવાદ",
    kannada: "ಆಸ್ತಿ ವಿವಾದ",
    malayalam: "ആസ്തി വിവാദം",
    punjabi: "ਸੰਪਤੀ ਵਿਵਾਦ",
    odia: "ସମ୍ପତ୍ତି ବିବାଦ",
    assamese: "সম্পত্তি বিবাদ",
    category: "property",
    description: "Disputes related to property ownership or rights"
  },
  {
    english: "Labor Rights",
    hindi: "श्रमिक अधिकार",
    bengali: "শ্রমিক অধিকার",
    telugu: "కార్మికుల హక్కులు",
    marathi: "कामगार हक्क",
    tamil: "தொழிலாளர் உரிமைகள்",
    gujarati: "મજૂર અધિકારો",
    kannada: "ಕಾರ್ಮಿಕ ಹಕ್ಕುಗಳು",
    malayalam: "തൊഴിലാളി അവകാശങ്ങൾ",
    punjabi: "ਮਜ਼ਦੂਰ ਅਧਿਕਾਰ",
    odia: "ଶ୍ରମିକ ଅଧିକାର",
    assamese: "শ্ৰমিক অধিকাৰ",
    category: "labor",
    description: "Rights of workers and employees"
  },
  {
    english: "Environmental Rights",
    hindi: "पर्यावरणीय अधिकार",
    bengali: "পরিবেশগত অধিকার",
    telugu: "పర్యావరణ హక్కులు",
    marathi: "पर्यावरणीय हक्क",
    tamil: "சுற்றுச்சூழல் உரிமைகள்",
    gujarati: "પર્યાવરણીય અધિકારો",
    kannada: "ಪರಿಸರ ಹಕ್ಕುಗಳು",
    malayalam: "പരിസ്ഥിതി അവകാശങ്ങൾ",
    punjabi: "ਵਾਤਾਵਰਣ ਅਧਿਕਾਰ",
    odia: "ପରିବେଶ ଅଧିକାର",
    assamese: "পৰিৱেশগত অধিকাৰ",
    category: "environment",
    description: "Rights related to environmental protection"
  },
  {
    english: "Motor Vehicle Laws",
    hindi: "मोटर वाहन कानून",
    bengali: "মোটর যানবাহন আইন",
    telugu: "మోటార్ వాహన చట్టాలు",
    marathi: "मोटार वाहन कायदे",
    tamil: "மோட்டார் வாகன சட்டங்கள்",
    gujarati: "મોટર વાહન કાયદા",
    kannada: "ಮೋಟರ್ ವಾಹನ ಕಾನೂನುಗಳು",
    malayalam: "മോട്ടോർ വാഹന നിയമങ്ങൾ",
    punjabi: "ਮੋਟਰ ਵਾਹਨ ਕਾਨੂੰਨ",
    odia: "ମୋଟର ଯାନ ଆଇନ",
    assamese: "মটৰ যান আইন",
    category: "motor-vehicle",
    description: "Laws governing motor vehicles and traffic"
  },
  {
    english: "Legal Aid",
    hindi: "कानूनी सहायता",
    bengali: "আইনি সহায়তা",
    telugu: "చట్టపరమైన సహాయం",
    marathi: "कायदेशीर मदत",
    tamil: "சட்ட உதவி",
    gujarati: "કાનૂની સહાય",
    kannada: "ಕಾನೂನು ಸಹಾಯ",
    malayalam: "നിയമ സഹായം",
    punjabi: "ਕਾਨੂੰਨੀ ਸਹਾਇਤਾ",
    odia: "ଆଇନଗତ ସହାୟତା",
    assamese: "আইনী সহায়তা",
    category: "legal-assistance",
    description: "Free legal assistance for those who cannot afford it"
  },
  {
    english: "Human Rights",
    hindi: "मानव अधिकार",
    bengali: "মানবাধিকার",
    telugu: "మానవ హక్కులు",
    marathi: "मानवी हक्क",
    tamil: "மனித உரிமைகள்",
    gujarati: "માનવ અધિકારો",
    kannada: "ಮಾನವ ಹಕ್ಕುಗಳು",
    malayalam: "മാനവാവകാശങ്ങൾ",
    punjabi: "ਮਨੁੱਖੀ ਅਧਿਕਾਰ",
    odia: "ମାନବ ଅଧିକାର",
    assamese: "মানৱ অধিকাৰ",
    category: "human-rights",
    description: "Basic rights inherent to all human beings"
  },

  // CIVIC SERVICES
  {
    english: "Government Services",
    hindi: "सरकारी सेवाएं",
    bengali: "সরকারি সেবা",
    telugu: "ప్రభుత్వ సేవలు",
    marathi: "सरकारी सेवा",
    tamil: "அரசு சேவைகள்",
    gujarati: "સરકારી સેવાઓ",
    kannada: "ಸರ್ಕಾರಿ ಸೇವೆಗಳು",
    malayalam: "സർക്കാർ സേവനങ്ങൾ",
    punjabi: "ਸਰਕਾਰੀ ਸੇਵਾਵਾਂ",
    odia: "ସରକାରୀ ସେବା",
    assamese: "চৰকাৰী সেৱা",
    category: "government",
    description: "Services provided by government agencies"
  },
  {
    english: "Municipal Services",
    hindi: "नगरपालिका सेवाएं",
    bengali: "পৌরসভা সেবা",
    telugu: "మున్సిపాలిటీ సేవలు",
    marathi: "नगरपालिका सेवा",
    tamil: "நகராட்சி சேவைகள்",
    gujarati: "મ્યુનિસિપલ સેવાઓ",
    kannada: "ನಗರಸಭೆ ಸೇವೆಗಳು",
    malayalam: "മുനിസിപ്പൽ സേവനങ്ങൾ",
    punjabi: "ਮਿਊਨਿਸਿਪਲ ਸੇਵਾਵਾਂ",
    odia: "ନଗରପାଳିକା ସେବା",
    assamese: "নগৰপালিকা সেৱা",
    category: "municipal",
    description: "Services provided by municipal corporations"
  },
  {
    english: "Welfare Schemes",
    hindi: "कल्याण योजनाएं",
    bengali: "কল্যাণ প্রকল্প",
    telugu: "కళ్యాణ పథకాలు",
    marathi: "कल्याण योजना",
    tamil: "நலன்புரி திட்டங்கள்",
    gujarati: "કલ્યાણ યોજના",
    kannada: "ಕಲ್ಯಾಣ ಯೋಜನೆಗಳು",
    malayalam: "കല്യാണ പദ്ധതികൾ",
    punjabi: "ਕਲਿਆਣ ਯੋਜਨਾਵਾਂ",
    odia: "କଲ୍ୟାଣ ଯୋଜନା",
    assamese: "কল্যাণ প্ৰকল্প",
    category: "welfare",
    description: "Government schemes for citizen welfare"
  },
  {
    english: "Transparency Rights",
    hindi: "पारदर्शिता अधिकार",
    bengali: "স্বচ্ছতার অধিকার",
    telugu: "పారదర్శకత హక్కులు",
    marathi: "पारदर्शिता हक्क",
    tamil: "வெளிப்படைத்தன்மை உரிமைகள்",
    gujarati: "પારદર્શિતા અધિકારો",
    kannada: "ಪಾರದರ್ಶಕತೆ ಹಕ್ಕುಗಳು",
    malayalam: "പാരദർശിത അവകാശങ്ങൾ",
    punjabi: "ਪਾਰਦਰਸ਼ਤਾ ਅਧਿਕਾਰ",
    odia: "ପାରଦର୍ଶିତା ଅଧିକାର",
    assamese: "পাৰদৰ্শিতা অধিকাৰ",
    category: "transparency",
    description: "Rights to government transparency and accountability"
  }
];

export function getTermsByCategory(category: string): LegalTerm[] {
  return legalTerms.filter(term => term.category === category);
}

export function searchTerms(query: string, language: string = "english"): LegalTerm[] {
  const searchTerm = query.toLowerCase();
  return legalTerms.filter(term => {
    const field = term[language as keyof LegalTerm] as string;
    return field && field.toLowerCase().includes(searchTerm);
  });
}

export function getTermInLanguage(englishTerm: string, targetLanguage: string): string | null {
  const term = legalTerms.find(t => t.english.toLowerCase() === englishTerm.toLowerCase());
  if (!term) return null;
  
  const field = term[targetLanguage as keyof LegalTerm] as string;
  return field || null;
}

export function getAllCategories(): string[] {
  return [...new Set(legalTerms.map(term => term.category))];
}

export function getTermsByLanguage(language: string): LegalTerm[] {
  return legalTerms.map(term => ({
    ...term,
    primary: term[language as keyof LegalTerm] as string
  }));
}
