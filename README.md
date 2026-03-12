# Carmi Designs - Website

A modern, responsive portfolio website for Carmi Designs showcasing innovative software solutions, IoT development, and custom application services.

## Features

- **Home Page**: Hero section with company overview
- **About Section**: Company mission and values
- **Services**: Core services including software development, mobile apps, and UI/UX design
- **IoT Section**: Detailed IoT solutions and capabilities
- **FAQ**: Comprehensive frequently asked questions
- **Contact Form**: Direct contact with Supabase integration
- **Responsive Design**: Mobile-first design that works on all devices
- **Modern UI**: Clean, professional design with smooth animations

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Database**: Supabase
- **Hosting**: Netlify

## Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with Supabase credentials (optional, for contact form):
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Development

Run the development server:

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Build

Build for production:

```bash
npm run build
```

The compiled files will be in the `dist/` folder.

## Deployment to Netlify

### Quick Deploy

1. **Connect Git Repository**:
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Select your repository provider (GitHub, GitLab, Bitbucket)
   - Choose your repository
   - Netlify will auto-detect settings (already configured in `netlify.toml`)
   - Click "Deploy"

2. **Custom Domain**:
   - In Netlify Dashboard → Domain settings → Add custom domain
   - Update DNS records with your domain registrar
   - SSL certificate is automatically provisioned

3. **Continuous Deployment**:
   - Every push to main branch triggers automatic deployment
   - View deployment logs in Netlify Dashboard
   - Rollback to previous deployments if needed

### Manual Deployment

1. Build locally: `npm run build`
2. Drag and drop `dist/` folder to Netlify
3. Get instant deployment with temporary URL

## Project Structure

```
src/
├── components/
│   ├── Header.tsx        - Navigation header
│   ├── Hero.tsx          - Hero section
│   ├── About.tsx         - About section
│   ├── Services.tsx      - Services section
│   ├── IoT.tsx          - IoT solutions section
│   ├── FAQ.tsx          - FAQ accordion
│   ├── Contact.tsx      - Contact form
│   ├── Footer.tsx       - Footer
│   └── Logo.tsx         - Logo with branding
├── pages/
│   ├── Home.tsx         - Main home page
│   ├── PrivacyPolicy.tsx - Privacy policy page
│   ├── TermsAndConditions.tsx - Terms page
│   └── TaskReminderPro.tsx - App details page
├── App.tsx              - Main app routing
├── main.tsx             - Entry point
└── index.css            - Global styles

netlify.toml             - Netlify configuration
DEPLOY_GUIDE.md          - Deployment instructions
```

## Features

### Logo with Branding
- Sacred C logo design with golden gradient
- Company tagline: "Simplifying. Empowering."
- Responsive sizing

### Navigation
- Sticky header with navigation menu
- Mobile-responsive hamburger menu
- Smooth scroll navigation
- Links to Home, About, Services, IoT, FAQ, and Contact

### Contact Form
- Email validation
- Message field with character limit
- Integration with Supabase for data storage
- Automatic email notifications

### Task Reminder Pro
- Dedicated product page at `/task-reminder-pro`
- Features showcase
- User testimonials
- Technical specifications
- Download links for Android and Windows

## Customization

### Colors
Edit `tailwind.config.js` to change the color scheme. Current theme uses amber/golden colors.

### Content
- Update text in each component file
- Add/remove FAQ items in `src/components/FAQ.tsx`
- Modify services in `src/components/Services.tsx`

### Images
- Replace images in `public/` folder
- Update image paths in components

## Environment Variables

Optional for contact form functionality:
- `VITE_SUPABASE_URL` - Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Supabase anonymous key

## Performance

- Optimized bundle size (~200KB gzipped)
- Fast load times with Netlify CDN
- Lazy loading for images
- Code splitting for faster page loads

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## SEO

- Semantic HTML structure
- Meta tags for page titles
- Responsive viewport configuration
- Fast load times

## License

Private - Carmi Designs

## Support

For questions or issues:
- Email: mail@carmidesigns.com
- Located in Kochi, Kerala, India

## Additional Resources

- [Netlify Documentation](https://docs.netlify.com)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite Documentation](https://vitejs.dev)
