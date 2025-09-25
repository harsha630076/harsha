// Internationalization system for iPolice TrafficGuardian
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Language codes
export type Language = 'en' | 'hi' | 'kn';

// Language store
interface LanguageStore {
  currentLanguage: Language;
  setLanguage: (language: Language) => void;
}

export const useLanguageStore = create<LanguageStore>()(
  persist(
    (set) => ({
      currentLanguage: 'en',
      setLanguage: (language: Language) => set({ currentLanguage: language }),
    }),
    {
      name: 'ipolice-language',
    }
  )
);

// Translation keys interface
export interface Translations {
  // Common
  common: {
    loading: string;
    save: string;
    cancel: string;
    close: string;
    back: string;
    next: string;
    submit: string;
    edit: string;
    delete: string;
    confirm: string;
    yes: string;
    no: string;
    ok: string;
    error: string;
    success: string;
    warning: string;
    info: string;
  };

  // Navigation
  navigation: {
    home: string;
    dashboard: string;
    report: string;
    reports: string;
    rewards: string;
    profile: string;
    settings: string;
    notifications: string;
  };

  // Dashboard/Home
  dashboard: {
    title: string;
    welcome: string;
    quickActions: string;
    reportViolation: string;
    viewReports: string;
    checkRewards: string;
    levelContributor: string;
    captureEvidence: string;
    total: string;
    pts: string;
    progressToLevel: string;
    topContributors: string;
    leaderboard: string;
    rewardsStore: string;
    viewStore: string;
    showLess: string;
    viewAllActivity: string;
    pointsToNextLevel: string;
    stats: {
      totalReports: string;
      verifiedReports: string;
      pendingReports: string;
      points: string;
      rank: string;
      level: string;
    };
    recentActivity: string;
    noActivity: string;
  };

  // Settings
  settings: {
    title: string;
    description: string;
    language: string;
    selectLanguage: string;
    english: string;
    hindi: string;
    kannada: string;
    notifications: string;
    pushNotifications: string;
    emailNotifications: string;
    smsNotifications: string;
    privacy: string;
    shareLocation: string;
    shareReports: string;
    account: string;
    changePassword: string;
    deleteAccount: string;
    about: string;
    version: string;
    termsOfService: string;
    privacyPolicy: string;
    contactSupport: string;
    saveChanges: string;
    settingsSaved: string;
    preferencesUpdated: string;
  };

  // Profile
  profile: {
    title: string;
    personalInfo: string;
    name: string;
    phone: string;
    email: string;
    location: string;
    achievements: string;
    statistics: string;
    editProfile: string;
    signOut: string;
    confirmSignOut: string;
    signOutMessage: string;
  };

  // Reports
  reports: {
    myReports: string;
    trackContributions: string;
    total: string;
    verified: string;
    pending: string;
    rejected: string;
    success: string;
    all: string;
    noPendingReports: string;
    allProcessed: string;
    noVerifiedReports: string;
    keepReporting: string;
    noRejectedReports: string;
    greatJob: string;
    details: string;
    less: string;
    reportDetails: string;
    locationDetails: string;
    violationDetails: string;
    reportSubmitted: string;
    underReview: string;
    verifiedProcessed: string;
    pointsAwarded: string;
    closeDetails: string;
  };

  // Rewards
  rewards: {
    rewardStore: string;
    leaderboard: string;
    indiaChampions: string;
    all: string;
    allRewards: string;
    points: string;
    redeem: string;
    needMore: string;
    locked: string;
    howToEarnPoints: string;
    referFriend: string;
    bonusPoints: string;
    redeemConfirm: string;
    redeemDescription: string;
    redeemNow: string;
    processing: string;
    nextLevel: string;
    earnPointsTips1: string;
    earnPointsTips2: string;
    reportsSubmitted: string;
    userStats: string;
    reportsCount: string;
    categories: {
      electronics: string;
      vouchers: string;
      education: string;
      homeliving: string;
      safety: string;
      automotive: string;
      tools: string;
      health: string;
    };
  };
}

