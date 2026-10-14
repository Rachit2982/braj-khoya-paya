import { Language } from '../types';

export const translations = {
  en: {
    // Branding & Header
    appTitle: 'Braj Khoya-Paya',
    appSubtitle: 'Lost & Found and Sighting Registry for Vrindavan & Mathura',
    regionTag: 'Braj Pilgrim Safety Network',
    tagline: 'Connecting missing persons, lost belongings & sightings across holy Braj shrines',
    
    // Emergency numbers
    emergencyHelpline: 'Emergency Helplines',
    policeHelpline: 'UP Police: 112',
    childline: 'Childline: 1098',
    vrindavanChowki: 'Vrindavan Pilgrim Chowki: 0565-2442240',
    govardhanHelpline: 'Govardhan Control: 0565-2815100',
    disclaimerBanner: 'Public Safety Notice: Sighting records show historical observation points, not live GPS tracking. Candidate matches are preliminary and require human verification.',

    // Navigation & Roles
    navHome: 'Dashboard',
    navMissing: 'Missing Reports',
    navSightings: 'Sightings',
    navItems: 'Lost & Found Items',
    navAdmin: 'Admin & Review',
    navDemos: 'Demo Scenarios (14)',
    rolePublic: 'Public Citizen',
    roleFamily: 'Family / Reporter',
    roleVolunteer: 'Registered Volunteer',
    roleAdmin: 'Authorized Reviewer',
    switchRole: 'Role',
    language: 'Language',

    // Hero Actions
    actionReportMissing: 'Report Missing Person',
    actionReportMissingSub: 'File a case with photo & details for child, elderly, or family',
    actionReportSighting: 'Report Found Sighting',
    actionReportSightingSub: 'Submit a sighting observation in Vrindavan or Mathura',
    actionReportLostItem: 'Report Lost Item',
    actionReportLostItemSub: 'Register lost wallet, phone, bag, or puja belongings',
    actionReportFoundItem: 'Report Found Item',
    actionReportFoundItemSub: 'Surrender or record found item at pilgrim chowki',

    // Statuses
    status_submitted: 'Submitted',
    status_under_review: 'Under Review',
    status_searching: 'Active Search',
    status_possible_match: 'Possible Match Found',
    status_verification_pending: 'Verification Pending',
    status_found: 'Found / Located',
    status_reunited: 'Reunited / Resolved',
    status_unresolved: 'Unresolved (Searchable)',
    status_closed: 'Case Closed',

    // Presence Status
    presence_yes: 'Currently Present',
    presence_no: 'Person Has Left',
    presence_unknown: 'Presence Unknown / Left',

    // Categories
    cat_child: 'Child (< 14 yrs)',
    cat_elderly: 'Senior Citizen (> 60 yrs)',
    cat_vulnerable: 'Differently-Abled / Vulnerable',
    cat_general_adult: 'General Adult',

    // Item Categories
    item_wallet: 'Wallet / Purse',
    item_phone: 'Mobile Phone',
    item_bag: 'Bag / Luggage',
    item_keys: 'Keys / Keyring',
    item_document: 'Aadhaar / ID / Tickets',
    item_jewellery: 'Jewellery / Gold / Silver',
    item_other: 'Other Belongings / Puja Samagri',

    // Form Labels
    photoUpload: 'Upload Photograph',
    photoUploadHint: 'Clear frontal photo helps image perceptual comparison',
    approxAge: 'Approximate Age',
    gender: 'Gender',
    male: 'Male',
    female: 'Female',
    other: 'Other',
    unknown: 'Unknown',
    clothingDesc: 'Clothing & Visible Attire',
    clothingPlaceholder: 'e.g., Yellow kurta, white dhoti, saffron scarf, red saree...',
    distinguishingMarks: 'Distinguishing Marks & Items',
    distinguishingPlaceholder: 'e.g., Spectacles, tilak on forehead, silver wristband, scar on left cheek...',
    landmarkSelection: 'Braj Landmark / Spot',
    specificSpot: 'Specific Area / Gate',
    observationDateTime: 'Observation Date & Time',
    lastSeenDateTime: 'Last Seen Date & Time',
    reporterName: 'Reporter Full Name',
    reporterPhone: 'Contact Phone Number',
    reporterRelation: 'Relationship to Missing Person',
    confidentialNotice: 'Confidentiality: Contact details are never displayed publicly. Kept secure for official verification.',
    submitReport: 'Submit Report',
    cancel: 'Cancel',

    // Sighting specifics
    isCurrentlyPresent: 'Is the person still present right now?',
    lastPresentTime: 'When were they last seen present at this spot?',
    observedDirection: 'Direction of Movement (if seen leaving)',
    observedDirectionPlaceholder: 'e.g., Walking towards Chhatikara road auto stand...',
    conditionNotes: 'Condition & Safety Notes',
    conditionPlaceholder: 'e.g., Crying, sitting peacefully with temple guard, asked for water...',

    // Matching
    matchScore: 'Match Score',
    uncertaintyWarning: 'Preliminary Candidate: Visual & descriptive match score only. Never guarantees identity.',
    requestVerification: 'Request Authorized Verification',
    reportIncorrectMatch: 'Report Incorrect Match',
    linkToIncident: 'Link as Sighting to Incident',

    // Timeline
    chronologicalTimeline: 'Chronological Incident Timeline',
    historicalSightingNote: 'Sighting records preserve historical observation points. Live tracking is not performed.',
    lastConfirmedPresence: 'Last Confirmed Presence',

    // Admin & Metrics
    totalIncidents: 'Total Incidents',
    activeSearches: 'Active Searches',
    reunitedCases: 'Reunited / Resolved',
    sightingsRecorded: 'Sightings Recorded',
    abuseFlags: 'Flagged Abuse Reports',
    auditLogs: 'Audit Trail',
    actionCloseCase: 'Close Case',
    closureReasonPrompt: 'Reason for Case Closure (Mandatory for Audit)',
  },
  hi: {
    // Branding & Header
    appTitle: 'ब्रज खोया-पाया',
    appSubtitle: 'वृन्दावन, मथुरा एवं सम्पूर्ण ब्रज क्षेत्र हेतु खोया-पाया व सूचना केंद्र',
    regionTag: 'ब्रज तीर्थयात्री सुरक्षा नेटवर्क',
    tagline: 'पवित्र ब्रज धाम में बिछड़े परिजनों, सामान और सूचनाओं को आपस में जोड़ने का सरल मंच',
    
    // Emergency numbers
    emergencyHelpline: 'आपातकालीन सहायता नंबर',
    policeHelpline: 'यूपी पुलिस: 112',
    childline: 'चाइल्डलाइन: 1098',
    vrindavanChowki: 'वृन्दावन तीर्थ चौकी: 0565-2442240',
    govardhanHelpline: 'गोवर्धन नियंत्रण कक्ष: 0565-2815100',
    disclaimerBanner: 'जनसुरक्षा सूचना: यहाँ दर्ज स्थान ऐतिहासिक अवलोकन बिंदु हैं, कोई लाइव जीपीएस ट्रैकिंग नहीं। संभावित मिलान केवल संकेत हैं और मानवीय सत्यापन अनिवार्य है।',

    // Navigation & Roles
    navHome: 'डैशबोर्ड',
    navMissing: 'लापता रिपोर्ट',
    navSightings: 'देखे गए व्यक्ति (Sightings)',
    navItems: 'खोया-पाया सामान',
    navAdmin: 'समीक्षा व प्रबंधन',
    navDemos: 'डेमो परिदृश्य (14)',
    rolePublic: 'आम नागरिक (Public)',
    roleFamily: 'परिवार / आवेदक (Family)',
    roleVolunteer: 'पंजीकृत स्वयंसेवक (Volunteer)',
    roleAdmin: 'अधिकृत समीक्षक (Admin)',
    switchRole: 'भूमिका',
    language: 'भाषा',

    // Hero Actions
    actionReportMissing: 'लापता व्यक्ति दर्ज करें',
    actionReportMissingSub: 'बच्चे, वृद्ध या परिजन के बिछड़ने पर फोटो और विवरण दर्ज करें',
    actionReportSighting: 'मिला / देखा गया व्यक्ति',
    actionReportSightingSub: 'मथुरा-वृन्दावन में किसी बिछड़े व्यक्ति को देखने की सूचना दें',
    actionReportLostItem: 'खोया सामान दर्ज करें',
    actionReportLostItemSub: 'बटुआ, मोबाइल, बैग या पूजा सामग्री खोने की रिपोर्ट करें',
    actionReportFoundItem: 'मिला सामान दर्ज करें',
    actionReportFoundItemSub: 'मंदिर या मार्ग में मिला सामान तीर्थ सहायता केंद्र पर दर्ज करें',

    // Statuses
    status_submitted: 'दर्ज (Submitted)',
    status_under_review: 'समीक्षाधीन (Under Review)',
    status_searching: 'खोज जारी (Active Search)',
    status_possible_match: 'संभावित मिलान मिला (Possible Match)',
    status_verification_pending: 'सत्यापन प्रतीक्षित (Pending Verification)',
    status_found: 'मिल गया (Found)',
    status_reunited: 'पुनर्मिलन सम्पन्न (Reunited)',
    status_unresolved: 'अनिस्तारित (खोज जारी)',
    status_closed: 'प्रकरण बंद (Closed)',

    // Presence Status
    presence_yes: 'वर्तमान में यहीं मौजूद हैं',
    presence_no: 'व्यक्ति यहाँ से जा चुका है',
    presence_unknown: 'स्थिति अज्ञात / प्रस्थान किया',

    // Categories
    cat_child: 'बच्चा (< 14 वर्ष)',
    cat_elderly: 'वरिष्ठ नागरिक (> 60 वर्ष)',
    cat_vulnerable: 'विशेष सहायता प्राप्त / दिव्यांग',
    cat_general_adult: 'वयस्क व्यक्ति',

    // Item Categories
    item_wallet: 'बटुआ / पर्स',
    item_phone: 'मोबाइल फोन',
    item_bag: 'बैग / सूटकेस',
    item_keys: 'चाबियां / छल्ला',
    item_document: 'आधार / परिचय पत्र / टिकट',
    item_jewellery: 'आभूषण / सोना-चांदी',
    item_other: 'अन्य सामान / पूजा सामग्री',

    // Form Labels
    photoUpload: 'फोटो अपलोड करें',
    photoUploadHint: 'स्पष्ट चेहरे की फोटो मिलान में अत्यधिक सहायक होती है',
    approxAge: 'अनुमानित आयु',
    gender: 'लिंग',
    male: 'पुरुष',
    female: 'महिला',
    other: 'अन्य',
    unknown: 'अज्ञात',
    clothingDesc: 'पहने हुए वस्त्र व रंग',
    clothingPlaceholder: 'उदा. पीला कुर्ता, सफेद धोती, लाल साड़ी, केसरी पटका...',
    distinguishingMarks: 'पहचान चिह्न व वस्तुएं',
    distinguishingPlaceholder: 'उदा. चश्मा, माथे पर तिलक, हाथ में कड़ा, गले में तुलसी माला...',
    landmarkSelection: 'ब्रज का प्रमुख स्थल / मंदिर',
    specificSpot: 'विशिष्ट स्थान / द्वार',
    observationDateTime: 'देखने की तारीख व समय',
    lastSeenDateTime: 'अंतिम बार देखे जाने का समय',
    reporterName: 'सूचनादाता का नाम',
    reporterPhone: 'संपर्क फोन नंबर',
    reporterRelation: 'लापता व्यक्ति से संबंध',
    confidentialNotice: 'गोपनीयता सूचना: आपका फोन नंबर केवल अधिकृत सत्यापन हेतु सुरक्षित रखा जाता है, सार्वजनिक नहीं किया जाता।',
    submitReport: 'रिपोर्ट दर्ज करें',
    cancel: 'रद्द करें',

    // Sighting specifics
    isCurrentlyPresent: 'क्या व्यक्ति अभी भी उस स्थान पर मौजूद है?',
    lastPresentTime: 'अंतिम बार उपस्थित कब देखा गया?',
    observedDirection: 'जाने की दिशा (यदि जाते देखा गया)',
    observedDirectionPlaceholder: 'उदा. छटीकरा चौराहे की ओर ई-रिक्शा स्टैंड की तरफ...',
    conditionNotes: 'स्थिति व सुरक्षा संबंधी विवरण',
    conditionPlaceholder: 'उदा. रो रहा है, मंदिर सुरक्षाकर्मी के पास बैठा है, पानी मांग रहा था...',

    // Matching
    matchScore: 'मिलान प्रतिशत',
    uncertaintyWarning: 'संभावित प्रत्याशी: यह दृश्य व विवरण पर आधारित संभावित अनुमान है, पूर्ण पहचान की पुष्टि नहीं।',
    requestVerification: 'अधिकृत सत्यापन का अनुरोध करें',
    reportIncorrectMatch: 'गलत मिलान की सूचना दें',
    linkToIncident: 'इसे इस मामले की सूचना (Sighting) से जोड़ें',

    // Timeline
    chronologicalTimeline: 'घटनाक्रम का कालक्रम (Timeline)',
    historicalSightingNote: 'ये सूचनाएं पुराने अवलोकन दर्शाती हैं। कोई स्वचालित लाइव ट्रैकिंग नहीं की जा रही है।',
    lastConfirmedPresence: 'अंतिम पुष्ट उपस्थिति',

    // Admin & Metrics
    totalIncidents: 'कुल दर्ज मामले',
    activeSearches: 'सक्रिय खोज',
    reunitedCases: 'सफलतापूर्वक पुनर्मिलन',
    sightingsRecorded: 'दर्ज सूचनाएं (Sightings)',
    abuseFlags: 'समीक्षा हेतु चिन्हित रिपोर्ट',
    auditLogs: 'ऑडिट लॉग (Audit Trail)',
    actionCloseCase: 'मामला बंद करें',
    closureReasonPrompt: 'मामला बंद करने का कारण (ऑडिट हेतु अनिवार्य)',
  },
};

export function getTranslation(lang: Language, key: keyof typeof translations['en']): string {
  return translations[lang][key] || translations['en'][key] || key;
}
