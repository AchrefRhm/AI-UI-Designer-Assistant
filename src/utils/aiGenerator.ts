import { ColorPalette, LayoutBlock, ComponentRecommendation } from '../types/design';

const colorSchemes: ColorPalette[] = [
  {
    primary: '#3B82F6',
    secondary: '#8B5CF6',
    accent: '#F59E0B',
    background: '#F9FAFB',
    text: '#111827',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444'
  },
  {
    primary: '#06B6D4',
    secondary: '#14B8A6',
    accent: '#F472B6',
    background: '#FFFFFF',
    text: '#0F172A',
    success: '#22C55E',
    warning: '#EAB308',
    error: '#DC2626'
  },
  {
    primary: '#8B5CF6',
    secondary: '#EC4899',
    accent: '#10B981',
    background: '#FAFAFA',
    text: '#18181B',
    success: '#34D399',
    warning: '#FBBF24',
    error: '#F87171'
  },
  {
    primary: '#059669',
    secondary: '#0891B2',
    accent: '#F97316',
    background: '#F8FAFC',
    text: '#1E293B',
    success: '#14B8A6',
    warning: '#FB923C',
    error: '#E11D48'
  }
];

const componentLibrary: ComponentRecommendation[] = [
  { name: 'Navigation Bar', description: 'Responsive top navigation with menu', category: 'Navigation', suggested: true },
  { name: 'Hero Section', description: 'Eye-catching headline with CTA', category: 'Hero', suggested: true },
  { name: 'Feature Cards', description: 'Grid of features with icons', category: 'Content', suggested: true },
  { name: 'Testimonials', description: 'Customer feedback carousel', category: 'Social Proof', suggested: false },
  { name: 'Pricing Table', description: 'Tiered pricing comparison', category: 'Commerce', suggested: false },
  { name: 'Contact Form', description: 'User inquiry form with validation', category: 'Forms', suggested: false },
  { name: 'Footer', description: 'Site links and information', category: 'Navigation', suggested: true },
  { name: 'Image Gallery', description: 'Responsive image grid', category: 'Media', suggested: false },
  { name: 'Stats Counter', description: 'Animated statistics display', category: 'Content', suggested: false },
  { name: 'FAQ Accordion', description: 'Collapsible Q&A section', category: 'Content', suggested: false },
  { name: 'Blog Grid', description: 'Article preview cards', category: 'Content', suggested: false },
  { name: 'Modal Dialog', description: 'Overlay popup component', category: 'UI Elements', suggested: false },
];

export function generateColorPalette(description: string): ColorPalette {
  const keywords = description.toLowerCase();

  if (keywords.includes('eco') || keywords.includes('nature') || keywords.includes('green')) {
    return colorSchemes[3];
  } else if (keywords.includes('tech') || keywords.includes('ai') || keywords.includes('modern')) {
    return colorSchemes[0];
  } else if (keywords.includes('creative') || keywords.includes('art') || keywords.includes('design')) {
    return colorSchemes[2];
  } else if (keywords.includes('medical') || keywords.includes('health') || keywords.includes('clean')) {
    return colorSchemes[1];
  }

  return colorSchemes[Math.floor(Math.random() * colorSchemes.length)];
}

export function generateLayout(description: string): LayoutBlock[] {
  const keywords = description.toLowerCase();
  const blocks: LayoutBlock[] = [
    {
      id: 'header-1',
      type: 'header',
      content: 'Navigation with logo and menu items',
      position: 0,
      editable: true
    }
  ];

  blocks.push({
    id: 'hero-1',
    type: 'hero',
    content: 'Large hero section with headline, subtitle, and primary CTA',
    position: 1,
    editable: true
  });

  if (keywords.includes('feature') || keywords.includes('product') || keywords.includes('service')) {
    blocks.push({
      id: 'features-1',
      type: 'features',
      content: '3-column grid showcasing key features with icons',
      position: 2,
      editable: true
    });
  }

  if (keywords.includes('portfolio') || keywords.includes('gallery') || keywords.includes('showcase')) {
    blocks.push({
      id: 'grid-1',
      type: 'grid',
      content: 'Masonry grid layout for visual content',
      position: 3,
      editable: true
    });
  }

  if (keywords.includes('dashboard') || keywords.includes('admin') || keywords.includes('app')) {
    blocks.push({
      id: 'sidebar-1',
      type: 'sidebar',
      content: 'Left sidebar navigation with main content area',
      position: 2,
      editable: true
    });
  }

  blocks.push({
    id: 'cta-1',
    type: 'cta',
    content: 'Call-to-action section with button',
    position: blocks.length,
    editable: true
  });

  blocks.push({
    id: 'footer-1',
    type: 'footer',
    content: 'Footer with links, social media, and copyright',
    position: blocks.length,
    editable: true
  });

  return blocks;
}

export function recommendComponents(description: string): ComponentRecommendation[] {
  const keywords = description.toLowerCase();
  const recommended = [...componentLibrary];

  recommended.forEach(comp => {
    comp.suggested = false;

    if (comp.category === 'Navigation') {
      comp.suggested = true;
    }

    if (keywords.includes('ecommerce') || keywords.includes('shop') || keywords.includes('store')) {
      if (comp.name === 'Pricing Table' || comp.name === 'Product Grid') {
        comp.suggested = true;
      }
    }

    if (keywords.includes('portfolio') || keywords.includes('gallery')) {
      if (comp.name === 'Image Gallery') {
        comp.suggested = true;
      }
    }

    if (keywords.includes('blog') || keywords.includes('article') || keywords.includes('content')) {
      if (comp.name === 'Blog Grid' || comp.name === 'Article Cards') {
        comp.suggested = true;
      }
    }

    if (keywords.includes('contact') || keywords.includes('form')) {
      if (comp.name === 'Contact Form') {
        comp.suggested = true;
      }
    }

    if (keywords.includes('testimonial') || keywords.includes('review')) {
      if (comp.name === 'Testimonials') {
        comp.suggested = true;
      }
    }
  });

  return recommended;
}

export async function generateDesign(description: string) {
  await new Promise(resolve => setTimeout(resolve, 1500));

  return {
    layout: generateLayout(description),
    components: recommendComponents(description),
    color_palette: generateColorPalette(description)
  };
}
