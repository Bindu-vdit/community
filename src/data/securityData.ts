import type { AppPermissionDef, LanguageCode } from '../types';

export const LANGUAGE_OPTIONS: { code: LanguageCode; name: string; nativeName: string }[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
];

export const HERO_IMAGE = '/src/assets/images/hero_digital_shield_1798557806527.jpg';
export const GUIDE_UPI_IMAGE = '/src/assets/images/guide_upi_safety_1798557808087.jpg';
export const GUIDE_OTP_IMAGE = '/src/assets/images/guide_otp_privacy_1798557807331.jpg';

export const SLIDE_THREAT_INTEL = '/src/assets/images/slide_threat_intel_1798559696348.jpg';
export const SLIDE_AI_SECURITY = '/src/assets/images/slide_ai_security_1798559698085.jpg';
export const SLIDE_RANSOMWARE_SHIELD = '/src/assets/images/slide_ransomware_shield_1798559698475.jpg';
export const SLIDE_PHISHING_DETECT = '/src/assets/images/slide_phishing_detect_1798559698370.jpg';
export const SLIDE_NETWORK_MONITOR = '/src/assets/images/slide_network_monitor_1798559698917.jpg';
export const SLIDE_DATA_PRIVACY = '/src/assets/images/slide_data_privacy_1798559699122.jpg';

export const APP_PERMISSIONS: AppPermissionDef[] = [
  {
    id: 'BIND_ACCESSIBILITY_SERVICE',
    label: 'Accessibility Service',
    group: 'spyware',
    riskWeight: 32,
    description: 'Can read screen content, capture passwords/OTPs, and tap buttons automatically.',
  },
  {
    id: 'READ_SMS',
    label: 'Read SMS',
    group: 'financial',
    riskWeight: 25,
    description: 'Can read incoming OTPs, bank alerts, and private messages.',
  },
  {
    id: 'RECEIVE_SMS',
    label: 'Receive / Intercept SMS',
    group: 'financial',
    riskWeight: 24,
    description: 'Can silently intercept incoming verification texts in real time.',
  },
  {
    id: 'SEND_SMS',
    label: 'Send SMS',
    group: 'financial',
    riskWeight: 20,
    description: 'Can send paid SMS messages or trigger UPI SIM-binding requests.',
  },
  {
    id: 'REQUEST_INSTALL_PACKAGES',
    label: 'Install Unknown Apps',
    group: 'system',
    riskWeight: 26,
    description: 'Can drop and install secondary malware APKs on your device.',
  },
  {
    id: 'SYSTEM_ALERT_WINDOW',
    label: 'Draw Over Other Apps',
    group: 'spyware',
    riskWeight: 20,
    description: 'Can display fake banking login screens on top of genuine apps.',
  },
  {
    id: 'BIND_NOTIFICATION_LISTENER_SERVICE',
    label: 'Notification Access',
    group: 'financial',
    riskWeight: 22,
    description: 'Can read every notification including OTP codes and WhatsApp previews.',
  },
  {
    id: 'BIND_DEVICE_ADMIN',
    label: 'Device Administrator',
    group: 'system',
    riskWeight: 24,
    description: 'Makes the app difficult to uninstall and can lock or wipe the phone.',
  },
  {
    id: 'READ_CONTACTS',
    label: 'Read Contacts',
    group: 'sensitive',
    riskWeight: 14,
    description: 'Frequently abused by predatory loan apps to harass family and friends.',
  },
  {
    id: 'READ_CALL_LOG',
    label: 'Read Call Log',
    group: 'sensitive',
    riskWeight: 16,
    description: 'Reveals who you call and how often; restricted for ordinary apps.',
  },
  {
    id: 'RECORD_AUDIO',
    label: 'Microphone / Record Audio',
    group: 'spyware',
    riskWeight: 16,
    description: 'Can listen to calls or surrounding conversations if abused.',
  },
  {
    id: 'CAMERA',
    label: 'Camera',
    group: 'sensitive',
    riskWeight: 8,
    description: 'Can capture photos or video; verify if truly needed for app purpose.',
  },
  {
    id: 'READ_MEDIA_IMAGES',
    label: 'Photos & Gallery',
    group: 'sensitive',
    riskWeight: 11,
    description: 'Can access personal photos, ID card scans, and screenshots.',
  },
  {
    id: 'ACCESS_FINE_LOCATION',
    label: 'Precise GPS Location',
    group: 'sensitive',
    riskWeight: 9,
    description: 'Tracks exact physical location continuously.',
  },
  {
    id: 'READ_PHONE_STATE',
    label: 'Phone State & SIM Info',
    group: 'sensitive',
    riskWeight: 8,
    description: 'Reads IMEI/device identifiers and carrier call state.',
  },
  {
    id: 'CALL_PHONE',
    label: 'Make Phone Calls',
    group: 'financial',
    riskWeight: 12,
    description: 'Can initiate calls or USSD forwarding codes silently.',
  },
  {
    id: 'QUERY_ALL_PACKAGES',
    label: 'View All Installed Apps',
    group: 'spyware',
    riskWeight: 14,
    description: 'Detects which banking, crypto, or security apps you use.',
  },
  {
    id: 'WRITE_SETTINGS',
    label: 'Modify System Settings',
    group: 'system',
    riskWeight: 12,
    description: 'Can alter screen lock, brightness, or system security defaults.',
  },
  {
    id: 'INTERNET',
    label: 'Full Network / Internet',
    group: 'normal',
    riskWeight: 2,
    description: 'Standard for online apps, but required to exfiltrate stolen data.',
  },
  {
    id: 'POST_NOTIFICATIONS',
    label: 'Show Notifications',
    group: 'normal',
    riskWeight: 1,
    description: 'Standard permission to display app alerts.',
  },
];

