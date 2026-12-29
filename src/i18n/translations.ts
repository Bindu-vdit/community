import type { LanguageCode } from '../types';

export interface Translations {
  brand: string;
  tagline: string;
  nav: {
    overview: string;
    analyzersGroup: string;
    guidanceGroup: string;
    communityGroup: string;
    url: string;
    app: string;
    payment: string;
    password: string;
    otp: string;
    awareness: string;
    helplines: string;
    complaints: string;
    feedback: string;
    profile: string;
    monitor: string;
    ip: string;
    admin: string;
    about: string;
  };
  common: {
    analyze: string;
    clear: string;
    copy: string;
    copied: string;
    print: string;
    download: string;
    emergencyCall: string;
    language: string;
    safe: string;
    caution: string;
    danger: string;
    riskScore: string;
    findings: string;
    recommendations: string;
    recentScans: string;
    noScans: string;
    trySample: string;
    privacyNote: string;
    darkMode: string;
    lightMode: string;
    close: string;
    openPortal: string;
    search: string;
    all: string;
    submit: string;
    delete: string;
    required: string;
  };
  overview: {
    kicker: string;
    heroTitle: string;
    heroSubtitle: string;
    startUrlCheck: string;
    viewHelplines: string;
    toolsHeading: string;
    toolsSubheading: string;
    quickCheckLabel: string;
    statsChecksRun: string;
    statsLanguages: string;
    statsHelplines: string;
    statsFraudGuides: string;
    urlDesc: string;
    messageDesc: string;
    appDesc: string;
    paymentDesc: string;
    passwordDesc: string;
    otpDesc: string;
    awarenessDesc: string;
    helplinesDesc: string;
    complaintsDesc: string;
    feedbackDesc: string;
  };
  urlTool: {
    title: string;
    subtitle: string;
    inputLabel: string;
    placeholder: string;
    analyzeBtn: string;
    protocolLabel: string;
    domainLabel: string;
    pathLabel: string;
    emptyHint: string;
  };
  messageTool: {
    title: string;
    subtitle: string;
    channelLabel: string;
    channelSms: string;
    channelWhatsapp: string;
    channelEmail: string;
    channelCall: string;
    inputLabel: string;
    placeholder: string;
    analyzeBtn: string;
    indicatorsHeading: string;
    extractedUrlsHeading: string;
    extractedPhonesHeading: string;
    noIndicators: string;
  };
  appTool: {
    title: string;
    subtitle: string;
    appNameLabel: string;
    packageLabel: string;
    sourceLabel: string;
    permissionsLabel: string;
    selectedCount: string;
    analyzeBtn: string;
    combosHeading: string;
    presetLoan: string;
    presetWeddingApk: string;
    presetCalculator: string;
  };
  paymentTool: {
    title: string;
    subtitle: string;
    methodLabel: string;
    directionLabel: string;
    directionPay: string;
    directionReceive: string;
    amountLabel: string;
    payeeLabel: string;
    flagsHeading: string;
    analyzeBtn: string;
    checklistHeading: string;
  };
  passwordTool: {
    title: string;
    subtitle: string;
    inputLabel: string;
    placeholder: string;
    entropyLabel: string;
    crackTimeLabel: string;
    lengthLabel: string;
    generatorHeading: string;
    modeRandom: string;
    modePassphrase: string;
    generateBtn: string;
    issuesHeading: string;
    tipsHeading: string;
    neverStored: string;
  };
  otpTool: {
    title: string;
    subtitle: string;
    rulesHeading: string;
    quizHeading: string;
    quizSubtitle: string;
    safeShareBtn: string;
    neverShareBtn: string;
    correctLabel: string;
    incorrectLabel: string;
    nextScenario: string;
    restartQuiz: string;
  };
  awarenessTool: {
    title: string;
    subtitle: string;
    warningExample: string;
    safeAction: string;
    keyHabits: string;
  };
  helplinesTool: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    goldenHourTitle: string;
    goldenHourDesc: string;
    dialNow: string;
  };
  complaintsTool: {
    title: string;
    subtitle: string;
    reasonsTab: string;
    draftTab: string;
    savedTab: string;
    tricksLabel: string;
    evidenceLabel: string;
    stepsLabel: string;
    buildDraftBtn: string;
    draftHeading: string;
    saveDraftBtn: string;
    noDrafts: string;
  };
  feedbackTool: {
    title: string;
    subtitle: string;
    formHeading: string;
    ratingLabel: string;
    categoryLabel: string;
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    thankYou: string;
    listHeading: string;
    avgRating: string;
    totalFeedback: string;
    noFeedback: string;
  };
}

