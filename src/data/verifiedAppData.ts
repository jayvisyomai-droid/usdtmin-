import type {
  DailyStreakRule,
  FaqItem,
  LegalSection,
  MiningPlanSpec,
  NetworkOption,
  RegionalTierInfo,
} from '../types/app';

export const APP_IDENTITY = {
  name: 'USDT Mining',
  fullTitle: 'USDT Mining Simulator',
  subtitle: 'Cloud Rewards & Ledger',
  version: '1.0.0',
  packageId: 'com.example.usdt_mining',
  supportEmail: 'support@usdtmining.app',
  inviteDomain: 'https://usdt-mining.app',
  androidDownloadUrl: import.meta.env.VITE_ANDROID_DOWNLOAD_URL?.trim() || '',
};

export const MINING_CONSTANTS = {
  sessionDurationSeconds: 14400, // 4 hours
  sessionDurationLabel: '4 Hours',
  dailySessionLimit: 3,
  boosterMultiplierLabel: '2X',
  boosterDurationSeconds: 3600, // 60 minutes
  boosterDurationLabel: '60 Minutes',
  boosterCooldownSeconds: 1800, // 30 minutes
  boosterCooldownLabel: '30 Minutes',
  dailyBoosterLimit: 4,
  coinsPerUsd: 100000,
  minConversionCoins: 20000,
  revenueAllocation: {
    rewardSharePct: 25,
    operatingSharePct: 55,
    reserveSharePct: 20,
  },
};

export const MINING_PLAN_SPECS: MiningPlanSpec[] = [
  {
    planType: 'FREE',
    planName: 'Cloud Rig',
    durationHours: 8,
    hashrate: '5.07 Gh/s',
    baseRate: '0.000800 USDT/hr (sim.)',
    loyaltyMultiplier: '1.002x',
  },
  {
    planType: 'REWARDED',
    planName: 'Rewarded Plan (Referral Boost)',
    durationHours: 24,
    hashrate: '8.11 Gh/s',
    baseRate: '0.001200 USDT/hr (sim.)',
    loyaltyMultiplier: '1.003x',
  },
  {
    planType: 'PROMOTIONAL',
    planName: 'Promo Node Rig',
    durationHours: 12,
    hashrate: '85.20 Gh/s',
    baseRate: '0.001800 USDT/hr (sim.)',
    loyaltyMultiplier: '1.005x',
  },
];

export const REGIONAL_TIERS: RegionalTierInfo[] = [
  {
    tier: 'TIER 1',
    countries: 'US, GB, CA, AU, DE',
    multiplier: '2.50x',
    sessionCoins4h: 250,
    boosterCoins: 30,
    dailyTaskCoins: 50,
    luckySpinExpected: 25,
  },
  {
    tier: 'TIER 2 (Baseline)',
    countries: 'BR, MX, TR & Default Regions',
    multiplier: '1.00x',
    sessionCoins4h: 100,
    boosterCoins: 12,
    dailyTaskCoins: 30,
    luckySpinExpected: 20,
  },
  {
    tier: 'TIER 3',
    countries: 'IN, ID, PH, VN',
    multiplier: '0.40x',
    sessionCoins4h: 40,
    boosterCoins: 5,
    dailyTaskCoins: 20,
    luckySpinExpected: 15,
  },
];

export const DAILY_STREAK_DAYS: DailyStreakRule[] = [
  { day: 1, multiplier: '1.05x', baselineTier2Coins: 40 },
  { day: 2, multiplier: '1.10x', baselineTier2Coins: 43 },
  { day: 3, multiplier: '1.15x', baselineTier2Coins: 46 },
  { day: 4, multiplier: '1.18x', baselineTier2Coins: 50 },
  { day: 5, multiplier: '1.19x', baselineTier2Coins: 53 },
  { day: 6, multiplier: '1.19x', baselineTier2Coins: 56 },
  { day: 7, multiplier: '1.20x', baselineTier2Coins: 60 },
];

export const LUCKY_SPIN_SECTORS = [
  { label: '0.5× Expected', sublabel: 'Super Coins', weight: '45%', color: '#00AFA0' },
  { label: '1× Expected', sublabel: 'Super Coins', weight: '35%', color: '#00D69A' },
  { label: '2× Jackpot', sublabel: 'Super Coins', weight: '15%', color: '#F5BD45' },
  { label: 'Better Luck', sublabel: 'Try Again', weight: '5%', color: '#334155' },
];