export interface HelplineItem {
  id: string;
  name: string;
  number: string;
  secondary?: string;
  category: 'cyber' | 'banking' | 'emergency' | 'women_child' | 'telecom';
  hours: string;
  description: string;
  url?: string;
}

export const HELPLINES: HelplineItem[] = [
  {
    id: 'cyber-1930',
    name: 'National Cyber Crime Helpline',
    number: '1930',
    category: 'cyber',
    hours: '24 × 7 · Toll-free',
    description:
      'Call immediately in the golden hour after any UPI, bank, card, or online financial fraud to freeze transferred funds.',
    url: 'https://cybercrime.gov.in',
  },
  {
    id: 'cyber-portal',
    name: 'National Cyber Crime Reporting Portal',
    number: 'cybercrime.gov.in',
    category: 'cyber',
    hours: '24 × 7 · Online filing',
    description:
      'Official Government of India portal to report financial fraud, identity theft, cyberbullying, and online harassment.',
    url: 'https://cybercrime.gov.in',
  },
  {
    id: 'emergency-112',
    name: 'National Emergency Response',
    number: '112',
    category: 'emergency',
    hours: '24 × 7 · Toll-free',
    description:
      'Single emergency number across India for police, fire, ambulance, or urgent physical safety threats.',
  },
  {
    id: 'women-181',
    name: 'Women Helpline',
    number: '181',
    secondary: '1091',
    category: 'women_child',
    hours: '24 × 7 · Toll-free',
    description:
      'Immediate assistance for women facing online stalking, morphing, blackmail, sextortion, or domestic threats.',
  },
  {
    id: 'child-1098',
    name: 'Childline India',
    number: '1098',
    category: 'women_child',
    hours: '24 × 7 · Toll-free',
    description:
      'Confidential helpline for children experiencing online exploitation, cyberbullying, or unsafe contact.',
  },
  {
    id: 'rbi-ombudsman',
    name: 'RBI Integrated Ombudsman',
    number: '14448',
    category: 'banking',
    hours: 'Mon–Sat · Banking hours',
    description:
      'Escalate unresolved bank, credit card, debit card, or UPI fraud disputes if your bank does not respond within 30 days.',
    url: 'https://cms.rbi.org.in',
  },
  {
    id: 'sanchar-saathi',
    name: 'Sanchar Saathi (Chakshu & CEIR)',
    number: 'sancharsaathi.gov.in',
    category: 'telecom',
    hours: '24 × 7 · Online portal',
    description:
      'Report suspected fraud calls/SMS via Chakshu, check SIM cards issued in your name, and block lost or stolen phones.',
    url: 'https://sancharsaathi.gov.in',
  },
  {
    id: 'cert-in',
    name: 'CERT-In Incident Response',
    number: '1800-11-4949',
    category: 'cyber',
    hours: '24 × 7 · Technical desk',
    description:
      'Report malware, ransomware, data breaches, and institutional cybersecurity vulnerabilities in India.',
    url: 'https://www.cert-in.org.in',
  },
  {
    id: 'npci-upi',
    name: 'NPCI UPI Help & Dispute Info',
    number: '1800-120-1740',
    category: 'banking',
    hours: '24 × 7 · Customer desk',
    description:
      'Guidance for failed UPI transactions, unauthorized collect requests, and DigiSaathi digital payment support.',
    url: 'https://www.npci.org.in',
  },
];