const en: Translations = {
  brand: 'Cyber Shield',
  tagline: 'Personal Digital Safety & Cyber Fraud Defense Suite',
  nav: {
    overview: 'Overview',
    analyzersGroup: 'Security Analyzers',
    guidanceGroup: 'Guidance & Help',
    communityGroup: 'Community',
    url: 'URL & Message Analyzer',
    app: 'App Analyzer',
    payment: 'Payment Safety',
    password: 'Password Safety',
    otp: 'OTP Safety',
    awareness: 'Safety Awareness',
    helplines: 'Helplines',
    complaints: 'Fraud Complaints',
    feedback: 'App Feedback',
    profile: 'My Profile',
    monitor: 'Live Monitor',
    ip: 'IP Checker',
    admin: 'Admin Center',
    about: 'Updates, Quiz & About',
  },
  common: {
    analyze: 'Analyze',
    clear: 'Clear',
    copy: 'Copy',
    copied: 'Copied',
    print: 'Print',
    download: 'Download',
    emergencyCall: 'Call 1930',
    language: 'Language',
    safe: 'Low Risk',
    caution: 'Caution Advised',
    danger: 'High Risk',
    riskScore: 'Risk Score',
    findings: 'Inspection Findings',
    recommendations: 'Recommended Actions',
    recentScans: 'Recent Local Checks',
    noScans: 'No checks run yet. Results from your URL, message, app, and payment inspections will appear here.',
    trySample: 'Load Sample',
    privacyNote: 'All checks run locally in your browser. Nothing you paste is uploaded.',
    darkMode: 'Dark mode',
    lightMode: 'Light mode',
    close: 'Close',
    openPortal: 'Open Portal',
    search: 'Search',
    all: 'All',
    submit: 'Submit',
    delete: 'Delete',
    required: 'Required',
  },
  overview: {
    kicker: 'Digital Safety Workbench · 8 Languages',
    heroTitle: 'Inspect suspicious links, messages, apps, and payments before you act.',
    heroSubtitle:
      'Cyber Shield brings real-time cybersecurity checks, verified fraud helplines, complaint drafting, and practical digital safety guides into one calm, private workspace.',
    startUrlCheck: 'Analyze a URL',
    viewHelplines: 'Emergency Helplines',
    toolsHeading: 'Security Tools & Resources',
    toolsSubheading: 'Choose a dedicated analyzer or safety guide below.',
    quickCheckLabel: 'Quick Link Check',
    statsChecksRun: 'Local Checks Saved',
    statsLanguages: 'Supported Languages',
    statsHelplines: 'Verified Helplines',
    statsFraudGuides: 'Fraud Categories',
    urlDesc: 'Detect phishing domains, brand spoofing, shorteners, and unsafe downloads.',
    messageDesc: 'Scan SMS, WhatsApp, email, and call notes for scam cues and hidden links.',
    appDesc: 'Audit APK sources, package names, and dangerous Android permission combos.',
    paymentDesc: 'Verify UPI, QR code, card, and transfer scenarios before entering a PIN.',
    passwordDesc: 'Measure password entropy, estimate crack time, and generate strong passphrases.',
    otpDesc: 'Learn zero-trust OTP rules and practice spotting real-world verification traps.',
    awarenessDesc: 'Clear guides covering UPI fraud, digital arrest, phishing, and phone hygiene.',
    helplinesDesc: 'Direct toll-free numbers including 1930, 112, 181, and RBI Ombudsman.',
    complaintsDesc: 'Explore fraud complaint reasons, evidence checklists, and draft a formal report.',
    feedbackDesc: 'Rate Cyber Shield, suggest new language support, or share accuracy improvements.',
  },
  urlTool: {
    title: 'URL Analyzer',
    subtitle: 'Paste any website link from SMS, email, or WhatsApp to inspect structural risk signals before opening it.',
    inputLabel: 'Website URL to inspect',
    placeholder: 'e.g. https://sbi-kyc-update.verify-login.xyz/pan',
    analyzeBtn: 'Analyze URL',
    protocolLabel: 'Protocol',
    domainLabel: 'Hostname',
    pathLabel: 'Path',
    emptyHint: 'Enter a link above or try one of the sample URLs to inspect it.',
  },
  messageTool: {
    title: 'Message Analyzer',
    subtitle: 'Detect urgency tactics, OTP traps, fake KYC warnings, lottery lures, remote-access requests, and malicious links.',
    channelLabel: 'Message source',
    channelSms: 'SMS',
    channelWhatsapp: 'WhatsApp',
    channelEmail: 'Email',
    channelCall: 'Call Notes',
    inputLabel: 'Paste suspicious message text',
    placeholder: 'Paste the full SMS, WhatsApp forward, or email content here...',
    analyzeBtn: 'Analyze Message',
    indicatorsHeading: 'Detected Risk Indicators',
    extractedUrlsHeading: 'Links Found Inside Message',
    extractedPhonesHeading: 'Phone Numbers Mentioned',
    noIndicators: 'No major phishing or scam patterns were matched, though you should always verify the sender independently.',
  },
  appTool: {
    title: 'Malicious Application Analyzer',
    subtitle: 'Evaluate an app’s download source, package identifier, and requested Android permissions for spyware or fraud patterns.',
    appNameLabel: 'App Name',
    packageLabel: 'Package Name (optional)',
    sourceLabel: 'Where did you get this app?',
    permissionsLabel: 'Select permissions the app requests',
    selectedCount: 'selected',
    analyzeBtn: 'Analyze App Risk',
    combosHeading: 'Dangerous Permission Combinations',
    presetLoan: 'Sample: Instant Loan APK',
    presetWeddingApk: 'Sample: Wedding Invite APK',
    presetCalculator: 'Sample: Simple Calculator',
  },
  paymentTool: {
    title: 'Payment & Transaction Safety',
    subtitle: 'Check a UPI, QR code, card, net banking, or transfer scenario before you confirm the transaction.',
    methodLabel: 'Payment method',
    directionLabel: 'Transaction direction',
    directionPay: 'I am paying money',
    directionReceive: 'I am expecting to receive money',
    amountLabel: 'Amount (INR)',
    payeeLabel: 'Recipient UPI ID, merchant, or website (optional)',
    flagsHeading: 'Select any conditions that apply',
    analyzeBtn: 'Check Transaction Safety',
    checklistHeading: 'Pre-Payment Safety Checklist',
  },
  passwordTool: {
    title: 'Password Safety Studio',
    subtitle: 'Check password strength and entropy locally, see realistic crack-time estimates, and generate strong credentials.',
    inputLabel: 'Test a password',
    placeholder: 'Type a password to evaluate strength...',
    entropyLabel: 'Entropy',
    crackTimeLabel: 'Estimated Crack Time',
    lengthLabel: 'Characters',
    generatorHeading: 'Secure Password Generator',
    modeRandom: 'Random Strong',
    modePassphrase: 'Memorable Passphrase',
    generateBtn: 'Generate New',
    issuesHeading: 'Weaknesses Found',
    tipsHeading: 'How to Strengthen It',
    neverStored: 'Tested passwords stay strictly in memory and are never saved to history.',
  },
  otpTool: {
    title: 'OTP Safety Guide & Practice',
    subtitle: 'Understand when an OTP is genuine, when it is a trap, and practice with real-world scam scenarios.',
    rulesHeading: 'Essential OTP Safety Rules',
    quizHeading: 'Interactive Scenario Check',
    quizSubtitle: 'Decide whether it is safe to share the verification code in each situation.',
    safeShareBtn: 'Safe to Share',
    neverShareBtn: 'Never Share',
    correctLabel: 'Correct judgment',
    incorrectLabel: 'Watch out — review explanation',
    nextScenario: 'Next Scenario',
    restartQuiz: 'Restart Practice',
  },
  awarenessTool: {
    title: 'Digital Safety Awareness',
    subtitle: 'Practical, plain-language guides to protect yourself, your family, and elderly relatives against modern digital fraud.',
    warningExample: 'Common Trap',
    safeAction: 'Safe Response',
    keyHabits: 'Key Protective Habits',
  },
  helplinesTool: {
    title: 'Verified Helpline Numbers',
    subtitle: 'Direct emergency numbers and official government portals for reporting cybercrime, financial fraud, and online harassment.',
    searchPlaceholder: 'Search by service name, number, or issue...',
    goldenHourTitle: 'The Golden Hour Rule — Dial 1930 First',
    goldenHourDesc:
      'If money has been fraudulently debited via UPI, card, or bank transfer, calling 1930 immediately increases the chance of freezing the amount before withdrawal.',
    dialNow: 'Call',
  },
  complaintsTool: {
    title: 'Digital Fraud Complaint Reasons & Draft Assistant',
    subtitle: 'Identify the exact fraud category, gather required evidence, and generate a clean written complaint ready for cybercrime.gov.in.',
    reasonsTab: 'Complaint Reasons',
    draftTab: 'Draft Complaint',
    savedTab: 'Saved Drafts',
    tricksLabel: 'Common Tactics',
    evidenceLabel: 'Evidence to Collect',
    stepsLabel: 'Immediate Steps',
    buildDraftBtn: 'Use in Complaint Draft',
    draftHeading: 'Prepared Complaint Summary',
    saveDraftBtn: 'Save Draft Locally',
    noDrafts: 'No saved complaint drafts yet. Use the Draft Complaint tab to prepare and save a structured report.',
  },
  feedbackTool: {
    title: 'App Feedback',
    subtitle: 'Tell us how Cyber Shield helped you, report translation gaps, or suggest new cybersecurity checks and features.',
    formHeading: 'Share Your Feedback',
    ratingLabel: 'Overall Rating',
    categoryLabel: 'Feedback Category',
    nameLabel: 'Your Name (optional)',
    emailLabel: 'Email (optional)',
    messageLabel: 'Your Feedback',
    messagePlaceholder: 'Share what works well, what could be clearer, or which feature we should add next...',
    submitBtn: 'Submit Feedback',
    thankYou: 'Thank you — your feedback has been saved.',
    listHeading: 'Submitted Feedback',
    avgRating: 'Average Rating',
    totalFeedback: 'Total Entries',
    noFeedback: 'No feedback submitted yet. Be the first to rate Cyber Shield and share suggestions.',
  },
};