// English translations
const en: Translations = {
  common: {
    loading: 'Loading...',
    save: 'Save',
    cancel: 'Cancel',
    close: 'Close',
    back: 'Back',
    next: 'Next',
    submit: 'Submit',
    edit: 'Edit',
    delete: 'Delete',
    confirm: 'Confirm',
    yes: 'Yes',
    no: 'No',
    ok: 'OK',
    error: 'Error',
    success: 'Success',
    warning: 'Warning',
    info: 'Information',
  },
  navigation: {
    home: 'Home',
    dashboard: 'Dashboard',
    report: 'Report',
    reports: 'Reports',
    rewards: 'Rewards',
    profile: 'Profile',
    settings: 'Settings',
    notifications: 'Notifications',
  },
  dashboard: {
    title: 'iPolice Dashboard',
    welcome: 'Welcome back',
    quickActions: 'Quick Actions',
    reportViolation: 'Report Violation',
    viewReports: 'View Reports',
    checkRewards: 'Check Rewards',
    levelContributor: 'Level {{level}} Contributor',
    captureEvidence: 'Capture evidence now',
    total: 'total',
    pts: 'pts',
    progressToLevel: 'Progress to Level {{level}}',
    topContributors: 'Top Contributors',
    leaderboard: 'Leaderboard',
    rewardsStore: 'Rewards Store',
    viewStore: 'View Store',
    showLess: 'Show Less',
    viewAllActivity: 'View All Activity',
    pointsToNextLevel: 'points to next level',
    stats: {
      totalReports: 'Total Reports',
      verifiedReports: 'Verified Reports',
      pendingReports: 'Pending Reports',
      points: 'Points',
      rank: 'Rank',
      level: 'Level',
    },
    recentActivity: 'Recent Activity',
    noActivity: 'No recent activity',
  },
  settings: {
    title: 'Settings',
    description: 'Manage your app preferences and account settings.',
    language: 'Language',
    selectLanguage: 'Select Language',
    english: 'English',
    hindi: 'हिंदी (Hindi)',
    kannada: 'ಕನ್ನಡ (Kannada)',
    notifications: 'Notifications',
    pushNotifications: 'Push Notifications',
    emailNotifications: 'Email Notifications',
    smsNotifications: 'SMS Notifications',
    privacy: 'Privacy',
    shareLocation: 'Share Location',
    shareReports: 'Share Reports',
    account: 'Account',
    changePassword: 'Change Password',
    deleteAccount: 'Delete Account',
    about: 'About',
    version: 'Version',
    termsOfService: 'Terms of Service',
    privacyPolicy: 'Privacy Policy',
    contactSupport: 'Contact Support',
    saveChanges: 'Save Changes',
    settingsSaved: 'Settings saved',
    preferencesUpdated: 'Your preferences have been updated.',
  },
  profile: {
    title: 'Profile',
    personalInfo: 'Personal Information',
    name: 'Name',
    phone: 'Phone',
    email: 'Email',
    location: 'Location',
    achievements: 'Achievements',
    statistics: 'Statistics',
    editProfile: 'Edit Profile',
    signOut: 'Sign Out',
    confirmSignOut: 'Confirm Sign Out',
    signOutMessage: 'Are you sure you want to sign out?',
  },
  reports: {
    myReports: 'My Reports',
    trackContributions: 'Track your civic contributions',
    total: 'Total',
    verified: 'Verified',
    pending: 'Pending',
    rejected: 'Rejected',
    success: 'Success',
    all: 'All',
    noPendingReports: 'No pending reports',
    allProcessed: 'All your reports have been processed',
    noVerifiedReports: 'No verified reports yet',
    keepReporting: 'Keep reporting to earn verification badges',
    noRejectedReports: 'No rejected reports',
    greatJob: 'Great job maintaining quality reports!',
    details: 'Details',
    less: 'Less',
    reportDetails: 'Report Details',
    locationDetails: 'Location Details',
    violationDetails: 'Violation Details',
    reportSubmitted: 'Report Submitted',
    underReview: 'Under Review',
    verifiedProcessed: 'Verified & Processed',
    pointsAwarded: 'Points Awarded',
    closeDetails: 'Close Details',
  },
  rewards: {
    rewardStore: 'Reward Store',
    leaderboard: 'Leaderboard',
    indiaChampions: 'India Champions',
    all: 'All',
    allRewards: 'All Rewards',
    points: 'points',
    redeem: 'Redeem',
    needMore: 'Need More',
    locked: 'Locked',
    howToEarnPoints: 'How to Earn Points?',
    referFriend: 'Refer a Friend',
    bonusPoints: 'Get 500 bonus points each!',
    redeemConfirm: 'Redeem {{item}}?',
    redeemDescription: 'This will deduct {{points}} points from your account. The {{item}} will be added to your profile and processed for delivery.',
    redeemNow: 'Redeem Now',
    processing: 'Processing...',
    nextLevel: 'Next - Level {{level}}',
    earnPointsTips1: '• Submit reports: +10 pts • Verified: +25 pts bonus',
    earnPointsTips2: '• Quality evidence: +5 pts • Regular use: Weekly bonus',
    reportsSubmitted: '{{count}} reports submitted',
    userStats: '{{reports}} reports • Platinum | Star Contributor',
    reportsCount: '{{count}} reports',
    categories: {
      electronics: 'Electronics',
      vouchers: 'Vouchers',
      education: 'Education',
      homeliving: 'Home & Living',
      safety: 'Safety',
      automotive: 'Automotive',
      tools: 'Tools',
      health: 'Health',
    },
  },
};