export interface FraudReasonItem {
  id: string;
  category: string;
  title: string;
  severity: 'High' | 'Critical' | 'Moderate';
  description: string;
  commonTricks: string[];
  evidenceNeeded: string[];
  immediateSteps: string[];
}

export const FRAUD_REASONS: FraudReasonItem[] = [
  {
    id: 'upi_fraud',
    category: 'Financial Fraud',
    title: 'UPI / QR Code / Collect Request Fraud',
    severity: 'Critical',
    description:
      'Money debited via fake QR codes, deceptive UPI collect requests, or instructions to enter a UPI PIN to "receive" payment.',
    commonTricks: [
      'Buyer on marketplace sends QR code claiming it will credit money',
      'Fake refund link from e-commerce or courier customer care',
      'Impersonator sends a collect request labeled as cashback',
    ],
    evidenceNeeded: [
      '12-digit UTR / UPI Transaction ID',
      'Bank or UPI app debit screenshot',
      'Fraudster UPI ID, phone number, and chat history',
    ],
    immediateSteps: [
      'Dial 1930 immediately within the first 2 hours',
      'Raise a dispute inside your UPI app (GPay / PhonePe / Paytm)',
      'Submit written report at cybercrime.gov.in with UTR details',
    ],
  },
  {
    id: 'digital_arrest',
    category: 'Impersonation',
    title: 'Digital Arrest / Police / Customs Scam',
    severity: 'Critical',
    description:
      'Scammers pose as Police, CBI, ED, or Customs officers on video calls, claiming an illegal parcel or Aadhaar misuse, demanding money for "verification".',
    commonTricks: [
      'Video call showing fake police station backdrop and uniform',
      'Fake arrest warrant PDF sent on WhatsApp',
      'Forcing victim to stay on camera and transfer savings to "safe account"',
    ],
    evidenceNeeded: [
      'Phone numbers and caller video call screenshots',
      'Fake warrant documents or WhatsApp messages',
      'Bank transfer receipts and beneficiary account details',
    ],
    immediateSteps: [
      'Disconnect immediately — law enforcement never conducts digital arrests',
      'Call 1930 if any money was transferred',
      'Report the caller number on Sanchar Saathi Chakshu portal',
    ],
  },
  {
    id: 'otp_phishing',
    category: 'Banking & KYC',
    title: 'OTP / Bank KYC / Card Phishing',
    severity: 'Critical',
    description:
      'SMS or calls warning that your bank account, SIM card, or electricity connection will be blocked unless you update KYC or share an OTP.',
    commonTricks: [
      'SMS with shortened link urging urgent PAN or KYC update',
      'Fake bank executive asking for OTP to cancel unauthorized debit',
      'APK file named "SBI_KYC.apk" or "Electricity_Bill.apk"',
    ],
    evidenceNeeded: [
      'Full phishing SMS with sender header and URL',
      'Call logs and approximate time of fraud call',
      'Bank SMS alerts showing unauthorized debits',
    ],
    immediateSteps: [
      'Block your debit/credit card and reset net banking password immediately',
      'Call your bank fraud helpline and 1930',
      'Factory reset the phone if any unknown APK was installed',
    ],
  },
  {
    id: 'investment_scam',
    category: 'Financial Fraud',
    title: 'Fake Trading / Investment / Crypto Scam',
    severity: 'Critical',
    description:
      'WhatsApp or Telegram groups promising guaranteed high stock market, IPO, or crypto returns using fake trading apps displaying fabricated profits.',
    commonTricks: [
      'Small initial profits allowed to build trust',
      'Fake dashboard showing massive balance locked behind "tax" or "withdrawal fee"',
      'Celebrity deepfake videos endorsing instant returns',
    ],
    evidenceNeeded: [
      'Telegram/WhatsApp group invite link and admin phone numbers',
      'Name/URL of the fake trading app or website',
      'All bank transfer and UPI transaction receipts',
    ],
    immediateSteps: [
      'Stop sending any additional "withdrawal fee" or "tax" payments',
      'Preserve screenshots before leaving or reporting the group',
      'File a detailed complaint on cybercrime.gov.in and call 1930',
    ],
  },
  {
    id: 'job_task_scam',
    category: 'Employment Scam',
    title: 'Part-Time Job / Telegram Task Scam',
    severity: 'High',
    description:
      'Offers of easy daily income for liking videos, rating hotels, or completing prepaid tasks that escalate into large deposit demands.',
    commonTricks: [
      '₹150–₹500 paid initially for simple YouTube likes',
      'Victim added to Telegram task group with planted fake members',
      'Large "prepaid merchant task" freezes account balance',
    ],
    evidenceNeeded: [
      'Initial job offer message and recruiter number',
      'Telegram usernames and task website URL',
      'Screenshots of every deposit made',
    ],
    immediateSteps: [
      'Do not pay any money to unlock pending earnings',
      'Report bank transfers to 1930 right away',
      'Block and report the sender accounts',
    ],
  },
  {
    id: 'loan_harassment',
    category: 'Extortion & Apps',
    title: 'Predatory Instant Loan App Harassment',
    severity: 'High',
    description:
      'Unregistered loan apps siphon contacts and gallery photos to blackmail borrowers with fabricated defamation messages even after repayment.',
    commonTricks: [
      'Disbursing tiny loan without consent after downloading APK',
      'Sending morphed images to family and work contacts',
      'Abusive recovery calls from rotating virtual numbers',
    ],
    evidenceNeeded: [
      'App name, download link/APK source, and permissions granted',
      'Loan disbursement SMS and repayment proofs',
      'Screenshots of threatening messages sent to you or contacts',
    ],
    immediateSteps: [
      'Revoke all app permissions and uninstall the app after backing up evidence',
      'Alert family/contacts briefly that your phone data was misused',
      'File complaint on cybercrime.gov.in and RBI Sachet portal',
    ],
  },
  {
    id: 'remote_access',
    category: 'Malware & Takeover',
    title: 'Remote Access / Screen-Sharing Fraud',
    severity: 'Critical',
    description:
      'Fraudsters pretending to be customer support ask you to install AnyDesk, TeamViewer, or QuickSupport to "solve an issue" while silently draining your account.',
    commonTricks: [
      'Fake toll-free customer care number listed on search engines',
      'Asking victim to type ₹1 or ₹10 inside banking app during screen share',
      'Reading OTPs displayed on the victim’s screen in real time',
    ],
    evidenceNeeded: [
      'Remote app ID / session logs if visible',
      'Website or ad where you found the fake customer care number',
      'Bank statements and call recording/logs',
    ],
    immediateSteps: [
      'Turn off mobile data/Wi-Fi immediately to sever remote control',
      'Uninstall the remote-access app and change banking passwords from another device',
      'Call 1930 and report fraudulent debits',
    ],
  },
  {
    id: 'social_account_hack',
    category: 'Identity & Privacy',
    title: 'Social Media / WhatsApp Impersonation & Hack',
    severity: 'High',
    description:
      'Attackers hijack WhatsApp, Instagram, or Facebook accounts (often via forwarded OTPs or fake voting links) to beg contacts for urgent money.',
    commonTricks: [
      'Friend asks for a 6-digit verification code "sent by mistake"',
      'Fake poll/wedding invite APK or phishing login link',
      'Duplicate profile messaging relatives with medical emergency story',
    ],
    evidenceNeeded: [
      'Profile URL / handle and phone number of the impersonator',
      'Screenshots of messages sent to friends asking for money',
      'Email/SMS showing unauthorized login alert',
    ],
    immediateSteps: [
      'Enable Two-Step Verification on WhatsApp, email, and social accounts',
      'Inform friends via a different channel not to transfer money',
      'Report account takeover via platform recovery and cybercrime.gov.in',
    ],
  },
  {
    id: 'sextortion',
    category: 'Extortion & Privacy',
    title: 'Sextortion / Video Call Blackmail',
    severity: 'Critical',
    description:
      'Scammers initiate unsolicited video calls, record manipulated explicit clips, and threaten to share them with family or social media unless paid repeatedly.',
    commonTricks: [
      'Incoming video call from unknown number followed by instant recording',
      'Fake "YouTube/Police officer" calling afterwards demanding hush money',
      'Repeated extortion even after the first payment',
    ],
    evidenceNeeded: [
      'Screenshots of blackmail messages, caller number, and demanded UPI ID',
      'Social media profile links used for threats',
      'Payment receipts if any amount was sent',
    ],
    immediateSteps: [
      'Never pay — paying almost always triggers more demands',
      'Lock down social media privacy and stop replying immediately',
      'Call 1930 (or 181 for women) and report confidentially at cybercrime.gov.in',
    ],
  },
  {
    id: 'sim_swap',
    category: 'Telecom & Identity',
    title: 'SIM Swap / E-SIM Hijack Fraud',
    severity: 'Critical',
    description:
      'Fraudsters obtain a duplicate SIM for your mobile number so they can intercept all banking OTPs while your phone suddenly shows "No Service".',
    commonTricks: [
      'Repeated missed calls before sudden loss of network signal',
      'SMS requesting confirmation to upgrade from 4G to 5G or e-SIM',
      'Phishing call gathering DOB, Aadhaar, and SIM number',
    ],
    evidenceNeeded: [
      'Exact timestamp when mobile network stopped working',
      'Telecom provider e-SIM/SIM replacement SMS alerts',
      'Unauthorized bank transaction alerts',
    ],
    immediateSteps: [
      'Contact your telecom carrier from another phone immediately to freeze the SIM',
      'Freeze net banking and card access with your bank',
      'Call 1930 and file a complaint at cybercrime.gov.in',
    ],
  },
];