const mr: Translations = {
  brand: 'Cyber Shield',
  tagline: 'वैयक्तिक डिजिटल सुरक्षा आणि सायबर फसवणूक संरक्षण संच',
  nav: {
    overview: 'आढावा',
    analyzersGroup: 'सुरक्षा तपासणी साधने',
    guidanceGroup: 'मार्गदर्शन व मदत',
    communityGroup: 'समुदाय',
    url: 'URL व संदेश तपासक',
    app: 'अॅप तपासक',
    payment: 'पेमेंट सुरक्षा',
    password: 'पासवर्ड सुरक्षा',
    otp: 'OTP सुरक्षा',
    awareness: 'डिजिटल जागरूकता',
    helplines: 'हेल्पलाइन क्रमांक',
    complaints: 'फसवणूक तक्रार',
    feedback: 'अॅप अभिप्राय',
    profile: 'माझे प्रोफाइल',
    monitor: 'थेट मॉनिटर',
    ip: 'IP तपासक',
    admin: 'अॅडमिन केंद्र',
    about: 'अपडेट्स, क्विझ व माहिती',
  },
  common: {
    analyze: 'तपासा',
    clear: 'पुसा',
    copy: 'कॉपी करा',
    copied: 'कॉपी झाले',
    print: 'प्रिंट करा',
    download: 'डाउनलोड करा',
    emergencyCall: '1930 वर कॉल करा',
    language: 'भाषा',
    safe: 'कमी धोका',
    caution: 'सावधगिरी आवश्यक',
    danger: 'उच्च धोका',
    riskScore: 'धोका गुण',
    findings: 'तपासणी निष्कर्ष',
    recommendations: 'शिफारस केलेली कृती',
    recentScans: 'अलीकडील स्थानिक तपासण्या',
    noScans: 'अद्याप कोणतीही तपासणी केलेली नाही. URL, संदेश, अॅप आणि पेमेंट तपासणीचे निकाल येथे दिसतील.',
    trySample: 'नमुना वापरून पहा',
    privacyNote: 'सर्व तपासण्या तुमच्या ब्राउझरमध्ये स्थानिक पातळीवर चालतात. कोणताही डेटा अपलोड केला जात नाही.',
    darkMode: 'डार्क मोड',
    lightMode: 'लाइट मोड',
    close: 'बंद करा',
    openPortal: 'पोर्टल उघडा',
    search: 'शोधा',
    all: 'सर्व',
    submit: 'सबमिट करा',
    delete: 'हटवा',
    required: 'आवश्यक',
  },
  overview: {
    kicker: 'डिजिटल सुरक्षा कार्यस्थळ · ८ भाषा',
    heroTitle: 'कोणतीही लिंक, संदेश, अॅप किंवा पेमेंट करण्यापूर्वी त्याची सुरक्षितता तपासा.',
    heroSubtitle:
      'Cyber Shield मध्ये रिअल-टाइम सायबर सुरक्षा तपासणी, अधिकृत हेल्पलाइन क्रमांक, तक्रार मसुदा आणि डिजिटल जागरूकता मार्गदर्शिका एकाच सुरक्षित ठिकाणी उपलब्ध आहेत.',
    startUrlCheck: 'URL तपासा',
    viewHelplines: 'तातडीचे हेल्पलाइन',
    toolsHeading: 'सुरक्षा साधने व संसाधने',
    toolsSubheading: 'खालीलपैकी आवश्यक तपासणी साधन किंवा मार्गदर्शिका निवडा.',
    quickCheckLabel: 'जलद लिंक तपासणी',
    statsChecksRun: 'जतन केलेल्या तपासण्या',
    statsLanguages: 'उपलब्ध भाषा',
    statsHelplines: 'अधिकृत हेल्पलाइन',
    statsFraudGuides: 'फसवणूक प्रकार',
    urlDesc: 'फिशिंग वेबसाइट, बनावट बँक लिंक आणि धोकादायक डाउनलोड ओळखा.',
    messageDesc: 'SMS, WhatsApp आणि ईमेलमधील फसवणुकीचे संकेत व लपलेल्या लिंक तपासा.',
    appDesc: 'APK स्रोत, पॅकेज नाव आणि धोकादायक परवानग्यांचे विश्लेषण करा.',
    paymentDesc: 'PIN टाकण्यापूर्वी UPI, QR कोड, कार्ड आणि ट्रान्सफरची सुरक्षा तपासा.',
    passwordDesc: 'पासवर्डची मजबुती तपासा आणि मजबूत पासवर्ड तयार करा.',
    otpDesc: 'OTP सुरक्षेचे सुवर्ण नियम शिका आणि फसवणुकीची उदाहरणे सराव करा.',
    awarenessDesc: 'UPI फसवणूक, डिजिटल अरेस्ट, फिशिंग आणि फोन सुरक्षिततेबद्दल मार्गदर्शिका.',
    helplinesDesc: '1930, 112, 181 आणि RBI लोकपाल यांचे थेट हेल्पलाइन क्रमांक.',
    complaintsDesc: 'डिजिटल फसवणुकीची कारणे, पुरावे आणि cybercrime.gov.in साठी तक्रार मसुदा तयार करा.',
    feedbackDesc: 'अॅपला रेटिंग द्या, भाषा सुधारणा किंवा नवीन वैशिष्ट्ये सुचवा.',
  },
  urlTool: {
    title: 'URL तपासक',
    subtitle: 'SMS, ईमेल किंवा WhatsApp वरून आलेली कोणतीही लिंक उघडण्यापूर्वी तिचा धोका तपासा.',
    inputLabel: 'तपासण्यासाठी वेबसाइट URL',
    placeholder: 'उदा. https://sbi-kyc-update.verify-login.xyz/pan',
    analyzeBtn: 'URL तपासा',
    protocolLabel: 'प्रोटोकॉल',
    domainLabel: 'होस्टनेम',
    pathLabel: 'मार्ग',
    emptyHint: 'वर लिंक टाका किंवा नमुना URL वापरून तपासणी करा.',
  },
  messageTool: {
    title: 'संदेश तपासक',
    subtitle: 'तातडीचे इशारे, OTP सापळे, बनावट KYC, लॉटरी आमिषे आणि धोकादायक लिंक ओळखा.',
    channelLabel: 'संदेश माध्यम',
    channelSms: 'SMS',
    channelWhatsapp: 'WhatsApp',
    channelEmail: 'ईमेल',
    channelCall: 'कॉल नोंदी',
    inputLabel: 'संशयास्पद संदेश येथे पेस्ट करा',
    placeholder: 'संपूर्ण SMS, WhatsApp फॉरवर्ड किंवा ईमेल मजकूर येथे पेस्ट करा...',
    analyzeBtn: 'संदेश तपासा',
    indicatorsHeading: 'आढळलेले धोकादायक संकेत',
    extractedUrlsHeading: 'संदेशातील सापडलेल्या लिंक',
    extractedPhonesHeading: 'नमूद केलेले फोन क्रमांक',
    noIndicators: 'फसवणुकीचे प्रमुख नमुने आढळले नाहीत, तरीही पाठवणाऱ्याची स्वतंत्र खात्री करा.',
  },
  appTool: {
    title: 'संशयास्पद अॅप तपासक',
    subtitle: 'अॅपचा डाउनलोड स्रोत, पॅकेज नाव आणि मागितलेल्या परवानग्यांमधील धोका तपासा.',
    appNameLabel: 'अॅपचे नाव',
    packageLabel: 'पॅकेज नाव (पर्यायी)',
    sourceLabel: 'तुम्हाला हे अॅप कुठून मिळाले?',
    permissionsLabel: 'अॅप मागणार्‍या परवानग्या निवडा',
    selectedCount: 'निवडल्या',
    analyzeBtn: 'अॅपचा धोका तपासा',
    combosHeading: 'धोकादायक परवानगी संयोजने',
    presetLoan: 'नमुना: झटपट कर्ज APK',
    presetWeddingApk: 'नमुना: लग्नपत्रिका APK',
    presetCalculator: 'नमुना: साधे कॅल्क्युलेटर',
  },
  paymentTool: {
    title: 'पेमेंट आणि व्यवहार सुरक्षा',
    subtitle: 'व्यवहार मंजूर करण्यापूर्वी UPI, QR कोड, कार्ड किंवा बँक ट्रान्सफर सुरक्षित आहे का ते तपासा.',
    methodLabel: 'पेमेंट पद्धत',
    directionLabel: 'व्यवहाराचा प्रकार',
    directionPay: 'मी पैसे पाठवत आहे',
    directionReceive: 'मला पैसे मिळणार आहेत',
    amountLabel: 'रक्कम (₹)',
    payeeLabel: 'प्राप्तकर्त्याचा UPI ID किंवा वेबसाइट (पर्यायी)',
    flagsHeading: 'लागू होणाऱ्या परिस्थिती निवडा',
    analyzeBtn: 'व्यवहाराची सुरक्षा तपासा',
    checklistHeading: 'पेमेंटपूर्वीची सुरक्षा तपासणी यादी',
  },
  passwordTool: {
    title: 'पासवर्ड सुरक्षा स्टुडिओ',
    subtitle: 'पासवर्डची मजबुती स्थानिक पातळीवर तपासा आणि मजबूत पासवर्ड तयार करा.',
    inputLabel: 'पासवर्ड तपासा',
    placeholder: 'मजबुती तपासण्यासाठी पासवर्ड टाइप करा...',
    entropyLabel: 'एन्ट्रॉपी',
    crackTimeLabel: 'अंदाजित क्रॅक वेळ',
    lengthLabel: 'अक्षरे',
    generatorHeading: 'सुरक्षित पासवर्ड जनरेटर',
    modeRandom: 'मजबूत पासवर्ड',
    modePassphrase: 'लक्षात राहणारा पासफ्रेज',
    generateBtn: 'नवीन तयार करा',
    issuesHeading: 'आढळलेल्या त्रुटी',
    tipsHeading: 'मजबूत करण्यासाठी सूचना',
    neverStored: 'तपासलेला पासवर्ड फक्त मेमरीमध्ये राहतो व कुठेही जतन केला जात नाही.',
  },
  otpTool: {
    title: 'OTP सुरक्षा मार्गदर्शिका व सराव',
    subtitle: 'OTP कधी सुरक्षित असतो आणि कधी फसवणूक असतो हे उदाहरणांच्या मदतीने शिका.',
    rulesHeading: 'OTP सुरक्षेचे महत्त्वाचे नियम',
    quizHeading: 'संवादात्मक परिस्थिती सराव',
    quizSubtitle: 'प्रत्येक परिस्थितीत OTP शेअर करणे सुरक्षित आहे का ते ठरवा.',
    safeShareBtn: 'शेअर करणे सुरक्षित',
    neverShareBtn: 'कधीही शेअर करू नका',
    correctLabel: 'योग्य निर्णय',
    incorrectLabel: 'सावधान — स्पष्टीकरण वाचा',
    nextScenario: 'पुढील उदाहरण',
    restartQuiz: 'पुन्हा सराव करा',
  },
  awarenessTool: {
    title: 'डिजिटल सुरक्षा जागरूकता',
    subtitle: 'स्वतःला, कुटुंबाला आणि ज्येष्ठ नागरिकांना ऑनलाइन फसवणुकीपासून वाचवण्यासाठी सोप्या मार्गदर्शिका.',
    warningExample: 'सामान्य सापळा',
    safeAction: 'सुरक्षित कृती',
    keyHabits: 'महत्त्वाच्या सुरक्षित सवयी',
  },
  helplinesTool: {
    title: 'अधिकृत हेल्पलाइन क्रमांक',
    subtitle: 'सायबर गुन्हे, आर्थिक फसवणूक आणि ऑनलाइन छळाविरोधात तक्रारीसाठी थेट सरकारी क्रमांक.',
    searchPlaceholder: 'सेवेचे नाव, क्रमांक किंवा समस्येनुसार शोधा...',
    goldenHourTitle: 'गोल्डन अवर नियम — प्रथम 1930 वर कॉल करा',
    goldenHourDesc:
      'UPI, कार्ड किंवा बँक खात्यातून फसवणुकीने पैसे गेले असल्यास लगेच 1930 वर कॉल करा, जेणेकरून पैसे वेळेत गोठवता येतील.',
    dialNow: 'कॉल करा',
  },
  complaintsTool: {
    title: 'डिजिटल फसवणूक तक्रार कारणे व मसुदा सहाय्यक',
    subtitle: 'फसवणुकीचा अचूक प्रकार निवडा, आवश्यक पुरावे गोळा करा आणि cybercrime.gov.in साठी तयार मसुदा मिळवा.',
    reasonsTab: 'तक्रार कारणे',
    draftTab: 'तक्रार मसुदा',
    savedTab: 'जतन केलेले मसुदे',
    tricksLabel: 'फसवणुकीच्या युक्त्या',
    evidenceLabel: 'गोळा करावयाचे पुरावे',
    stepsLabel: 'तातडीची पावले',
    buildDraftBtn: 'तक्रार मसुद्यात वापरा',
    draftHeading: 'तयार केलेला तक्रार सारांश',
    saveDraftBtn: 'मसुदा जतन करा',
    noDrafts: 'अद्याप कोणताही मसुदा जतन केलेला नाही.',
  },
  feedbackTool: {
    title: 'अॅप अभिप्राय',
    subtitle: 'Cyber Shield तुम्हाला कसे वाटले, भाषा सुधारणा किंवा नवीन वैशिष्ट्ये सुचवा.',
    formHeading: 'तुमचा अभिप्राय द्या',
    ratingLabel: 'एकूण रेटिंग',
    categoryLabel: 'अभिप्राय प्रकार',
    nameLabel: 'तुमचे नाव (पर्यायी)',
    emailLabel: 'ईमेल (पर्यायी)',
    messageLabel: 'तुमचा अभिप्राय',
    messagePlaceholder: 'काय चांगले वाटले किंवा कोणती सुधारणा हवी आहे ते लिहा...',
    submitBtn: 'अभिप्राय पाठवा',
    thankYou: 'धन्यवाद — तुमचा अभिप्राय जतन केला आहे.',
    listHeading: 'नोंदवलेले अभिप्राय',
    avgRating: 'सरासरी रेटिंग',
    totalFeedback: 'एकूण अभिप्राय',
    noFeedback: 'अद्याप कोणताही अभिप्राय नोंदवलेला नाही.',
  },
};

