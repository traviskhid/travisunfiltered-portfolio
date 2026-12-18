import { ImageSourcePropType } from 'react-native';
import { PortfolioWork, FilterOption } from '../types/portfolio';

const CONVO_LOGO = require('../../assets/convo-logo.jpg');
const REDEEMERS_CUISINE_IMG = require('../../assets/redeemers-cuisine.jpg');

export const BUNDLED_MEDIA: Record<string, ImageSourcePropType> = {
  convo: CONVO_LOGO,
  'redeemers-cuisine': REDEEMERS_CUISINE_IMG,
};

export const FILTER_TABS: { key: FilterOption; label: string }[] = [
  { key: 'all', label: 'All Works' },
  { key: 'Software & Apps', label: 'Software & Apps' },
  { key: 'Design & Branding', label: 'Design & Branding' },
  { key: 'Images & Photography', label: 'Images & Photography' },
  { key: 'Videos & Reels', label: 'Videos & Reels' },
];

export const DEFAULT_PROJECTS: PortfolioWork[] = [
  {
    id: 'convo',
    title: 'Convo',
    subtitle: 'Cross-Platform Media & Social Mobile Application',
    category: 'Software & Apps',
    mediaType: 'image',
    mediaUrl: '',
    mediaSource: CONVO_LOGO,
    icon: 'comments',
    description:
      'Convo is a cross-platform media and social mobile application built with Swift and Flutter. Designed for responsive feed performance, clean visual hierarchy, and reliable multimedia publishing across iOS and Android devices.',
    deliverables: [
      'Native iOS architecture in Swift paired with cross-platform Flutter UI components',
      'Real-time social feed, media upload pipeline, and user profile management',
      'Minimalist typography-led mobile interface engineered for effortless daily navigation',
    ],
    stack: ['Swift', 'Flutter', 'Firebase', 'UI/UX Design'],
    order: 1,
  },
  {
    id: 'redeemers-cuisine',
    title: 'Redeemer’s Cuisine',
    subtitle: 'Full-Stack Mobile Food Ordering & Live Delivery Tracking App',
    category: 'Software & Apps',
    mediaType: 'image',
    mediaUrl: '',
    mediaSource: REDEEMERS_CUISINE_IMG,
    icon: 'motorcycle',
    description:
      'A full-stack mobile ordering and dispatch solution built with React Native and TypeScript. Customers customize meals, place orders, and follow real-time rider delivery milestones from kitchen preparation to doorstep arrival.',
    deliverables: [
      'Menu discovery, meal customization, and streamlined mobile checkout workflow',
      'Live delivery status tracking and real-time order state synchronization',
      'Structured vendor order queue for fast kitchen fulfillment',
    ],
    stack: ['React Native', 'TypeScript', 'Firebase Realtime DB', 'Maps API'],
    order: 2,
  },
  {
    id: 'dental-clinic',
    title: 'Dental Clinic Booking Platform',
    subtitle: 'Responsive Patient Registration & Appointment Scheduling Web App',
    category: 'Software & Apps',
    mediaType: 'image',
    mediaUrl:
      'https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=1200',
    icon: 'calendar-check',
    description:
      'A responsive patient registration and clinical appointment scheduling web application hosted on Firebase. Replaces manual front-desk paper logs with conflict-free time slot reservations and structured digital patient intake.',
    deliverables: [
      'Digital patient registration and pre-visit clinical intake forms',
      'Automated time-slot availability calendar preventing double-bookings',
      'Cloud-hosted on Firebase with responsive desktop and mobile reception views',
    ],
    stack: ['React', 'TypeScript', 'Firebase Hosting', 'Tailwind CSS'],
    order: 3,
  },
  {
    id: 'wroka-properties',
    title: 'WROKA Properties & Investment Ltd',
    subtitle: 'Corporate Brand Identity & Flat 2D Vector Logo System',
    category: 'Design & Branding',
    mediaType: 'image',
    mediaUrl:
      'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1200',
    icon: 'building',
    description:
      'A disciplined corporate brand identity and flat 2D geometric vector logo system created for WROKA Properties & Investment Ltd, projecting architectural permanence, institutional trust, and investment clarity.',
    deliverables: [
      'Primary flat 2D vector emblem, monochrome lockups, and minimum-size specifications',
      'Corporate stationery, executive presentation covers, and signage mockups',
      'Structured color and typography system for print and digital real estate collateral',
    ],
    stack: ['Adobe Photoshop 2025', 'Figma', 'Vector Branding', 'Corporate Identity'],
    order: 4,
  },
  {
    id: 'travis-unfiltered-brand',
    title: 'TravisUnfiltered Brand & 3D Assets',
    subtitle: 'Editorial Visual Identity & Blender 3D Asset Production',
    category: 'Images & Photography',
    mediaType: 'image',
    mediaUrl:
      'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=1200',
    icon: 'camera-retro',
    description:
      'Editorial photography, studio portraits, and custom Blender 3D visual assets crafted for TravisUnfiltered campaigns, commercial lookbooks, and event coverage across Accra.',
    deliverables: [
      'Natural-light and studio portrait photography sessions in Accra',
      'Custom 3D character and product asset modeling, lighting, and rendering in Blender',
      'High-resolution visual assets prepared for digital platforms and print',
    ],
    stack: ['Studio Photography', 'Blender 3D', 'Adobe Photoshop 2025', 'TravisUnfiltered'],
    order: 5,
  },
  {
    id: 'commercial-entertainment-reels',
    title: 'TravisUnfiltered Entertainment & Campus Reels',
    subtitle: 'Commercial Videography, Street Interviews & CapCut Editorial Reels',
    category: 'Videos & Reels',
    mediaType: 'video',
    mediaUrl:
      'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-man-working-on-a-computer-4769-large.mp4',
    posterUrl:
      'https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg?auto=compress&cs=tinysrgb&w=1200',
    icon: 'clapperboard',
    description:
      'High-retention entertainment reels, campus street interviews, and commercial brand videos produced with natural camera-shot realism and crisp editorial pacing in CapCut.',
    deliverables: [
      'Entertainment commentary, celebrity culture segments, and campus vox-pop interviews',
      'Commercial brand reels and event highlights paced for high audience retention',
      'Clean dialogue mixing, custom captions, and balanced color grading in CapCut',
    ],
    stack: ['CapCut Editorial', '4K Mobile Cinema', 'Entertainment Media', 'Color Grading'],
    order: 6,
  },
];