export interface AwarenessModule {
  id: string;
  title: string;
  readTime: string;
  category: string;
  summary: string;
  keyPoints: string[];
  warningExample: string;
  safeAction: string;
  image?: string;
}

export const AWARENESS_MODULES: AwarenessModule[] = [
  {
    id: 'upi-golden-rule',
    title: 'The Golden Rule of UPI & QR Codes',
    readTime: '3 min read',
    category: 'Payment Safety',
    summary:
      'You never need to scan a QR code or enter your UPI PIN to receive money. Entering a PIN strictly authorizes money leaving your account.',
    keyPoints: [
      'Always read the app screen: "You are paying" vs "Request received".',
      'Verify the recipient’s registered banking name before confirming.',
      'Decline unknown collect requests immediately and block the sender.',
      'Disable auto-pay mandates you do not recognize inside your UPI app.',
    ],
    warningExample: 'A marketplace buyer sends a QR image saying "Scan and enter PIN to receive ₹8,500".',
    safeAction: 'Decline immediately. Only share your own UPI ID or receive-only QR code to accept payments.',
    image: GUIDE_UPI_IMAGE,
  },
  {
    id: 'otp-defense',
    title: 'OTP, PIN & CVV Zero-Trust Habits',
    readTime: '2 min read',
    category: 'Account Security',
    summary:
      'Treat every OTP like the physical key to your bank vault. Banks, police, courier companies, and delivery agents never ask for OTPs over a phone call.',
    keyPoints: [
      'Read the entire SMS aloud: notice whether it says "Debit", "Login", or "Device Registration".',
      'Never forward an SMS or read a 6-digit WhatsApp code to a stranger or friend calling unexpectedly.',
      'Enable SIM Lock PIN in phone settings to protect against physical SIM theft.',
      'Use an authenticator app instead of SMS OTP wherever banking or email supports it.',
    ],
    warningExample: 'Caller claims they accidentally booked a recharge on your number and asks for the 6-digit OTP.',
    safeAction: 'Hang up calmly. Do not read, copy, or forward the verification code to anyone.',
    image: GUIDE_OTP_IMAGE,
  },
  {
    id: 'phishing-links',
    title: 'Spotting Look-Alike Phishing URLs',
    readTime: '3 min read',
    category: 'Link Safety',
    summary:
      'Attack domains copy trusted brands using subtle misspellings, hyphens, extra subdomains, and cheap endings like .xyz, .top, or .click.',
    keyPoints: [
      'Read the domain strictly to the left of the first single slash (/).',
      'Official Indian government websites almost always end in .gov.in or .nic.in.',
      'Shortened links (bit.ly, tinyurl) hide the real destination — inspect before opening.',
      'Urgency ("24 hours left", "account blocked") is designed to stop you from reading closely.',
    ],
    warningExample: 'https://sbi-kyc-update.verify-login.xyz/pan-check',
    safeAction: 'Never tap links in urgent SMS messages. Open your official banking app or type the URL directly.',
  },
  {
    id: 'apk-sideloading',
    title: 'Dangers of WhatsApp & SMS APK Files',
    readTime: '3 min read',
    category: 'App Security',
    summary:
      'Scammers now send harmful Android .apk files disguised as wedding invitations, traffic e-challans, electricity bills, or bank KYC updates.',
    keyPoints: [
      'Real invitations, receipts, and challans are never .apk installer files.',
      'Keep "Install unknown apps" disabled for WhatsApp, Telegram, and browsers.',
      'Watch out for Accessibility Service requests — legitimate viewer apps never need them.',
      'Keep Google Play Protect enabled and scan apps regularly.',
    ],
    warningExample: 'Message on WhatsApp: "Rohan Wedding Invitation.apk (4.2 MB) — Please open to see venue!"',
    safeAction: 'Do not download or install. Ask the sender via a phone call — their account may be hacked.',
  },
  {
    id: 'digital-arrest-awareness',
    title: 'Defending Against Digital Arrest Scams',
    readTime: '4 min read',
    category: 'Social Engineering',
    summary:
      'No police agency, CBI, ED, or court in India conducts arrests, trials, or financial verification over WhatsApp video calls.',
    keyPoints: [
      'Real officials send written legal notices through verified physical or official channels.',
      'Scammers create panic using fake uniforms, logos, and background sirens.',
      'Never transfer funds into a "RBI verification" or "secret safe account".',
      'Call a trusted family member immediately to break the psychological isolation.',
    ],
    warningExample: 'Video caller claims a parcel in your name contained contraband and orders you to stay on camera for 6 hours.',
    safeAction: 'Disconnect the call immediately and verify independently with your local police station or dial 1930.',
  },
  {
    id: 'device-hygiene',
    title: 'Everyday Phone & Family Cyber Hygiene',
    readTime: '3 min read',
    category: 'Best Practices',
    summary:
      'Simple preventive habits eliminate over 90% of common consumer cyber threats for both young adults and senior citizens.',
    keyPoints: [
      'Use unique, long passphrases (12+ characters) for email, banking, and social accounts.',
      'Turn on Two-Step Verification in WhatsApp with a separate 6-digit PIN.',
      'Avoid using public Wi-Fi for net banking or UPI transactions.',
      'Share the 1930 helpline number with elderly parents and save it in contacts.',
    ],
    warningExample: 'Reusing the exact same password across email, shopping apps, and banking portals.',
    safeAction: 'Change your primary email and banking passwords first, then enable 2FA everywhere.',
  },
];