const hi: Translations = {
  brand: 'Cyber Shield',
  tagline: 'व्यक्तिगत डिजिटल सुरक्षा एवं साइबर धोखाधड़ी रक्षा सुइट',
  nav: {
    overview: 'अवलोकन',
    analyzersGroup: 'सुरक्षा विश्लेषक',
    guidanceGroup: 'मार्गदर्शन एवं सहायता',
    communityGroup: 'समुदाय',
    url: 'URL व संदेश विश्लेषक',
    app: 'ऐप विश्लेषक',
    payment: 'पेमेंट सुरक्षा',
    password: 'पासवर्ड सुरक्षा',
    otp: 'OTP सुरक्षा',
    awareness: 'डिजिटल जागरूकता',
    helplines: 'हेल्पलाइन नंबर',
    complaints: 'धोखाधड़ी शिकायत',
    feedback: 'ऐप फीडबैक',
    profile: 'मेरी प्रोफाइल',
    monitor: 'लाइव मॉनिटर',
    ip: 'IP जांचकर्ता',
    admin: 'एडमिन केंद्र',
    about: 'अपडेट, क्विज़ व परिचय',
  },
  common: {
    analyze: 'जांचें',
    clear: 'साफ़ करें',
    copy: 'कॉपी करें',
    copied: 'कॉपी हो गया',
    print: 'प्रिंट करें',
    download: 'डाउनलोड करें',
    emergencyCall: '1930 पर कॉल करें',
    language: 'भाषा',
    safe: 'कम जोखिम',
    caution: 'सावधानी बरतें',
    danger: 'उच्च जोखिम',
    riskScore: 'जोखिम स्कोर',
    findings: 'जांच निष्कर्ष',
    recommendations: 'अनुशंसित कदम',
    recentScans: 'हालिया स्थानीय जांच',
    noScans: 'अभी कोई जांच नहीं की गई है। आपके URL, संदेश, ऐप और भुगतान जांच के परिणाम यहां दिखेंगे।',
    trySample: 'उदाहरण देखें',
    privacyNote: 'सभी जांच आपके ब्राउज़र में स्थानीय रूप से होती हैं। कोई भी डेटा अपलोड नहीं होता।',
    darkMode: 'डार्क मोड',
    lightMode: 'लाइट मोड',
    close: 'बंद करें',
    openPortal: 'पोर्टल खोलें',
    search: 'खोजें',
    all: 'सभी',
    submit: 'सबमिट करें',
    delete: 'हटाएं',
    required: 'आवश्यक',
  },
  overview: {
    kicker: 'डिजिटल सुरक्षा कार्यक्षेत्र · 8 भाषाएं',
    heroTitle: 'किसी भी लिंक, संदेश, ऐप या भुगतान पर कार्रवाई से पहले उसकी जांच करें।',
    heroSubtitle:
      'Cyber Shield में रीयल-टाइम साइबर सुरक्षा जांच, सत्यापित हेल्पलाइन नंबर, शिकायत प्रारूप और व्यावहारिक सुरक्षा गाइड एक सुरक्षित स्थान पर उपलब्ध हैं।',
    startUrlCheck: 'URL जांचें',
    viewHelplines: 'आपातकालीन हेल्पलाइन',
    toolsHeading: 'सुरक्षा उपकरण और संसाधन',
    toolsSubheading: 'नीचे से आवश्यक जांच उपकरण या सुरक्षा मार्गदर्शिका चुनें।',
    quickCheckLabel: 'त्वरित लिंक जांच',
    statsChecksRun: 'सहेजी गई जांच',
    statsLanguages: 'उपलब्ध भाषाएं',
    statsHelplines: 'सत्यापित हेल्पलाइन',
    statsFraudGuides: 'धोखाधड़ी श्रेणियां',
    urlDesc: 'फ़िशिंग डोमेन, नकली बैंक लिंक और खतरनाक डाउनलोड की पहचान करें।',
    messageDesc: 'SMS, WhatsApp और ईमेल में धोखाधड़ी के संकेतों और छुपे लिंक की जांच करें।',
    appDesc: 'APK स्रोत, पैकेज नाम और खतरनाक एंड्रॉइड अनुमतियों का ऑडिट करें।',
    paymentDesc: 'PIN डालने से पहले UPI, QR कोड, कार्ड और ट्रांसफर सुरक्षा जांचें।',
    passwordDesc: 'पासवर्ड की मजबूती मापें और सुरक्षित पासवर्ड बनाएं।',
    otpDesc: 'OTP सुरक्षा नियम सीखें और वास्तविक घोटालों का अभ्यास करें।',
    awarenessDesc: 'UPI धोखाधड़ी, डिजिटल अरेस्ट, फ़िशिंग और फोन सुरक्षा पर स्पष्ट गाइड।',
    helplinesDesc: '1930, 112, 181 और RBI लोकपाल के सीधे हेल्पलाइन नंबर।',
    complaintsDesc: 'धोखाधड़ी के कारण, आवश्यक सबूत और cybercrime.gov.in के लिए शिकायत ड्राफ्ट तैयार करें।',
    feedbackDesc: 'ऐप को रेटिंग दें, भाषा सुधार या नए फीचर्स का सुझाव दें।',
  },
  urlTool: {
    title: 'URL विश्लेषक',
    subtitle: 'खोलने से पहले SMS, ईमेल या WhatsApp से मिले किसी भी लिंक के जोखिम की जांच करें।',
    inputLabel: 'जांचने के लिए वेबसाइट URL',
    placeholder: 'उदा. https://sbi-kyc-update.verify-login.xyz/pan',
    analyzeBtn: 'URL जांचें',
    protocolLabel: 'प्रोटोकॉल',
    domainLabel: 'होस्टनेम',
    pathLabel: 'पथ',
    emptyHint: 'ऊपर लिंक दर्ज करें या नमूना URL से जांच शुरू करें।',
  },
  messageTool: {
    title: 'संदेश विश्लेषक',
    subtitle: 'जल्दबाज़ी के झांसे, OTP जाल, नकली KYC चेतावनी, लॉटरी लालच और खतरनाक लिंक पकड़ें।',
    channelLabel: 'संदेश का माध्यम',
    channelSms: 'SMS',
    channelWhatsapp: 'WhatsApp',
    channelEmail: 'ईमेल',
    channelCall: 'कॉल नोट्स',
    inputLabel: 'संदिग्ध संदेश यहां पेस्ट करें',
    placeholder: 'पूरा SMS, WhatsApp फॉरवर्ड या ईमेल टेक्स्ट यहां पेस्ट करें...',
    analyzeBtn: 'संदेश जांचें',
    indicatorsHeading: 'पहचाने गए जोखिम संकेत',
    extractedUrlsHeading: 'संदेश में मिले लिंक',
    extractedPhonesHeading: 'उल्लिखित फोन नंबर',
    noIndicators: 'कोई बड़ा फ़िशिंग पैटर्न नहीं मिला, फिर भी भेजने वाले की स्वतंत्र पुष्टि करें।',
  },
  appTool: {
    title: 'हानिकारक ऐप विश्लेषक',
    subtitle: 'ऐप के डाउनलोड स्रोत, पैकेज नाम और मांगी गई अनुमतियों में स्पाइवेयर संकेतों की जांच करें।',
    appNameLabel: 'ऐप का नाम',
    packageLabel: 'पैकेज नाम (वैकल्पिक)',
    sourceLabel: 'आपको यह ऐप कहां से मिला?',
    permissionsLabel: 'ऐप द्वारा मांगी गई अनुमतियां चुनें',
    selectedCount: 'चयनित',
    analyzeBtn: 'ऐप जोखिम जांचें',
    combosHeading: 'खतरनाक अनुमति संयोजन',
    presetLoan: 'नमूना: इंस्टेंट लोन APK',
    presetWeddingApk: 'नमूना: शादी निमंत्रण APK',
    presetCalculator: 'नमूना: सामान्य कैलकुलेटर',
  },
  paymentTool: {
    title: 'पेमेंट और लेनदेन सुरक्षा',
    subtitle: 'भुगतान की पुष्टि करने से पहले UPI, QR कोड, कार्ड या ट्रांसफर स्थिति की सुरक्षा जांचें।',
    methodLabel: 'भुगतान माध्यम',
    directionLabel: 'लेनदेन दिशा',
    directionPay: 'मैं पैसे भेज रहा हूँ',
    directionReceive: 'मुझे पैसे प्राप्त होने हैं',
    amountLabel: 'राशि (₹)',
    payeeLabel: 'प्राप्तकर्ता UPI ID या वेबसाइट (वैकल्पिक)',
    flagsHeading: 'लागू होने वाली स्थितियां चुनें',
    analyzeBtn: 'लेनदेन सुरक्षा जांचें',
    checklistHeading: 'भुगतान से पहले की सुरक्षा सूची',
  },
  passwordTool: {
    title: 'पासवर्ड सुरक्षा स्टूडियो',
    subtitle: 'स्थानीय रूप से पासवर्ड की ताकत और एन्ट्रॉपी जांचें तथा मजबूत पासवर्ड बनाएं।',
    inputLabel: 'पासवर्ड जांचें',
    placeholder: 'ताकत जांचने के लिए पासवर्ड लिखें...',
    entropyLabel: 'एन्ट्रॉपी',
    crackTimeLabel: 'अनुमानित क्रैक समय',
    lengthLabel: 'अक्षर',
    generatorHeading: 'सुरक्षित पासवर्ड जनरेटर',
    modeRandom: 'मजबूत रैंडम',
    modePassphrase: 'आसान पासफ्रेज',
    generateBtn: 'नया बनाएं',
    issuesHeading: 'मिली हुई कमजोरियां',
    tipsHeading: 'मजबूत बनाने के सुझाव',
    neverStored: 'जांचे गए पासवर्ड केवल मेमोरी में रहते हैं और कभी सहेजे नहीं जाते।',
  },
  otpTool: {
    title: 'OTP सुरक्षा गाइड एवं अभ्यास',
    subtitle: 'जानें कि OTP कब असली है और कब धोखाधड़ी, और वास्तविक परिदृश्यों का अभ्यास करें।',
    rulesHeading: 'OTP सुरक्षा के मुख्य नियम',
    quizHeading: 'इंटरैक्टिव परिदृश्य अभ्यास',
    quizSubtitle: 'प्रत्येक स्थिति में तय करें कि कोड साझा करना सुरक्षित है या नहीं।',
    safeShareBtn: 'साझा करना सुरक्षित',
    neverShareBtn: 'कभी साझा न करें',
    correctLabel: 'सही निर्णय',
    incorrectLabel: 'सावधान — व्याख्या देखें',
    nextScenario: 'अगला परिदृश्य',
    restartQuiz: 'फिर से शुरू करें',
  },
  awarenessTool: {
    title: 'डिजिटल सुरक्षा जागरूकता',
    subtitle: 'खुद को, परिवार और बुजुर्गों को ऑनलाइन धोखाधड़ी से बचाने के लिए सरल मार्गदर्शिकाएं।',
    warningExample: 'सामान्य जाल',
    safeAction: 'सुरक्षित कदम',
    keyHabits: 'प्रमुख सुरक्षा आदतें',
  },
  helplinesTool: {
    title: 'सत्यापित हेल्पलाइन नंबर',
    subtitle: 'साइबर अपराध, वित्तीय धोखाधड़ी और ऑनलाइन उत्पीड़न की रिपोर्ट के लिए आधिकारिक नंबर।',
    searchPlaceholder: 'सेवा नाम, नंबर या समस्या खोजें...',
    goldenHourTitle: 'गोल्डन आवर नियम — तुरंत 1930 डायल करें',
    goldenHourDesc:
      'यदि UPI, कार्ड या बैंक खाते से धोखाधड़ी से पैसा कटा है, तो तुरंत 1930 पर कॉल करने से पैसा फ्रीज होने की संभावना बढ़ जाती है।',
    dialNow: 'कॉल करें',
  },
  complaintsTool: {
    title: 'डिजिटल धोखाधड़ी शिकायत कारण एवं ड्राफ्ट सहायक',
    subtitle: 'सही धोखाधड़ी श्रेणी चुनें, सबूत जुटाएं और cybercrime.gov.in के लिए लिखित शिकायत तैयार करें।',
    reasonsTab: 'शिकायत के कारण',
    draftTab: 'शिकायत ड्राफ्ट',
    savedTab: 'सहेजे गए ड्राफ्ट',
    tricksLabel: 'आम तरकीबें',
    evidenceLabel: 'एकत्र करने योग्य सबूत',
    stepsLabel: 'तत्काल कदम',
    buildDraftBtn: 'शिकायत ड्राफ्ट में उपयोग करें',
    draftHeading: 'तैयार शिकायत सारांश',
    saveDraftBtn: 'ड्राफ्ट सहेजें',
    noDrafts: 'अभी कोई शिकायत ड्राफ्ट सहेजा नहीं गया है।',
  },
  feedbackTool: {
    title: 'ऐप फीडबैक',
    subtitle: 'बताएं कि Cyber Shield आपके लिए कितना उपयोगी रहा, अनुवाद सुधार या नए फीचर्स सुझाएं।',
    formHeading: 'अपना फीडबैक साझा करें',
    ratingLabel: 'कुल रेटिंग',
    categoryLabel: 'श्रेणी',
    nameLabel: 'आपका नाम (वैकल्पिक)',
    emailLabel: 'ईमेल (वैकल्पिक)',
    messageLabel: 'आपका संदेश',
    messagePlaceholder: 'जो अच्छा लगा या जिसे बेहतर बनाया जा सकता है, उसके बारे में लिखें...',
    submitBtn: 'फीडबैक भेजें',
    thankYou: 'धन्यवाद — आपका फीडबैक सहेज लिया गया है।',
    listHeading: 'प्राप्त फीडबैक',
    avgRating: 'औसत रेटिंग',
    totalFeedback: 'कुल प्रविष्टियां',
    noFeedback: 'अभी तक कोई फीडबैक नहीं है। पहले व्यक्ति बनें।',
  },
};

