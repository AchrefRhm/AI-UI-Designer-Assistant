# AI UI Designer Assistant

> Transform your app ideas into beautiful UI designs with the power of AI

![AI UI Designer](https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1200)

## Overview

AI UI Designer Assistant is an intelligent platform that helps developers, designers, and entrepreneurs rapidly prototype user interfaces by describing their vision in plain English. The AI analyzes your description and generates:

- **Smart Layout Structures** - Intelligently arranged UI blocks based on your app type
- **Color Palettes** - Harmonious color schemes matched to your industry
- **Component Recommendations** - Suggested UI elements for your specific use case
- **Export Ready Code** - Download as JSON or React code to jumpstart development

## Features

### Core Features

- **AI-Powered Design Generation**
  - Describe your app idea in natural language
  - Get instant layout suggestions
  - Industry-specific color palette generation
  - Smart component recommendations based on app type

- **Visual Preview Panel**
  - Interactive layout preview
  - Drag-and-drop block reordering
  - Real-time editing capabilities
  - Visual hierarchy display

- **Color Palette Generator**
  - 8-color comprehensive palettes
  - One-click color copying
  - Contextual color selection based on keywords
  - Accessibility-focused combinations

- **Component Library**
  - 12+ pre-defined component categories
  - Suggested vs. optional component distinction
  - Detailed component descriptions
  - Category-based organization

- **Export Functionality**
  - JSON export for design structure
  - React component code generation
  - Database persistence with Supabase
  - Shareable design files

### Advanced Features

- **Responsive Design** - Mobile-first approach with breakpoints for all screen sizes
- **Smooth Animations** - Carefully crafted CSS animations for delightful UX
- **Database Integration** - Store and retrieve designs with Supabase
- **Design History** - Track versions and iterations of your designs
- **Real-time Updates** - Instant feedback on design changes

## Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom animations
- **Database**: Supabase (PostgreSQL)
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Deployment Ready**: Optimized production builds

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Supabase account (optional, for database features)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-ui-designer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**

   The project includes a `.env` file with Supabase credentials. If you want to use your own Supabase instance:

   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**

   Navigate to `http://localhost:5173`

### Database Setup

The database schema is automatically created via Supabase migrations. The schema includes:

- `designs` table - Stores generated UI designs
- `design_history` table - Tracks design versions
- Row Level Security (RLS) policies for data protection

## Usage Guide

### Creating Your First Design

1. **Enter Project Details**
   - Provide a project title (optional)
   - Write a detailed description of your app idea

2. **Generate Design**
   - Click "Generate UI Design"
   - Wait for AI processing (1-2 seconds)
   - View your generated design

3. **Customize Layout**
   - Edit block content by clicking the edit icon
   - Delete unwanted blocks
   - Reorder blocks by dragging

4. **Export Your Design**
   - Download as JSON for data storage
   - Export as React code to start development
   - Save to database for future reference

### Example Descriptions

Try these sample descriptions to see the AI in action:

**E-commerce Platform**
```
An eco-friendly e-commerce store selling sustainable products with
green color theme, product grid, shopping cart, and customer reviews
```

**Fitness App**
```
A modern fitness tracking app with workout logs, progress charts,
social features, and achievement badges
```

**Portfolio Website**
```
A creative portfolio website for a photographer with image gallery,
project showcase, about section, and contact form
```

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx
│   ├── InputSection.tsx
│   ├── PreviewPanel.tsx
│   ├── ColorPalette.tsx
│   ├── ComponentRecommendations.tsx
│   └── ExportPanel.tsx
├── lib/                # Library configurations
│   └── supabase.ts
├── types/              # TypeScript type definitions
│   └── design.ts
├── utils/              # Utility functions
│   └── aiGenerator.ts
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles and animations
```

## Design System

### Color Schemes

The AI generates color palettes based on keywords in your description:

- **Tech/AI/Modern** → Blue gradient scheme
- **Eco/Nature/Green** → Green gradient scheme
- **Creative/Art/Design** → Purple gradient scheme
- **Medical/Health** → Cyan gradient scheme

### Layout Blocks

Available layout types:

- **Header** - Navigation bars and top sections
- **Hero** - Large introductory sections with CTAs
- **Features** - Grid-based feature showcases
- **Grid** - Masonry layouts for visual content
- **Sidebar** - Side navigation with content area
- **Card** - Individual content cards
- **CTA** - Call-to-action sections
- **Footer** - Bottom sections with links and info

### Component Categories

- Navigation
- Hero
- Content
- Social Proof
- Commerce
- Forms
- Media
- UI Elements

## API Reference

### generateDesign(description: string)

Generates a complete design based on the description.

**Returns:**
```typescript
{
  layout: LayoutBlock[],
  components: ComponentRecommendation[],
  color_palette: ColorPalette
}
```

### Design Type

```typescript
interface Design {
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
```

## Customization

### Adding New Color Schemes

Edit `src/utils/aiGenerator.ts`:

```typescript
const colorSchemes: ColorPalette[] = [
  {
    primary: '#YOUR_COLOR',
    secondary: '#YOUR_COLOR',
    // ... add more colors
  }
];
```

### Adding New Components

Edit the `componentLibrary` array in `src/utils/aiGenerator.ts`:

```typescript
{
  name: 'Your Component',
  description: 'Component description',
  category: 'Category Name',
  suggested: false
}
```

### Custom Animations

Add new animations in `src/index.css`:

```css
@keyframes yourAnimation {
  from { /* start state */ }
  to { /* end state */ }
}

.animate-yourAnimation {
  animation: yourAnimation 1s ease-in-out;
}
```

## Performance Optimization

- **Code Splitting** - Dynamic imports for better load times
- **Lazy Loading** - Components loaded on demand
- **Memoization** - React hooks for expensive computations
- **Optimized Builds** - Vite's production optimizations
- **Image Optimization** - Compressed assets

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

You are free to:
- Use commercially
- Modify
- Distribute
- Private use

## Credits

### Created By
**Achref Rhouma**

### Built With
- [React](https://reactjs.org/) - UI Framework
- [TypeScript](https://www.typescriptlang.org/) - Type Safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Supabase](https://supabase.com/) - Backend & Database
- [Vite](https://vitejs.dev/) - Build Tool
- [Lucide React](https://lucide.dev/) - Icon Library

### Inspiration
This project was inspired by the need for rapid UI prototyping and the power of AI-assisted design tools.

## Roadmap

### Upcoming Features

- [ ] Multi-page design support
- [ ] Real AI integration (OpenAI, Claude)
- [ ] Design templates library
- [ ] Collaborative editing
- [ ] Advanced component customization
- [ ] Dark mode support
- [ ] Design versioning and rollback
- [ ] Export to Figma
- [ ] Mobile app preview
- [ ] A/B testing suggestions

## Support

For support, questions, or feedback:

- Create an issue on GitHub
- Email: support@example.com
- Documentation: [Link to docs]

## Acknowledgments

- Thanks to the React and TypeScript communities
- Supabase for excellent backend infrastructure
- Tailwind CSS for amazing utility-first styling
- All contributors who help improve this project

---

**Made with ❤️ by Achref Rhouma**

*AI UI Designer Assistant - Transforming ideas into beautiful interfaces*