// Hindi translations
const hi: Translations = {
  common: {
    loading: 'लोड हो रहा है...',
    save: 'सेव करें',
    cancel: 'रद्द करें',
    close: 'बंद करें',
    back: 'वापस',
    next: 'अगला',
    submit: 'जमा करें',
    edit: 'संपादित करें',
    delete: 'हटाएं',
    confirm: 'पुष्टि करें',
    yes: 'हाँ',
    no: 'नहीं',
    ok: 'ठीक है',
    error: 'त्रुटि',
    success: 'सफलता',
    warning: 'चेतावनी',
    info: 'जानकारी',
  },
  navigation: {
    home: 'होम',
    dashboard: 'डैशबोर्ड',
    report: 'रिपोर्ट',
    reports: 'रिपोर्ट्स',
    rewards: 'पुरस्कार',
    profile: 'प्रोफाइल',
    settings: 'सेटिंग्स',
    notifications: 'सूचनाएं',
  },
  dashboard: {
    title: 'आईपुलिस डैशबोर्ड',
    welcome: 'वापसी पर स्वागत है',
    quickActions: 'त्वरित कार्य',
    reportViolation: 'उल्लंघन की रिपोर्ट करें',
    viewReports: 'रिपोर्ट देखें',
    checkRewards: 'पुरस्कार देखें',
    levelContributor: 'स्तर {{level}} योगदानकर्ता',
    captureEvidence: 'अब सबूत कैप्चर करें',
    total: 'कुल',
    pts: 'अंक',
    progressToLevel: 'स्तर {{level}} की प्रगति',
    topContributors: 'शीर्ष योगदानकर्ता',
    leaderboard: 'लीडरबोर्ड',
    rewardsStore: 'पुरस्कार स्टोर',
    viewStore: 'स्टोर देखें',
    showLess: 'कम दिखाएं',
    viewAllActivity: 'सभी गतिविधि देखें',
    pointsToNextLevel: 'अगले स्तर के लिए अंक',
    stats: {
      totalReports: 'कुल रिपोर्ट्स',
      verifiedReports: 'सत्यापित रिपोर्ट्स',
      pendingReports: 'लंबित रिपोर्ट्स',
      points: 'अंक',
      rank: 'रैंक',
      level: 'स्तर',
    },
    recentActivity: 'हाल की गतिविधि',
    noActivity: 'कोई हाल की गतिविधि नहीं',
  },
  settings: {
    title: 'सेटिंग्स',
    description: 'अपनी ऐप प्राथमिकताएं और खाता सेटिंग्स प्रबंधित करें।',
    language: 'भाषा',
    selectLanguage: 'भाषा चुनें',
    english: 'English (अंग्रेजी)',
    hindi: 'हिंदी',
    kannada: 'ಕನ್ನಡ (कन्नड़)',
    notifications: 'सूचनाएं',
    pushNotifications: 'पुश सूचनाएं',
    emailNotifications: 'ईमेल सूचनाएं',
    smsNotifications: 'SMS सूचनाएं',
    privacy: 'गोपनीयता',
    shareLocation: 'स्थान साझा करें',
    shareReports: 'रिपोर्ट साझा करें',
    account: 'खाता',
    changePassword: 'पासवर्ड बदलें',
    deleteAccount: 'खाता हटाएं',
    about: 'के बारे में',
    version: 'संस्करण',
    termsOfService: 'सेवा की शर्तें',
    privacyPolicy: 'गोपनीयता नीति',
    contactSupport: 'सहायता से संपर्क करें',
    saveChanges: 'परिवर्तन सेव करें',
    settingsSaved: 'सेटिंग्स सेव हो गईं',
    preferencesUpdated: 'आपकी प्राथमिकताएं अपडेट हो गई हैं।',
  },
  profile: {
    title: 'प्रोफाइल',
    personalInfo: 'व्यक्तिगत जानकारी',
    name: 'नाम',
    phone: 'फोन',
    email: 'ईमेल',
    location: 'स्थान',
    achievements: 'उपलब्धियां',
    statistics: 'आंकड़े',
    editProfile: 'प्रोफाइल संपादित करें',
    signOut: 'साइन आउट',
    confirmSignOut: 'साइन आउट की पुष्टि करें',
    signOutMessage: 'क्या आप वाकई साइन आउट करना चाहते हैं?',
  },
  reports: {
    myReports: 'मेरी रिपोर्ट्स',
    trackContributions: 'अपने नागरिक योगदान को ट्रैक करें',
    total: 'कुल',
    verified: 'सत्यापित',
    pending: 'लंबित',
    rejected: 'अस्वीकृत',
    success: 'सफलता',
    all: 'सभी',
    noPendingReports: 'कोई लंबित रिपोर्ट नहीं',
    allProcessed: 'आपकी सभी रिपोर्ट्स प्रोसेस हो गई हैं',
    noVerifiedReports: 'अभी तक कोई सत्यापित रिपोर्ट नहीं',
    keepReporting: 'सत्यापन बैज अर्जित करने के लिए रिपोर्ट करते रहें',
    noRejectedReports: 'कोई अस्वीकृत रिपोर्ट नहीं',
    greatJob: 'गुणवत्तापूर्ण रिपोर्ट बनाए रखने का बेहतरीन काम!',
    details: 'विवरण',
    less: 'कम',
    reportDetails: 'रिपोर्ट विवरण',
    locationDetails: 'स्थान विवरण',
    violationDetails: 'उल्लंघन विवरण',
    reportSubmitted: 'रिपोर्ट सबमिट की गई',
    underReview: 'समीक्षाधीन',
    verifiedProcessed: 'सत्यापित और प्रोसेस्ड',
    pointsAwarded: 'अंक प्रदान किए गए',
    closeDetails: 'विवरण बंद करें',
  },
  rewards: {
    rewardStore: 'पुरस्कार स्टोर',
    leaderboard: 'लीडरबोर्ड',
    indiaChampions: 'भारत चैंपियन',
    all: 'सभी',
    allRewards: 'सभी पुरस्कार',
    points: 'अंक',
    redeem: 'रिडीम करें',
    needMore: 'और चाहिए',
    locked: 'लॉक्ड',
    howToEarnPoints: 'अंक कैसे कमाएं?',
    referFriend: 'दोस्त को रेफर करें',
    bonusPoints: 'प्रत्येक को 500 बोनस अंक मिलें!',
    redeemConfirm: '{{item}} रिडीम करें?',
    redeemDescription: 'इससे आपके खाते से {{points}} अंक कट जाएंगे। {{item}} आपकी प्रोफाइल में जोड़ा जाएगा और डिलीवरी के लिए प्रोसेस किया जाएगा।',
    redeemNow: 'अभी रिडीम करें',
    processing: 'प्रोसेसिंग...',
    nextLevel: 'अगला - स्तर {{level}}',
    earnPointsTips1: '• रिपोर्ट सबमिट करें: +10 अंक • सत्यापित: +25 अंक बोनस',
    earnPointsTips2: '• गुणवत्तापूर्ण साक्ष्य: +5 अंक • नियमित उपयोग: साप्ताहिक बोनस',
    reportsSubmitted: '{{count}} रिपोर्ट्स सबमिट की गईं',
    userStats: '{{reports}} रिपोर्ट्स • प्लेटिनम | स्टार योगदानकर्ता',
    reportsCount: '{{count}} रिपोर्ट्स',
    categories: {
      electronics: 'इलेक्ट्रॉनिक्स',
      vouchers: 'वाउचर',
      education: 'शिक्षा',
      homeliving: 'घर और जीवन',
      safety: 'सुरक्षा',
      automotive: 'ऑटोमोटिव',
      tools: 'उपकरण',
      health: 'स्वास्थ्य',
    },
  },
};