function makeRegionalOverride(overrides: Partial<Omit<Translations, 'nav' | 'common' | 'overview'>> & {
  nav?: Partial<Translations['nav']>;
  common?: Partial<Translations['common']>;
  overview?: Partial<Translations['overview']>;
}): Translations {
  return {
    ...en,
    ...overrides,
    nav: { ...en.nav, ...(overrides.nav || {}) },
    common: { ...en.common, ...(overrides.common || {}) },
    overview: { ...en.overview, ...(overrides.overview || {}) },
    urlTool: { ...en.urlTool, ...(overrides.urlTool || {}) },
    messageTool: { ...en.messageTool, ...(overrides.messageTool || {}) },
    appTool: { ...en.appTool, ...(overrides.appTool || {}) },
    paymentTool: { ...en.paymentTool, ...(overrides.paymentTool || {}) },
    passwordTool: { ...en.passwordTool, ...(overrides.passwordTool || {}) },
    otpTool: { ...en.otpTool, ...(overrides.otpTool || {}) },
    awarenessTool: { ...en.awarenessTool, ...(overrides.awarenessTool || {}) },
    helplinesTool: { ...en.helplinesTool, ...(overrides.helplinesTool || {}) },
    complaintsTool: { ...en.complaintsTool, ...(overrides.complaintsTool || {}) },
    feedbackTool: { ...en.feedbackTool, ...(overrides.feedbackTool || {}) },
  };
}

