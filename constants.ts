import { AppState, LinkItem, ThemeConfig, ThemeType, UserProfile } from './types';

export const INITIAL_PROFILE: UserProfile = {
  username: "@sayomomo",
  bio: "Hi bae! I'm Momo 小桃~. I'm creating cosplay to actualize your dream waifu.",
  avatarUrl: "https://pbs.twimg.com/profile_images/1616426982463729666/qJ-XJd-u_400x400.jpg", // Using a placeholder close to the original or a generic one if that fails
  socials: {
    twitter: "https://twitter.com",
    instagram: "https://instagram.com",
  }
};

export const INITIAL_LINKS: LinkItem[] = [
  { 
    id: 'header-1', 
    type: 'HEADER', 
    title: 'HERE TO FIND MY CONTENT ( ` ω ` )', 
    isActive: true 
  },
  { 
    id: '1', 
    type: 'LINK', 
    title: 'CUBEBRUSH - 18+ DIGITAL ALBUM SHOP', 
    url: 'https://cubebrush.co', 
    isActive: true,
    thumbnailUrl: 'https://cdn.simpleicons.org/cube'
  },
  { 
    id: '2', 
    type: 'LINK', 
    title: 'PATREON - Monthly NEWEST Set', 
    url: 'https://patreon.com', 
    isActive: true,
    thumbnailUrl: 'https://cdn.simpleicons.org/patreon/FF424D'
  },
  { 
    id: '3', 
    type: 'LINK', 
    title: 'ONLYFANS - Bundle Post + PPV Message', 
    url: 'https://onlyfans.com', 
    isActive: true,
    thumbnailUrl: 'https://cdn.simpleicons.org/onlyfans/00AFF0'
  },
  { 
    id: 'header-2', 
    type: 'HEADER', 
    title: 'SOCIAL MEDIA PAGE ( ・ω・)', 
    isActive: true 
  },
  { 
    id: '4', 
    type: 'LINK', 
    title: 'Telegram Group', 
    url: 'https://telegram.org', 
    isActive: true,
    thumbnailUrl: 'https://cdn.simpleicons.org/telegram/26A5E4'
  },
  { 
    id: '5', 
    type: 'LINK', 
    title: 'Main Twitter X', 
    url: 'https://twitter.com', 
    isActive: true,
    thumbnailUrl: 'https://cdn.simpleicons.org/x/000000'
  },
  { 
    id: '6', 
    type: 'LINK', 
    title: 'PAYPAL - Direct support me 。・ω・。', 
    url: 'https://paypal.com', 
    isActive: true,
    thumbnailUrl: 'https://cdn.simpleicons.org/paypal/00457C'
  },
];

export const THEMES: Record<ThemeType, ThemeConfig> = {
  [ThemeType.CLASSIC]: {
    id: ThemeType.CLASSIC,
    name: "Minimalist White",
    bgClass: "bg-white",
    textClass: "text-slate-800",
    buttonClass: "bg-gray-100 hover:scale-[1.02] transition-transform border border-gray-200 shadow-sm",
    buttonTextClass: "text-slate-900 font-medium",
    fontFamily: "font-sans",
  },
  [ThemeType.MOMO]: {
    id: ThemeType.MOMO,
    name: "Soft Pink Aesthetic",
    bgClass: "bg-gradient-to-b from-[#fdf2f8] via-[#fce7f3] to-[#fbcfe8]",
    textClass: "text-slate-900",
    buttonClass: "bg-white hover:scale-[1.01] transition-transform shadow-md border-0 rounded-full py-3.5",
    buttonTextClass: "text-slate-800 font-semibold text-sm",
    fontFamily: "font-sans",
  },
  [ThemeType.DARK_MODE]: {
    id: ThemeType.DARK_MODE,
    name: "Sleek Dark",
    bgClass: "bg-slate-900",
    textClass: "text-white",
    buttonClass: "bg-slate-800 border border-slate-700 hover:bg-slate-700 hover:scale-[1.02] transition-all",
    buttonTextClass: "text-gray-100 font-medium",
    fontFamily: "font-sans",
  },
  [ThemeType.PASTEL_DREAM]: {
    id: ThemeType.PASTEL_DREAM,
    name: "Pastel Dream",
    bgClass: "bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-100",
    textClass: "text-slate-700",
    buttonClass: "bg-white/60 backdrop-blur-md border border-white/50 shadow-sm hover:bg-white/80 hover:scale-[1.02] transition-all",
    buttonTextClass: "text-slate-800 font-medium",
    fontFamily: "font-display",
  },
  [ThemeType.NEON_NIGHTS]: {
    id: ThemeType.NEON_NIGHTS,
    name: "Cyberpunk",
    bgClass: "bg-black",
    textClass: "text-green-400",
    buttonClass: "bg-black border border-green-500 shadow-[0_0_10px_rgba(74,222,128,0.3)] hover:shadow-[0_0_20px_rgba(74,222,128,0.6)] hover:scale-[1.02] transition-all",
    buttonTextClass: "text-green-400 font-bold tracking-wider",
    fontFamily: "font-mono",
  },
  [ThemeType.FOREST]: {
    id: ThemeType.FOREST,
    name: "Deep Forest",
    bgClass: "bg-[#1a2e1a]",
    textClass: "text-[#e2e8f0]",
    buttonClass: "bg-[#2f4f2f] border border-[#3d663d] hover:bg-[#3d663d] hover:scale-[1.02] transition-all rounded-full",
    buttonTextClass: "text-[#f0fdf4]",
    fontFamily: "font-serif",
  },
  [ThemeType.CUSTOM]: {
    id: ThemeType.CUSTOM,
    name: "Custom Image",
    bgClass: "bg-gray-900 bg-cover bg-center bg-no-repeat bg-fixed relative after:content-[''] after:absolute after:inset-0 after:bg-black/40 after:z-0",
    textClass: "text-white relative z-10 drop-shadow-md",
    buttonClass: "relative z-10 bg-black/40 backdrop-blur-sm border border-white/20 hover:bg-black/60 hover:scale-[1.02] transition-all rounded-xl",
    buttonTextClass: "text-white font-medium drop-shadow-sm",
    fontFamily: "font-sans",
  }
};