// Kannada translations
const kn: Translations = {
  common: {
    loading: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
    save: 'ಉಳಿಸಿ',
    cancel: 'ರದ್ದುಮಾಡಿ',
    close: 'ಮುಚ್ಚಿ',
    back: 'ಹಿಂದೆ',
    next: 'ಮುಂದೆ',
    submit: 'ಸಲ್ಲಿಸಿ',
    edit: 'ಸಂಪಾದಿಸಿ',
    delete: 'ಅಳಿಸಿ',
    confirm: 'ದೃಢೀಕರಿಸಿ',
    yes: 'ಹೌದು',
    no: 'ಇಲ್ಲ',
    ok: 'ಸರಿ',
    error: 'ದೋಷ',
    success: 'ಯಶಸ್ಸು',
    warning: 'ಎಚ್ಚರಿಕೆ',
    info: 'ಮಾಹಿತಿ',
  },
  navigation: {
    home: 'ಮನೆ',
    dashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    report: 'ವರದಿ',
    reports: 'ವರದಿಗಳು',
    rewards: 'ಪುರಸ್ಕಾರಗಳು',
    profile: 'ಪ್ರೊಫೈಲ್',
    settings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    notifications: 'ಅಧಿಸೂಚನೆಗಳು',
  },
  dashboard: {
    title: 'ಐಪೋಲೀಸ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    welcome: 'ಮರಳಿ ಸ್ವಾಗತ',
    quickActions: 'ತ್ವರಿತ ಕ್ರಿಯೆಗಳು',
    reportViolation: 'ಉಲ್ಲಂಘನೆಯನ್ನು ವರದಿ ಮಾಡಿ',
    viewReports: 'ವರದಿಗಳನ್ನು ವೀಕ್ಷಿಸಿ',
    checkRewards: 'ಪುರಸ್ಕಾರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ',
    levelContributor: 'ಮಟ್ಟ {{level}} ಕೊಡುಗೆದಾರ',
    captureEvidence: 'ಈಗ ಸಾಕ್ಷ್ಯವನ್ನು ಸೆರೆಹಿಡಿಯಿರಿ',
    total: 'ಒಟ್ಟು',
    pts: 'ಅಂಕಗಳು',
    progressToLevel: 'ಮಟ್ಟ {{level}} ಗೆ ಪ್ರಗತಿ',
    topContributors: 'ಉನ್ನತ ಕೊಡುಗೆದಾರರು',
    leaderboard: 'ಲೀಡರ್‌ಬೋರ್ಡ್',
    rewardsStore: 'ಪುರಸ್ಕಾರಗಳ ಅಂಗಡಿ',
    viewStore: 'ಅಂಗಡಿ ವೀಕ್ಷಿಸಿ',
    showLess: 'ಕಡಿಮೆ ತೋರಿಸಿ',
    viewAllActivity: 'ಎಲ್ಲಾ ಚಟುವಟಿಕೆ ವೀಕ್ಷಿಸಿ',
    pointsToNextLevel: 'ಮುಂದಿನ ಮಟ್ಟಕ್ಕೆ ಅಂಕಗಳು',
    stats: {
      totalReports: 'ಒಟ್ಟು ವರದಿಗಳು',
      verifiedReports: 'ಪರಿಶೀಲಿಸಿದ ವರದಿಗಳು',
      pendingReports: 'ಬಾಕಿ ವರದಿಗಳು',
      points: 'ಅಂಕಗಳು',
      rank: 'ಶ್ರೇಣಿ',
      level: 'ಮಟ್ಟ',
    },
    recentActivity: 'ಇತ್ತೀಚಿನ ಚಟುವಟಿಕೆ',
    noActivity: 'ಇತ್ತೀಚಿನ ಚಟುವಟಿಕೆ ಇಲ್ಲ',
  },
  settings: {
    title: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    description: 'ನಿಮ್ಮ ಅಪ್ಲಿಕೇಶನ್ ಆದ್ಯತೆಗಳು ಮತ್ತು ಖಾತೆ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸಿ.',
    language: 'ಭಾಷೆ',
    selectLanguage: 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ',
    english: 'English (ಇಂಗ್ಲಿಷ್)',
    hindi: 'हिंदी (ಹಿಂದಿ)',
    kannada: 'ಕನ್ನಡ',
    notifications: 'ಅಧಿಸೂಚನೆಗಳು',
    pushNotifications: 'ಪುಶ್ ಅಧಿಸೂಚನೆಗಳು',
    emailNotifications: 'ಇಮೇಲ್ ಅಧಿಸೂಚನೆಗಳು',
    smsNotifications: 'SMS ಅಧಿಸೂಚನೆಗಳು',
    privacy: 'ಗೌಪ್ಯತೆ',
    shareLocation: 'ಸ್ಥಳವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ',
    shareReports: 'ವರದಿಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ',
    account: 'ಖಾತೆ',
    changePassword: 'ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ',
    deleteAccount: 'ಖಾತೆ ಅಳಿಸಿ',
    about: 'ಬಗ್ಗೆ',
    version: 'ಆವೃತ್ತಿ',
    termsOfService: 'ಸೇವಾ ನಿಯಮಗಳು',
    privacyPolicy: 'ಗೌಪ್ಯತಾ ನೀತಿ',
    contactSupport: 'ಬೆಂಬಲವನ್ನು ಸಂಪರ್ಕಿಸಿ',
    saveChanges: 'ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ',
    settingsSaved: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು ಉಳಿಸಲಾಗಿದೆ',
    preferencesUpdated: 'ನಿಮ್ಮ ಆದ್ಯತೆಗಳನ್ನು ನವೀಕರಿಸಲಾಗಿದೆ.',
  },
  profile: {
    title: 'ಪ್ರೊಫೈಲ್',
    personalInfo: 'ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ',
    name: 'ಹೆಸರು',
    phone: 'ಫೋನ್',
    email: 'ಇಮೇಲ್',
    location: 'ಸ್ಥಳ',
    achievements: 'ಸಾಧನೆಗಳು',
    statistics: 'ಅಂಕಿಅಂಶಗಳು',
    editProfile: 'ಪ್ರೊಫೈಲ್ ಸಂಪಾದಿಸಿ',
    signOut: 'ಸೈನ್ ಔಟ್',
    confirmSignOut: 'ಸೈನ್ ಔಟ್ ದೃಢೀಕರಿಸಿ',
    signOutMessage: 'ನೀವು ನಿಜವಾಗಿಯೂ ಸೈನ್ ಔಟ್ ಮಾಡಲು ಬಯಸುವಿರಾ?',
  },
  reports: {
    myReports: 'ನನ್ನ ವರದಿಗಳು',
    trackContributions: 'ನಿಮ್ಮ ನಾಗರಿಕ ಕೊಡುಗೆಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ',
    total: 'ಒಟ್ಟು',
    verified: 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ',
    pending: 'ಬಾಕಿ ಇದೆ',
    rejected: 'ತಿರಸ್ಕರಿಸಲಾಗಿದೆ',
    success: 'ಯಶಸ್ಸು',
    all: 'ಎಲ್ಲಾ',
    noPendingReports: 'ಯಾವುದೇ ಬಾಕಿ ವರದಿಗಳಿಲ್ಲ',
    allProcessed: 'ನಿಮ್ಮ ಎಲ್ಲಾ ವರದಿಗಳನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲಾಗಿದೆ',
    noVerifiedReports: 'ಇನ್ನೂ ಯಾವುದೇ ಪರಿಶೀಲಿಸಿದ ವರದಿಗಳಿಲ್ಲ',
    keepReporting: 'ಪರಿಶೀಲನೆ ಬ್ಯಾಡ್ಜ್‌ಗಳನ್ನು ಗಳಿಸಲು ವರದಿ ಮಾಡುವುದನ್ನು ಮುಂದುವರಿಸಿ',
    noRejectedReports: 'ಯಾವುದೇ ತಿರಸ್ಕರಿಸಿದ ವರದಿಗಳಿಲ್ಲ',
    greatJob: 'ಗುಣಮಟ್ಟದ ವರದಿಗಳನ್ನು ನಿರ್ವಹಿಸುವ ಅದ್ಭುತ ಕೆಲಸ!',
    details: 'ವಿವರಗಳು',
    less: 'ಕಡಿಮೆ',
    reportDetails: 'ವರದಿ ವಿವರಗಳು',
    locationDetails: 'ಸ್ಥಳ ವಿವರಗಳು',
    violationDetails: 'ಉಲ್ಲಂಘನೆ ವಿವರಗಳು',
    reportSubmitted: 'ವರದಿ ಸಲ್ಲಿಸಲಾಗಿದೆ',
    underReview: 'ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ',
    verifiedProcessed: 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ ಮತ್ತು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲಾಗಿದೆ',
    pointsAwarded: 'ಅಂಕಗಳನ್ನು ನೀಡಲಾಗಿದೆ',
    closeDetails: 'ವಿವರಗಳನ್ನು ಮುಚ್ಚಿ',
  },
  rewards: {
    rewardStore: 'ಪುರಸ್ಕಾರಗಳ ಅಂಗಡಿ',
    leaderboard: 'ಲೀಡರ್‌ಬೋರ್ಡ್',
    indiaChampions: 'ಭಾರತ ಚಾಂಪಿಯನ್ಸ್',
    all: 'ಎಲ್ಲಾ',
    allRewards: 'ಎಲ್ಲಾ ಪುರಸ್ಕಾರಗಳು',
    points: 'ಅಂಕಗಳು',
    redeem: 'ರಿಡೀಮ್ ಮಾಡಿ',
    needMore: 'ಇನ್ನಷ್ಟು ಬೇಕು',
    locked: 'ಲಾಕ್ ಮಾಡಲಾಗಿದೆ',
    howToEarnPoints: 'ಅಂಕಗಳನ್ನು ಹೇಗೆ ಗಳಿಸುವುದು?',
    referFriend: 'ಸ್ನೇಹಿತನನ್ನು ರೆಫರ್ ಮಾಡಿ',
    bonusPoints: 'ಪ್ರತಿಯೊಬ್ಬರಿಗೂ 500 ಬೋನಸ್ ಅಂಕಗಳು ಪಡೆಯಿರಿ!',
    redeemConfirm: '{{item}} ರಿಡೀಮ್ ಮಾಡುವುದೇ?',
    redeemDescription: 'ಇದು ನಿಮ್ಮ ಖಾತೆಯಿಂದ {{points}} ಅಂಕಗಳನ್ನು ಕಡಿತಗೊಳಿಸುತ್ತದೆ. {{item}} ನಿಮ್ಮ ಪ್ರೊಫೈಲ್‌ಗೆ ಸೇರಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ವಿತರಣೆಗಾಗಿ ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲಾಗುತ್ತದೆ.',
    redeemNow: 'ಈಗ ರಿಡೀಮ್ ಮಾಡಿ',
    processing: 'ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲಾಗುತ್ತಿದೆ...',
    nextLevel: 'ಮುಂದೆ - ಮಟ್ಟ {{level}}',
    earnPointsTips1: '• ವರದಿಗಳನ್ನು ಸಲ್ಲಿಸಿ: +10 ಅಂಕಗಳು • ಪರಿಶೀಲಿಸಲಾಗಿದೆ: +25 ಅಂಕಗಳ ಬೋನಸ್',
    earnPointsTips2: '• ಗುಣಮಟ್ಟದ ಸಾಕ್ಷ್ಯ: +5 ಅಂಕಗಳು • ನಿಯಮಿತ ಬಳಕೆ: ಸಾಪ್ತಾಹಿಕ ಬೋನಸ್',
    reportsSubmitted: '{{count}} ವರದಿಗಳನ್ನು ಸಲ್ಲಿಸಲಾಗಿದೆ',
    userStats: '{{reports}} ವರದಿಗಳು • ಪ್ಲಾಟಿನಂ | ಸ್ಟಾರ್ ಕೊಡುಗೆದಾರ',
    reportsCount: '{{count}} ವರದಿಗಳು',
    categories: {
      electronics: 'ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್',
      vouchers: 'ವೌಚರ್‌ಗಳು',
      education: 'ಶಿಕ್ಷಣ',
      homeliving: 'ಮನೆ ಮತ್ತು ಜೀವನ',
      safety: 'ಸುರಕ್ಷತೆ',
      automotive: 'ಆಟೋಮೋಟಿವ್',
      tools: 'ಉಪಕರಣಗಳು',
      health: 'ಆರೋಗ್ಯ',
    },
  },
};

// Translation store
const translations = { en, hi, kn };

// Translation hook
export function useTranslation() {
  const { currentLanguage } = useLanguageStore();
  
  const t = (key: string, params?: Record<string, any>): string => {
    const keys = key.split('.');
    let value: any = translations[currentLanguage];

    for (const k of keys) {
      value = value?.[k];
    }

    let result = value || key;

    // Replace parameters in the format {{param}}
    if (params && typeof result === 'string') {
      Object.keys(params).forEach(param => {
        result = result.replace(new RegExp(`{{${param}}}`, 'g'), params[param]);
      });
    }

    return result;
  };

  return { t, currentLanguage };
}

// Get available languages
export const getAvailableLanguages = () => [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
];
