export interface ColorPalette {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  success: string;
  warning: string;
  error: string;
}

export interface LayoutBlock {
  id: string;
  type: 'header' | 'hero' | 'features' | 'cta' | 'footer' | 'grid' | 'sidebar' | 'card';
  content: string;
  position: number;
  editable: boolean;
}

export interface ComponentRecommendation {
  name: string;
  description: string;
  category: string;
  suggested: boolean;
}

export interface Design {
  id?: string;
  user_id?: string;
  title: string;
  description: string;
  layout: LayoutBlock[];
  components: ComponentRecommendation[];
  color_palette: ColorPalette;
  created_at?: string;
  updated_at?: string;
}

export interface DesignHistory {
  id?: string;
  design_id: string;
  version: number;
  snapshot: Design;
  created_at?: string;
}
