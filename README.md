# OnlineKhabar - Modern News Portal

A premium, high-performance news portal built with **Next.js 16**, **shadcn/ui**, **Tailwind CSS**, and **Three.js**. Inspired by OnlineKhabar.com with modern design, smooth interactions, and responsive layout.

## Features

### Core Features
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop
- **Server-Side Rendering (SSR)**: Fast page loads with Next.js App Router
- **Dark Mode**: Built-in light/dark theme toggle
- **Progressive Web App Ready**: Optimized for all devices
- **Accessibility**: WCAG 2.1 compliant with semantic HTML and ARIA attributes

### Content Management
- **Article System**: Full-featured article pages with metadata, images, and related content
- **Category Filtering**: Browse articles by category (News, Business, Sports, etc.)
- **Search Functionality**: Powerful search across articles, titles, tags, and descriptions
- **Pagination**: Browse through multiple pages of articles
- **Infinite Scroll**: Load more articles seamlessly

### Interactive Features
- **Hero Background Animation**: Animated particle system with Three.js
- **Featured Carousel**: Auto-rotating featured stories with smooth transitions
- **Scroll Reveals**: Animations triggered on scroll for engaging UX
- **Parallax Effects**: Depth-based visual effects
- **Reading Progress Bar**: Visual indicator of reading progress
- **Social Sharing**: Share articles on Facebook, Twitter, and via email

### Technical Excellence
- **TypeScript**: Full type safety across the project
- **Component Architecture**: Modular, reusable components
- **Mock Data**: Pre-populated with realistic news articles
- **Performance Optimized**: Code splitting, lazy loading, image optimization
- **SEO Ready**: Meta tags, structured data, and semantic HTML

## Project Structure

\`\`\`
app/
├── page.tsx                    # Home page with hero and featured articles
├── layout.tsx                  # Root layout with dark mode support
├── globals.css                 # Global styles and theme variables
├── article/
│   └── [id]/page.tsx          # Individual article page
├── category/
│   └── [slug]/page.tsx        # Category-filtered articles
├── all-news/page.tsx          # All articles with pagination
├── search/page.tsx            # Search results page
└── search/loading.tsx         # Loading state for search

components/
├── header.tsx                 # Navigation header with search
├── footer.tsx                 # Footer with links and info
├── article-card.tsx           # Reusable article card (grid/list)
├── hero-background.tsx        # Animated particle background
├── three-js-scene.tsx         # Three.js particle system
├── animated-carousel.tsx      # Auto-rotating featured stories
├── trending-tags.tsx          # Trending tags cloud
├── scroll-reveal.tsx          # Scroll-based reveal animations
├── parallax-section.tsx       # Parallax scrolling effects
├── reading-progress.tsx       # Reading progress bar
├── newsletter-signup.tsx      # Email subscription form
├── featured-section.tsx       # Editor's picks section
├── related-articles.tsx       # Related articles sidebar
├── social-share.tsx           # Social sharing buttons
└── ui/*                       # shadcn/ui components

lib/
├── types.ts                   # TypeScript interfaces
└── mock-data.ts              # Mock article data and helpers

public/
├── *.jpg                      # Article images
└── icons/                     # Favicon and app icons
\`\`\`

## Getting Started

### Prerequisites
- Node.js 18+ (LTS recommended)
- npm or yarn package manager

### Installation

1. **Clone or download the project**

2. **Install dependencies**
\`\`\`bash
npm install
# or
yarn install
\`\`\`

3. **Run the development server**
\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

4. **Open your browser**
Navigate to `http://localhost:3000`

### Building for Production

\`\`\`bash
npm run build
npm run start
\`\`\`

## Configuration

### Theme Customization

Edit `app/globals.css` to customize colors, typography, and spacing:

\`\`\`css
:root {
  --primary: oklch(0.35 0.15 325);  /* Primary brand color */
  --accent: oklch(0.65 0.18 35);    /* Accent color */
  --background: oklch(0.98 0 0);    /* Background color */
  /* ... more variables ... */
}
\`\`\`

### Adding Articles

Edit `lib/mock-data.ts` to add or modify articles:

\`\`\`typescript
export const MOCK_ARTICLES: Article[] = [
  {
    id: '1',
    title: 'Your Article Title',
    description: 'Brief description',
    content: 'Full article content',
    image: '/path/to/image.jpg',
    category: 'News',
    author: 'Author Name',
    date: '2024-12-02',
    readTime: 5,
    tags: ['tag1', 'tag2'],
    views: 1000,
    featured: false,
  },
  // ... more articles ...
];
\`\`\`

## Component Documentation

### Header Component
Navigation header with dark mode toggle and search:
- Sticky positioning
- Responsive mobile menu
- Category navigation
- Search input (mobile and desktop)

### ArticleCard Component
Reusable card for displaying articles:
- Grid variant: Card layout with image, title, and metadata
- List variant: Horizontal layout with thumbnail and details
- Hover effects and smooth transitions

### HeroBackground Component
Animated canvas-based background:
- Particle system with movement
- Gradient overlay
- Responsive resizing
- Performance optimized

### AnimatedCarousel Component
Auto-rotating featured stories:
- Smooth transitions between slides
- Manual navigation with arrows
- Dot indicators
- Auto-advance every 5 seconds

### ScrollReveal Component
Scroll-triggered animations:
- Fade-in and slide-up effects
- Configurable delays
- Intersection Observer API
- Performance optimized

## API Routes (Ready for Backend)

The project structure supports the following API endpoints:

\`\`\`
GET /api/articles              # Get all articles
GET /api/articles/:id          # Get single article
GET /api/articles?category=    # Filter by category
GET /api/search?q=             # Search articles
GET /api/categories            # Get all categories
POST /api/comments             # Post comment (placeholder)
\`\`\`

## Performance Optimization

- **Code Splitting**: Automatic with Next.js
- **Image Optimization**: next/image with responsive sizes
- **CSS**: Tailwind CSS with purging
- **JavaScript**: Lazy loading for Three.js
- **Caching**: Browser and server-side caching ready

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

- [ ] Real API integration (replace mock data)
- [ ] User authentication and accounts
- [ ] Comment system with moderation
- [ ] Article ratings and bookmarks
- [ ] Newsletter email integration
- [ ] Advanced analytics tracking
- [ ] Article recommendation engine
- [ ] Video article support
- [ ] Live blog feature
- [ ] Push notifications

## Dependencies

### Core
- `next`: 16.0+ (App Router)
- `react`: 19+
- `react-dom`: 19+

### UI & Styling
- `tailwindcss`: 4.0+
- `lucide-react`: Icons
- `shadcn/ui`: Component library

### 3D & Animation
- `three`: 3D graphics library

### Utilities
- `typescript`: Type safety
- `date-fns`: Date formatting (optional)

## License

MIT License - Feel free to use this project for personal or commercial purposes.

## Support

For questions or issues:
1. Check the existing code comments
2. Review the component documentation above
3. Examine mock data for usage examples
4. Refer to official Next.js and Three.js documentation

## Contributing

Feel free to fork, modify, and improve this project. Some contribution ideas:
- Add more mock articles
- Create new themes
- Implement additional Three.js effects
- Add accessibility improvements
- Create additional animation components
- Improve mobile responsiveness

---

**Built with ❤️ using Next.js, Three.js, and shadcn/ui**
\`\`\`

Now let's update the header and footer to include the newsletter signup:
