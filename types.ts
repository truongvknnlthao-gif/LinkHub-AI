export type LinkType = 'LINK' | 'HEADER';

export interface LinkItem {
  id: string;
  type: LinkType;
  title: string;
  url?: string; // Optional for headers
  isActive: boolean;
  thumbnailUrl?: string; // For the logo on the left
}

export interface UserProfile {
  username: string;
  bio: string;
  avatarUrl: string; // Base64 or URL
  socials: {
    twitter?: string;
    instagram?: string;
    youtube?: string;
    github?: string;
    linkedin?: string;
    email?: string;
  };
}

export enum ThemeType {
  CLASSIC = 'CLASSIC',
  DARK_MODE = 'DARK_MODE',
  PASTEL_DREAM = 'PASTEL_DREAM',
  NEON_NIGHTS = 'NEON_NIGHTS',
  FOREST = 'FOREST',
  MOMO = 'MOMO',
  CUSTOM = 'CUSTOM'
}

export interface ThemeConfig {
  id: ThemeType;
  name: string;
  bgClass: string; // Tailwind classes for background
  textClass: string; // Tailwind classes for text color
  buttonClass: string; // Tailwind classes for button background/border
  buttonTextClass: string; // Tailwind classes for button text
  fontFamily: string;
  bgImage?: string; // Optional custom background image
}

export interface AppState {
  profile: UserProfile;
  links: LinkItem[];
  theme: ThemeType;
  customBgImage?: string;
}