export interface OtpScenario {
  id: string;
  situation: string;
  question: string;
  isSafeToShare: boolean;
  explanation: string;
}

export const OTP_SCENARIOS: OtpScenario[] = [
  {
    id: 'bank-cancel',
    situation: 'A caller claiming to be from your bank says ₹49,000 is being debited and asks for the OTP to cancel it.',
    question: 'Should you share the OTP?',
    isSafeToShare: false,
    explanation: 'Never. Sharing that OTP actually approves the unauthorized debit. Hang up and call the number printed on the back of your card.',
  },
  {
    id: 'delivery-box',
    situation: 'A delivery agent stands at your door handing you a prepaid parcel you personally ordered and asks for the delivery confirmation OTP.',
    question: 'Is this safe to share?',
    isSafeToShare: true,
    explanation: 'Yes — only after physically verifying the package matches your order and confirming the SMS specifically says "delivery verification" (never "bank", "debit", or "login").',
  },
  {
    id: 'friend-whatsapp',
    situation: 'An old friend messages on WhatsApp: "I accidentally entered your number for a code, please send me the 6-digit number you just got."',
    question: 'Should you send the code?',
    isSafeToShare: false,
    explanation: 'No. Your friend’s account is likely hijacked. That 6-digit code will transfer your own WhatsApp account to the attacker.',
  },
  {
    id: 'customer-refund',
    situation: 'You called a number found in Google search results for a refund. The agent asks for an OTP to verify your bank refund.',
    question: 'Should you share the OTP?',
    isSafeToShare: false,
    explanation: 'Never. Refunds never require sharing an OTP or UPI PIN. Always use customer support numbers inside the official app.',
  },
  {
    id: 'reward-redeem',
    situation: 'An SMS claims your credit card reward points expire tonight and prompts you to enter an OTP on a linked webpage to redeem ₹7,500.',
    question: 'Is it safe to enter the OTP?',
    isSafeToShare: false,
    explanation: 'No. This is a classic reward-point phishing trap designed to authorize a high-value card charge or register a rogue wallet.',
  },
];