const gu = makeRegionalOverride({
  brand: 'Cyber Shield',
  tagline: 'વ્યક્તિગત ડિજિટલ સુરક્ષા અને સાયબર છેતરપિંડી રક્ષણ',
  nav: {
    overview: 'ઝાંખી',
    analyzersGroup: 'સુરક્ષા સાધનો',
    guidanceGroup: 'માર્ગદર્શન અને મદદ',
    communityGroup: 'સમુદાય',
    url: 'URL અને સંદેશ તપાસક',
    app: 'એપ તપાસક',
    payment: 'ચુકવણી સુરક્ષા',
    password: 'પાસવર્ડ સુરક્ષા',
    otp: 'OTP સુરક્ષા',
    awareness: 'ડિજિટલ જાગૃતિ',
    helplines: 'હેલ્પલાઇન નંબરો',
    complaints: 'છેતરપિંડી ફરિયાદ',
    feedback: 'એપ પ્રતિસાદ',
    profile: 'મારી પ્રોફાઇલ',
    monitor: 'લાઇવ મોનિટર',
    ip: 'IP તપાસક',
    admin: 'એડમિન કેન્દ્ર',
    about: 'અપડેટ્સ અને ક્વિઝ',
  },
  common: {
    analyze: 'તપાસો',
    clear: 'સાફ કરો',
    copy: 'કોપી કરો',
    copied: 'કોપી થયું',
    emergencyCall: '1930 પર કૉલ કરો',
    language: 'ભાષા',
    safe: 'ઓછું જોખમ',
    caution: 'સાવચેતી રાખો',
    danger: 'વધુ જોખમ',
    riskScore: 'જોખમ સ્કોર',
    submit: 'સબમિટ કરો',
    search: 'શોધો',
  },
  overview: {
    heroTitle: 'કોઈપણ લિંક, સંદેશ, એપ કે ચુકવણી કરતા પહેલા તેની સુરક્ષા તપાસો.',
    heroSubtitle: 'Cyber Shield માં સાયબર સુરક્ષા તપાસ, સત્તાવાર હેલ્પલાઇન નંબરો, ફરિયાદ ડ્રાફ્ટ અને ડિજિટલ સુરક્ષા માર્ગદર્શિકા એક જ જગ્યાએ મળે છે.',
    startUrlCheck: 'URL તપાસો',
    viewHelplines: 'તાત્કાલિક હેલ્પલાઇન',
    toolsHeading: 'સુરક્ષા સાધનો અને સંસાધનો',
  },
  urlTool: { ...en.urlTool, title: 'URL તપાસક', analyzeBtn: 'URL તપાસો' },
  messageTool: { ...en.messageTool, title: 'સંદેશ તપાસક', analyzeBtn: 'સંદેશ તપાસો' },
  appTool: { ...en.appTool, title: 'એપ તપાસક', analyzeBtn: 'એપ જોખમ તપાસો' },
  paymentTool: { ...en.paymentTool, title: 'ચુકવણી સુરક્ષા', analyzeBtn: 'વ્યવહાર તપાસો' },
  passwordTool: { ...en.passwordTool, title: 'પાસવર્ડ સુરક્ષા', generateBtn: 'નવો બનાવો' },
  otpTool: { ...en.otpTool, title: 'OTP સુરક્ષા માર્ગદર્શિકા' },
  awarenessTool: { ...en.awarenessTool, title: 'ડિજિટલ સુરક્ષા જાગૃતિ' },
  helplinesTool: { ...en.helplinesTool, title: 'સત્તાવાર હેલ્પલાઇન નંબરો' },
  complaintsTool: { ...en.complaintsTool, title: 'ડિજિટલ છેતરપિંડી ફરિયાદ સહાયક' },
  feedbackTool: { ...en.feedbackTool, title: 'એપ પ્રતિસાદ', submitBtn: 'પ્રતિસાદ મોકલો' },
});