export const BONUS_GAMES = [
  {
    id: 'MINES',
    name: 'Mines',
    badge: '5×5 · 3 MINES',
    accent: '#F5BD45',
    summary:
      'Uncover safe gems on a 25-tile board with 3 server-placed mines and 22 safe tiles. Cash out at any safe step before hitting a mine.',
    specs: ['5×5 grid (25 tiles)', '3 fixed mines · 22 gems', '97% theoretical RTP curve', 'Cash out anytime'],
  },
  {
    id: 'TOWER_RUSH',
    name: 'Tower Rush',
    badge: 'FIXED MODE · 10 FLOORS',
    accent: '#00AFA0',
    summary:
      'Align crane drops floor by floor in fixed balanced mode. Climb from 1.20× at Floor 1 up to 15.00× at Floor 10 and collect before collapse.',
    specs: ['10-floor progressive ladder', '1.20× to 15.00× multipliers', 'Server-validated floor drops', 'Collect anytime'],
  },
  {
    id: 'CHICKEN_ROAD',
    name: 'Chicken Road',
    badge: 'FIXED MODE · 16 LANES',
    accent: '#00D69A',
    summary:
      'Cross up to 16 highway lanes in fixed balanced mode. Each safe crossing scales your multiplier from 1.15× up to 279.30× at Lane 16.',
    specs: ['16 progressive road lanes', '1.15× to 279.30× multipliers', 'Server-authoritative step outcomes', 'Instant cashout option'],
  },
];

export const FALLBACK_NETWORKS: NetworkOption[] = [
  { id: 'ETH', name: 'ETH', full_name: 'ETH - Ethereum (ERC20)', fee: 1.0, min_withdrawal: 2.5 },
  { id: 'BSC', name: 'BSC', full_name: 'BSC - BNB Smart Chain (BEP20)', fee: 1.0, min_withdrawal: 2.5 },
  { id: 'POL', name: 'POL', full_name: 'POL - Polygon', fee: 1.0, min_withdrawal: 2.5 },
  { id: 'TRX', name: 'TRX', full_name: 'TRX - Tron (TRC20)', fee: 1.0, min_withdrawal: 2.5 },
  { id: 'SOL', name: 'SOL', full_name: 'SOL - Solana', fee: 1.0, min_withdrawal: 2.5 },
];

export const APP_ACHIEVEMENTS = [
  { title: 'First Claim', reward: '0.10 USDT (sim.)', desc: 'Complete your first verified mining reward claim.' },
  { title: '7 Day Streak', reward: '1.00 USDT (sim.)', desc: 'Check in consecutively for 7 UTC days.' },
  { title: 'Whale Miner', reward: '5.00 USDT (sim.)', desc: 'Milestone tracking toward 5,000 simulated USDT.' },
  { title: 'Networker', reward: '2.50 USDT (sim.)', desc: 'Invite 3 verified friends using your referral code.' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    category: 'Simulation',
    question: 'Does USDT Mining perform real cryptocurrency mining on my device?',
    answer:
      'No. USDT Mining is a digital mining simulation and virtual rewards application. All mining sessions run on server-controlled 4-hour timers with zero local CPU/GPU hashing and no device battery drain.',
  },
  {
    category: 'Mining',
    question: 'How do 4-hour mining sessions and 2X Speed Boosters work?',
    answer:
      'After watching a verified rewarded ad, your server-authoritative 4-hour (14,400s) mining session starts, up to 3 sessions per UTC day. While active, you can activate a 2X Speed Booster for 60 minutes (up to 4 per UTC day, with a 30-minute cooldown between boosters).',
  },
  {
    category: 'Rewards',
    question: 'What are Super Coins and how are they converted to Wallet USDT?',
    answer:
      'Super Coins (SC) are the app’s unified reward points earned across mining, daily streaks, daily tasks, Lucky Spin, and bonus games. The configured internal rate is 100,000 Super Coins = 1.00 USDT equivalent, with a minimum conversion threshold of 20,000 Super Coins, subject to verification and applicable terms.',
  },
  {
    category: 'Rewards',
    question: 'Why do baseline coin estimates differ by region?',
    answer:
      'Reward rates and daily caps are dynamically governed by admin-configured Country Tiers (Tier 1, Tier 2, Tier 3) and the platform’s global revenue-backed reward budget (TotalRewardLiability <= ApprovedRewardBudget).',
  },
  {
    category: 'Games',
    question: 'How do Bonus Mini-Game attempts and Lucky Spin chances work?',
    answer:
      'Mines, Tower Rush, and Chicken Road share one unified Game Credit wallet: you receive 1 free daily attempt (resetting at 00:00 UTC) plus unlimited extra attempts unlocked 1-for-1 via verified rewarded ads. Lucky Spin provides up to 3 server-calculated spins per UTC day.',
  },
  {
    category: 'Wallet',
    question: 'Are USDT withdrawals guaranteed or automatic?',
    answer:
      'No. Simulated balances have no guaranteed monetary value or financial return. Production withdrawals remain strictly gated by platform compliance checks (revenue reconciliation and legal verification). When enabled, requests require at least 2.50 USDT with a 1.00 USDT network fee across ETH, BSC, POL, TRX, or SOL and manual admin review with TxHash tracking.',
  },
];