export interface SecurityNewsItem {
  id: string;
  date: string;
  category: string;
  title: string;
  summary: string;
  action: string;
}

export const SECURITY_NEWS: SecurityNewsItem[] = [
  {
    id: 'advisory-apk-invites',
    date: 'Advisory Summary',
    category: 'Android Safety',
    title: 'Fake wedding card and e-challan APK campaigns targeting messaging apps',
    summary:
      'Attackers increasingly disguise harmful Android installer files (.apk) as festive invites, electricity bills, or traffic challans to capture SMS OTPs and banking notifications.',
    action: 'Keep Install Unknown Apps disabled for messaging apps and verify documents directly on official portals.',
  },
  {
    id: 'advisory-digital-arrest',
    date: 'Advisory Summary',
    category: 'Social Engineering',
    title: 'Rising awareness against video-call impersonation and "digital arrest" scripts',
    summary:
      'Fraudsters mimic law enforcement offices over video calls and threaten arrest unless funds are shifted to a supposed verification account.',
    action: 'Disconnect immediately. Official agencies never demand money transfers or conduct arrests over video calls.',
  },
  {
    id: 'advisory-passkeys-2fa',
    date: 'Best Practice',
    category: 'Authentication',
    title: 'Shifting critical email and banking accounts from SMS codes to app-based TOTP',
    summary:
      'Authenticator apps generate time-based 6-digit codes locally on your device, resisting SIM swap attacks and SMS interception far better than plain text OTPs.',
    action: 'Enable authenticator-based 2FA on your primary email first, then review connected banking and social logins.',
  },
  {
    id: 'advisory-ransomware-backups',
    date: 'Best Practice',
    category: 'Ransomware Defense',
    title: 'Offline 3-2-1 backup discipline for personal photos and student projects',
    summary:
      'Modern ransomware encrypts synced cloud folders alongside local drives. Keeping at least one disconnected backup ensures fast recovery without paying extortion.',
    action: 'Copy essential documents quarterly onto an external drive that stays unplugged after backup.',
  },
];

export interface SecurityQuizQuestion {
  id: string;
  topic: 'Phishing' | 'Ransomware' | 'Passwords' | 'Network' | 'Privacy';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const SECURITY_CHALLENGE_QUESTIONS: SecurityQuizQuestion[] = [
  {
    id: 'quiz-url-domain',
    topic: 'Phishing',
    question: 'Which part of https://sbi-alert.login-check.xyz/kyc is the actual domain controlling the website?',
    options: ['sbi-alert.login-check.xyz', 'login-check.xyz', 'sbi-alert', '/kyc'],
    correctIndex: 1,
    explanation:
      'The true registered domain is always right before the first single slash (/). Here "sbi-alert" is only a misleading subdomain attached to login-check.xyz.',
  },
  {
    id: 'quiz-ransomware-first',
    topic: 'Ransomware',
    question: 'If your laptop suddenly displays a ransom note claiming files are encrypted, what should you do first?',
    options: [
      'Pay quickly to get the decryption key',
      'Disconnect Wi-Fi / Ethernet immediately',
      'Forward the files to friends for help',
      'Disable your antivirus software',
    ],
    correctIndex: 1,
    explanation:
      'Disconnecting from the network stops ransomware from spreading to shared drives or syncing encrypted files over clean cloud backups.',
  },
  {
    id: 'quiz-password-strength',
    topic: 'Passwords',
    question: 'Which password is strongest against automated guessing attacks?',
    options: ['P@ssw0rd2025', 'Rohan@1999', 'cedar-lantern-orbit-74!', '1234567890ab'],
    correctIndex: 2,
    explanation:
      'Long passphrases made of unrelated words plus symbols and digits deliver far higher entropy than short predictable substitutions.',
  },
  {
    id: 'quiz-public-wifi',
    topic: 'Network',
    question: 'You need to check your bank balance while on open café Wi-Fi. What is the safest move?',
    options: [
      'Proceed quickly before closing the browser',
      'Switch to mobile data or wait for a trusted private network',
      'Turn off HTTPS warnings if any appear',
      'Share the Wi-Fi login with strangers',
    ],
    correctIndex: 1,
    explanation:
      'Public Wi-Fi networks can be monitored or spoofed via evil-twin hotspots. Mobile cellular data is substantially safer for banking and UPI.',
  },
  {
    id: 'quiz-app-combo',
    topic: 'Privacy',
    question: 'Which permission pair is the biggest red flag in a simple flashlight or PDF viewer app?',
    options: [
      'Notifications + Camera flash',
      'Accessibility Service + Read SMS',
      'Network + Light theme preference',
      'Storage read for picked file only',
    ],
    correctIndex: 1,
    explanation:
      'Combining Accessibility Service with Read SMS enables banking trojans to read OTPs, inspect screen content, and tap buttons automatically.',
  },
  {
    id: 'quiz-2fa-method',
    topic: 'Privacy',
    question: 'Why are authenticator-app TOTP codes preferred over SMS OTPs when available?',
    options: [
      'They never expire',
      'They work offline locally and resist SIM swap interception',
      'They are sent over email instead',
      'They eliminate the need for passwords entirely',
    ],
    correctIndex: 1,
    explanation:
      'TOTP codes are computed mathematically inside your device using a shared secret and refresh every 30 seconds without traveling over SMS networks.',
  },
];