const ta = makeRegionalOverride({
  brand: 'Cyber Shield',
  tagline: 'தனிப்பட்ட டிஜிட்டல் பாதுகாப்பு மற்றும் சைபர் மோசடி தடுப்பு',
  nav: {
    overview: 'கண்ணோட்டம்',
    analyzersGroup: 'பாதுகாப்பு கருவிகள்',
    guidanceGroup: 'வழிகாட்டல் & உதவி',
    communityGroup: 'சமூகம்',
    url: 'URL & செய்தி ஆய்வாளர்',
    app: 'செயலி ஆய்வாளர்',
    payment: 'கட்டண பாதுகாப்பு',
    password: 'கடவுச்சொல் பாதுகாப்பு',
    otp: 'OTP பாதுகாப்பு',
    awareness: 'விழிப்புணர்வு',
    helplines: 'உதவி எண்கள்',
    complaints: 'மோசடி புகார்',
    feedback: 'கருத்துகள்',
    profile: 'என் சுயவிவரம்',
    monitor: 'நேரடி கண்காணிப்பு',
    ip: 'IP ஆய்வாளர்',
    admin: 'நிர்வாக மையம்',
    about: 'புதுப்பிப்புகள் & வினாடி வினா',
  },
  common: {
    analyze: 'ஆய்வு செய்',
    clear: 'அழி',
    copy: 'நகலெடு',
    copied: 'நகலெடுக்கப்பட்டது',
    emergencyCall: '1930 அழைக்கவும்',
    language: 'மொழி',
    safe: 'குறைந்த ஆபத்து',
    caution: 'எச்சரிக்கை தேவை',
    danger: 'அதிக ஆபத்து',
    riskScore: 'ஆபத்து மதிப்பெண்',
    submit: 'சமர்ப்பி',
    search: 'தேடு',
  },
  overview: {
    heroTitle: 'எந்த இணைப்பு, செய்தி, செயலி அல்லது கட்டணத்தையும் செயல்படும் முன் சரிபார்க்கவும்.',
    heroSubtitle: 'Cyber Shield தினசரி சைபர் பாதுகாப்பு சோதனைகள், அரசு உதவி எண்கள், புகார் வழிகாட்டி மற்றும் பாதுகாப்பு தகவல்களை ஒரே இடத்தில் வழங்குகிறது.',
    startUrlCheck: 'URL சரிபார்',
    viewHelplines: 'அவசர உதவி எண்கள்',
    toolsHeading: 'பாதுகாப்பு கருவிகள்',
  },
  urlTool: { ...en.urlTool, title: 'URL ஆய்வாளர்', analyzeBtn: 'URL ஆய்வு செய்' },
  messageTool: { ...en.messageTool, title: 'செய்தி ஆய்வாளர்', analyzeBtn: 'செய்தியை ஆய்வு செய்' },
  appTool: { ...en.appTool, title: 'செயலி பாதுகாப்பு ஆய்வாளர்', analyzeBtn: 'ஆபத்தை ஆய்வு செய்' },
  paymentTool: { ...en.paymentTool, title: 'கட்டண பாதுகாப்பு', analyzeBtn: 'பரிவர்த்தனையை சரிபார்' },
  passwordTool: { ...en.passwordTool, title: 'கடவுச்சொல் பாதுகாப்பு', generateBtn: 'புதியது உருவாக்கு' },
  otpTool: { ...en.otpTool, title: 'OTP பாதுகாப்பு வழிகாட்டி' },
  awarenessTool: { ...en.awarenessTool, title: 'டிஜிட்டல் பாதுகாப்பு விழிப்புணர்வு' },
  helplinesTool: { ...en.helplinesTool, title: 'அதிகாரப்பூர்வ உதவி எண்கள்' },
  complaintsTool: { ...en.complaintsTool, title: 'மோசடி புகார் வழிகாட்டி' },
  feedbackTool: { ...en.feedbackTool, title: 'பயன்பாட்டு கருத்து', submitBtn: 'கருத்தை அனுப்பு' },
});

const te = makeRegionalOverride({
  brand: 'Cyber Shield',
  tagline: 'వ్యక్తిగత డిజిటల్ భద్రత మరియు సైబర్ మోసాల రక్షణ',
  nav: {
    overview: 'అవలోకనం',
    analyzersGroup: 'భద్రతా సాధనాలు',
    guidanceGroup: 'మార్గదర్శనం & సహాయం',
    communityGroup: 'సంఘం',
    url: 'URL & సందేశ విశ్లేషకుడు',
    app: 'యాప్ విశ్లేషకుడు',
    payment: 'చెల్లింపు భద్రత',
    password: 'పాస్‌వర్డ్ భద్రత',
    otp: 'OTP భద్రత',
    awareness: 'అవగాహన',
    helplines: 'హెల్ప్‌లైన్ నంబర్లు',
    complaints: 'మోసం ఫిర్యాదు',
    feedback: 'యాప్ ఫీడ్‌బ్యాక్',
    profile: 'నా ప్రొఫైల్',
    monitor: 'లైవ్ మానిటర్',
    ip: 'IP తనిఖీ',
    admin: 'అడ్మిన్ కేంద్రం',
    about: 'అప్‌డేట్లు & క్విజ్',
  },
  common: {
    analyze: 'విశ్లేషించు',
    clear: 'క్లియర్',
    copy: 'కాపీ',
    copied: 'కాపీ అయింది',
    emergencyCall: '1930 కు కాల్ చేయండి',
    language: 'భాష',
    safe: 'తక్కువ ప్రమాదం',
    caution: 'జాగ్రత్త అవసరం',
    danger: 'అధిక ప్రమాదం',
    riskScore: 'ప్రమాద స్కోర్',
    submit: 'సమర్పించు',
    search: 'వెతకండి',
  },
  overview: {
    heroTitle: 'ఏదైనా లింక్, సందేశం, యాప్ లేదా చెల్లింపు చేసే ముందు భద్రతను పరిశీలించండి.',
    heroSubtitle: 'Cyber Shield సైబర్ భద్రతా తనిఖీలు, ధృవీకరించిన హెల్ప్‌లైన్ నంబర్లు, ఫిర్యాదు డ్రాఫ్ట్ మరియు డిజిటల్ భద్రతా మార్గదర్శకాలను ఒకే చోట అందిస్తుంది.',
    startUrlCheck: 'URL తనిఖీ చేయండి',
    viewHelplines: 'అత్యవసర హెల్ప్‌లైన్లు',
    toolsHeading: 'భద్రతా సాధనాలు',
  },
  urlTool: { ...en.urlTool, title: 'URL విశ్లేషకుడు', analyzeBtn: 'URL తనిఖీ చేయండి' },
  messageTool: { ...en.messageTool, title: 'సందేశ విశ్లేషకుడు', analyzeBtn: 'సందేశాన్ని తనిఖీ చేయండి' },
  appTool: { ...en.appTool, title: 'యాప్ భద్రతా విశ్లేషకుడు', analyzeBtn: 'యాప్ ప్రమాదాన్ని తనిఖీ చేయండి' },
  paymentTool: { ...en.paymentTool, title: 'చెల్లింపు భద్రత', analyzeBtn: 'లావాదేవీని తనిఖీ చేయండి' },
  passwordTool: { ...en.passwordTool, title: 'పాస్‌వర్డ్ భద్రత', generateBtn: 'కొత్తది రూపొందించండి' },
  otpTool: { ...en.otpTool, title: 'OTP భద్రతా మార్గదర్శి' },
  awarenessTool: { ...en.awarenessTool, title: 'డిజిటల్ భద్రతా అవగాహన' },
  helplinesTool: { ...en.helplinesTool, title: 'ధృవీకరించిన హెల్ప్‌లైన్ నంబర్లు' },
  complaintsTool: { ...en.complaintsTool, title: 'డిజిటల్ మోసం ఫిర్యాదు సహాయకుడు' },
  feedbackTool: { ...en.feedbackTool, title: 'యాప్ ఫీడ్‌బ్యాక్', submitBtn: 'ఫీడ్‌బ్యాక్ పంపండి' },
});

