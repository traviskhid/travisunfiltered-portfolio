import { ImageSourcePropType } from 'react-native';

export type WorkCategory =
  | 'Software & Apps'
  | 'Design & Branding'
  | 'Images & Photography'
  | 'Videos & Reels';

export type FilterOption = 'all' | WorkCategory;

export type MediaType = 'image' | 'video';

export interface PortfolioWork {
  id: string;
  title: string;
  subtitle: string;
  category: WorkCategory;
  mediaType: MediaType;
  mediaUrl: string;
  mediaSource?: ImageSourcePropType;
  posterUrl?: string;
  icon?: string;
  description: string;
  deliverables?: string[];
  stack: string[];
  order: number;
}

export type SectionKey =
  | 'home'
  | 'expertise'
  | 'work'
  | 'about'
  | 'travis-unfiltered'
  | 'contact';

export interface ToastState {
  visible: boolean;
  title: string;
  message: string;
}