export const PRIVACY_POLICY_SECTIONS: LegalSection[] = [
  {
    title: '1. Information We Collect',
    paragraphs: [
      'As a simulation application, we prioritize your privacy. We may collect minimal information required to operate the virtual mining simulation:',
    ],
    bullets: [
      'Account Information: Username, email, or device IDs used for authentication.',
      'Simulation Data: Virtual balances, mining speed, cloud rig status, and reward history.',
      'Usage Data: Interactions with app features, ad views, and spin history.',
    ],
  },
  {
    title: '2. How We Use Information',
    paragraphs: [
      'The information we collect is strictly used to provide, maintain, and improve the application experience:',
    ],
    bullets: [
      'To sync your virtual mining progress across devices.',
      'To manage and verify your simulated rewards and bonuses.',
      'To deliver relevant third-party advertisements (with Google UMP consent management where required).',
      'To detect and prevent fraudulent activities or abuse of the simulation mechanics.',
    ],
  },
  {
    title: '3. Virtual Data Storage',
    paragraphs: [
      'All USDT balances, mining speeds, and rewards stored on our servers are purely simulated data. They hold no real-world value and are protected using standard security protocols to ensure your simulation progress is not lost.',
    ],
  },
  {
    title: '4. Third-Party Services',
    paragraphs: [
      'We may employ third-party companies and services for the following reasons:',
    ],
    bullets: [
      'To facilitate our Service.',
      'To serve advertisements.',
      'To perform Service-related analysis.',
    ],
  },
  {
    title: '5. Data Security',
    paragraphs: [
      'We value your trust in providing us your information. We use commercially acceptable means of protecting it, including TLS transport encryption and JWT session validation. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.',
    ],
  },
  {
    title: '6. Contact Us',
    paragraphs: [
      'If you have questions regarding this Privacy Policy, please contact us at support@usdtmining.app or through the Help & Support option available within the application.',
    ],
  },
];

export const TERMS_SECTIONS: LegalSection[] = [
  {
    title: '1. About the Application',
    paragraphs: [
      'USDT Mining is a digital mining simulation and rewards application created for entertainment and simulation purposes.',
      "The mining activity, mining speed, mining time, rewards, bonuses, balances, and other values displayed in the application are part of the application's virtual reward system.",
    ],
  },
  {
    title: '2. Simulated Virtual Currency',
    paragraphs: [
      'All USDT shown in this application is simulated virtual currency for entertainment and simulation purposes only.',
    ],
    bullets: [
      'The displayed USDT has no real monetary value.',
      'The displayed balance does not represent actual cryptocurrency holdings.',
      'Mining activity shown in the application is simulated.',
      "Mining rewards and balances are virtual values generated by the application's system.",
      'Displayed USDT should not be considered real income, profit, investment, or financial return.',
      'The application does not guarantee that simulated USDT can be exchanged for real money or cryptocurrency.',
    ],
  },
  {
    title: '3. User Account & Fair Use',
    paragraphs: [
      'Users are responsible for maintaining account security and providing accurate information. Users must not:',
    ],
    bullets: [
      'Create multiple accounts or share accounts to abuse or manipulate rewards.',
      'Use bots, scripts, automated tools, or attempt to manipulate mining timers, Lucky Spin, or mini-game outcomes.',
      'Exploit application bugs, reverse-engineer the client, or attempt unauthorized server access.',
      'Provide false information or use another person’s account without permission.',
    ],
  },
  {
    title: '4. Mining Simulation, Boosts & Rewards',
    paragraphs: [
      'The application provides a simulated mining experience including 4-hour cloud sessions, 2X speed boosters, Cloud Rig / Rewarded Plans, Daily Check-In streaks, Lucky Spin, Daily Tasks, and Bonus Mini-Games (Mines, Tower Rush, Chicken Road).',
      'Mining speed, duration, reward probabilities, Super Coins conversion thresholds, and withdrawal compliance gates may be adjusted by the platform at any time.',
    ],
  },
  {
    title: '5. Advertisements',
    paragraphs: [
      'Some features require users to watch complete third-party advertisements before receiving a server-verified session, mining speed boost, daily streak claim, or bonus game attempt.',
    ],
  },
  {
    title: '6. No Guaranteed Earnings & Availability',
    paragraphs: [
      'USDT Mining does not provide guaranteed income, profit, investment returns, or financial benefits. Users should not make financial decisions based on values displayed in the application.',
      'Continuous server availability is not guaranteed, and accounts involved in abuse or suspicious activity may be restricted or suspended.',
    ],
  },
  {
    title: '7. Acceptance & Contact',
    paragraphs: [
      'By creating an account or using the USDT Mining application, you confirm that you have read, understood, and agreed to these Terms & Conditions and our Privacy Policy.',
      'For questions regarding these Terms & Conditions, contact support@usdtmining.app.',
    ],
  },
];