const kn = makeRegionalOverride({
  brand: 'Cyber Shield',
  tagline: 'ವೈಯಕ್ತಿಕ ಡಿಜಿಟಲ್ ಸುರಕ್ಷತೆ ಮತ್ತು ಸೈಬರ್ ವಂಚನೆ ರಕ್ಷಣೆ',
  nav: {
    overview: 'ಅವಲೋಕನ',
    analyzersGroup: 'ಸುರಕ್ಷತಾ ಸಾಧನಗಳು',
    guidanceGroup: 'ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಸಹಾಯ',
    communityGroup: 'ಸಮುದಾಯ',
    url: 'URL & ಸಂದೇಶ ವಿಶ್ಲೇಷಕ',
    app: 'ಆ್ಯಪ್ ವಿಶ್ಲೇಷಕ',
    payment: 'ಪಾವತಿ ಸುರಕ್ಷತೆ',
    password: 'ಪಾಸ್‌ವರ್ಡ್ ಸುರಕ್ಷತೆ',
    otp: 'OTP ಸುರಕ್ಷತೆ',
    awareness: 'ಜಾಗೃತಿ',
    helplines: 'ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆಗಳು',
    complaints: 'ವಂಚನೆ ದೂರು',
    feedback: 'ಆ್ಯಪ್ ಪ್ರತಿಕ್ರಿಯೆ',
    profile: 'ನನ್ನ ಪ್ರೊಫೈಲ್',
    monitor: 'ಲೈವ್ ಮಾನಿಟರ್',
    ip: 'IP ಪರಿಶೀಲಕ',
    admin: 'ಅಡ್ಮಿನ್ ಕೇಂದ್ರ',
    about: 'ಅಪ್‌ಡೇಟ್ಸ್ & ಕ್ವಿಜ್',
  },
  common: {
    analyze: 'ಪರಿಶೀಲಿಸಿ',
    clear: 'ತೆರವುಗೊಳಿಸಿ',
    copy: 'ನಕಲಿಸಿ',
    copied: 'ನಕಲಿಸಲಾಗಿದೆ',
    emergencyCall: '1930 ಗೆ ಕರೆ ಮಾಡಿ',
    language: 'ಭಾಷೆ',
    safe: 'ಕಡಿಮೆ ಅಪಾಯ',
    caution: 'ಎಚ್ಚರಿಕೆ ಅಗತ್ಯ',
    danger: 'ಹೆಚ್ಚಿನ ಅಪಾಯ',
    riskScore: 'ಅಪಾಯದ ಅಂಕ',
    submit: 'ಸಲ್ಲಿಸಿ',
    search: 'ಹುಡುಕಿ',
  },
  overview: {
    heroTitle: 'ಯಾವುದೇ ಲಿಂಕ್, ಸಂದೇಶ, ಆ್ಯಪ್ ಅಥವಾ ಪಾವತಿ ಮಾಡುವ ಮೊದಲು ಅದರ ಸುರಕ್ಷತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.',
    heroSubtitle: 'Cyber Shield ಸೈಬರ್ ಸುರಕ್ಷತಾ ಪರಿಶೀಲನೆಗಳು, ಅಧಿಕೃತ ಸಹಾಯವಾಣಿಗಳು, ದೂರು ಕರಡು ಮತ್ತು ಡಿಜಿಟಲ್ ಸುರಕ್ಷತಾ ಮಾರ್ಗದರ್ಶಿಗಳನ್ನು ಒಂದೇ ಕಡೆ ಒದಗಿಸುತ್ತದೆ.',
    startUrlCheck: 'URL ಪರಿಶೀಲಿಸಿ',
    viewHelplines: 'ತುರ್ತು ಸಹಾಯವಾಣಿಗಳು',
    toolsHeading: 'ಸುರಕ್ಷತಾ ಸಾಧನಗಳು',
  },
  urlTool: { ...en.urlTool, title: 'URL ವಿಶ್ಲೇಷಕ', analyzeBtn: 'URL ಪರಿಶೀಲಿಸಿ' },
  messageTool: { ...en.messageTool, title: 'ಸಂದೇಶ ವಿಶ್ಲೇಷಕ', analyzeBtn: 'ಸಂದೇಶ ಪರಿಶೀಲಿಸಿ' },
  appTool: { ...en.appTool, title: 'ಆ್ಯಪ್ ಸುರಕ್ಷತಾ ವಿಶ್ಲೇಷಕ', analyzeBtn: 'ಅಪಾಯ ಪರಿಶೀಲಿಸಿ' },
  paymentTool: { ...en.paymentTool, title: 'ಪಾವತಿ ಸುರಕ್ಷತೆ', analyzeBtn: 'ವಹಿವಾಟು ಪರಿಶೀಲಿಸಿ' },
  passwordTool: { ...en.passwordTool, title: 'ಪಾಸ್‌ವರ್ಡ್ ಸುರಕ್ಷತೆ', generateBtn: 'ಹೊಸದನ್ನು ರಚಿಸಿ' },
  otpTool: { ...en.otpTool, title: 'OTP ಸುರಕ್ಷತಾ ಮಾರ್ಗದರ್ಶಿ' },
  awarenessTool: { ...en.awarenessTool, title: 'ಡಿಜಿಟಲ್ ಸುರಕ್ಷತಾ ಜಾಗೃತಿ' },
  helplinesTool: { ...en.helplinesTool, title: 'ಅಧಿಕೃತ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆಗಳು' },
  complaintsTool: { ...en.complaintsTool, title: 'ಡಿಜಿಟಲ್ ವಂಚನೆ ದೂರು ಸಹಾಯಕ' },
  feedbackTool: { ...en.feedbackTool, title: 'ಆ್ಯಪ್ ಪ್ರತಿಕ್ರಿಯೆ', submitBtn: 'ಪ್ರತಿಕ್ರಿಯೆ ಕಳುಹಿಸಿ' },
});

const bn = makeRegionalOverride({
  brand: 'Cyber Shield',
  tagline: 'ব্যক্তিগত ডিজিটাল নিরাপত্তা ও সাইবার প্রতারণা সুরক্ষা',
  nav: {
    overview: 'সারসংক্ষেপ',
    analyzersGroup: 'নিরাপত্তা সরঞ্জাম',
    guidanceGroup: 'নির্দেশিকা ও সহায়তা',
    communityGroup: 'সম্প্রদায়',
    url: 'URL ও বার্তা বিশ্লেষক',
    app: 'অ্যাপ বিশ্লেষক',
    payment: 'পেমেন্ট নিরাপত্তা',
    password: 'পাসওয়ার্ড নিরাপত্তা',
    otp: 'OTP নিরাপত্তা',
    awareness: 'ডিজিটাল সচেতনতা',
    helplines: 'হেল্পলাইন নম্বর',
    complaints: 'প্রতারণা অভিযোগ',
    feedback: 'অ্যাপ মতামত',
    profile: 'আমার প্রোফাইল',
    monitor: 'লাইভ মনিটর',
    ip: 'IP পরীক্ষক',
    admin: 'অ্যাডমিন কেন্দ্র',
    about: 'আপডেট ও কুইজ',
  },
  common: {
    analyze: 'বিশ্লেষণ করুন',
    clear: 'মুছুন',
    copy: 'কপি করুন',
    copied: 'কপি হয়েছে',
    emergencyCall: '1930 নম্বরে কল করুন',
    language: 'ভাষা',
    safe: 'কম ঝুঁকি',
    caution: 'সতর্কতা প্রয়োজন',
    danger: 'উচ্চ ঝুঁকি',
    riskScore: 'ঝুঁকির স্কোর',
    submit: 'জমা দিন',
    search: 'খুঁজুন',
  },
  overview: {
    heroTitle: 'যেকোনো লিঙ্ক, বার্তা, অ্যাপ বা পেমেন্ট করার আগে তার নিরাপত্তা যাচাই করুন।',
    heroSubtitle: 'Cyber Shield সাইবার নিরাপত্তা পরীক্ষা, যাচাইকৃত হেল্পলাইন, অভিযোগের খসড়া এবং ডিজিটাল সুরক্ষা নির্দেশিকা এক জায়গায় এনে দেয়।',
    startUrlCheck: 'URL যাচাই করুন',
    viewHelplines: 'জরুরি হেল্পলাইন',
    toolsHeading: 'নিরাপত্তা সরঞ্জাম',
  },
  urlTool: { ...en.urlTool, title: 'URL বিশ্লেষক', analyzeBtn: 'URL যাচাই করুন' },
  messageTool: { ...en.messageTool, title: 'বার্তা বিশ্লেষক', analyzeBtn: 'বার্তা যাচাই করুন' },
  appTool: { ...en.appTool, title: 'অ্যাপ নিরাপত্তা বিশ্লেষক', analyzeBtn: 'ঝুঁকি যাচাই করুন' },
  paymentTool: { ...en.paymentTool, title: 'পেমেন্ট নিরাপত্তা', analyzeBtn: 'লেনদেন যাচাই করুন' },
  passwordTool: { ...en.passwordTool, title: 'পাসওয়ার্ড নিরাপত্তা', generateBtn: 'নতুন তৈরি করুন' },
  otpTool: { ...en.otpTool, title: 'OTP নিরাপত্তা নির্দেশিকা' },
  awarenessTool: { ...en.awarenessTool, title: 'ডিজিটাল নিরাপত্তা সচেতনতা' },
  helplinesTool: { ...en.helplinesTool, title: 'যাচাইকৃত হেল্পলাইন নম্বর' },
  complaintsTool: { ...en.complaintsTool, title: 'প্রতারণা অভিযোগ সহায়ক' },
  feedbackTool: { ...en.feedbackTool, title: 'অ্যাপ মতামত', submitBtn: 'মতামত পাঠান' },
});

export const TRANSLATIONS: Record<LanguageCode, Translations> = {
  en,
  mr,
  hi,
  gu,
  ta,
  te,
  kn,
  bn,
};
