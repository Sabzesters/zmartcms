export interface Website {
  id: number;
  websiteName?: string;
  websiteUrl?: string;
}

export interface Page {
  id: number;
  pageUrl: string;
  pageStatus: boolean;
  sitemapEnabled: boolean;
  website?: Website;
  sortOrder: number;
  status: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface PageComponent {
  id: number;
  page: { id: number };
  componentType: string;
  componentData: string;
  sortOrder: number;
  status: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface PageSeo {
  id: number;
  page: { id: number };
  h1: string;
  h2: string;
  metaTitle: string;
  metaDescription: string;
  metaKeyword: string;
  targetKeyword: string;
  socialMetaMisc: string;
  status: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export type ComponentTypeKey =
  | 'video_card'
  | 'text_card_2'
  | 'text_card'
  | 'introduction_flex'
  | 'image_card_text'
  | 'video_banner'
  | 'circular_image'
  | 'case_studies'
  | 'service_technology'
  | 'service_city'
  | 'contact_grid'
  | 'reviews_entry'
  | 'banner';

export interface ComponentPaletteItem {
  type: ComponentTypeKey;
  label: string;
  icon: string;
}

export const COMPONENT_PALETTE: ComponentPaletteItem[] = [
  { type: 'banner', label: 'Banner', icon: '🖼️' },
  { type: 'video_card', label: 'Video Card', icon: '🎬' },
  { type: 'text_card_2', label: 'Text Card 2', icon: '📝' },
  { type: 'text_card', label: 'Text Card', icon: '📄' },
  { type: 'introduction_flex', label: 'Introduction Flex', icon: '📋' },
  { type: 'image_card_text', label: 'Image Card Text', icon: '🖼️' },
  { type: 'video_banner', label: 'Video Banner', icon: '📹' },
  { type: 'circular_image', label: 'Circular Image', icon: '⭕' },
  { type: 'case_studies', label: 'Case Studies', icon: '📊' },
  { type: 'service_technology', label: 'Service Technology', icon: '⚙️' },
  { type: 'service_city', label: 'Service City', icon: '🏙️' },
  { type: 'contact_grid', label: 'Contact Grid', icon: '📞' },
  { type: 'reviews_entry', label: 'Reviews Entry', icon: '⭐' },
];
