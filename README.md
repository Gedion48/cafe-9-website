# Cafe 9 - Premium Café Website

A modern, elegant Next.js website for Cafe 9, a premium café located in Hawassa, Ethiopia.

## Features

- **Responsive Design**: Mobile-first approach with beautiful layouts on all devices
- **Modern Aesthetics**: Glassmorphism effects, smooth animations, and elegant color scheme
- **Multiple Pages**: Home, Menu, About, Contact, and Gallery
- **Interactive Components**: Category filtering, lightbox gallery, contact form
- **Accessibility**: ARIA labels, keyboard navigation, proper color contrast
- **SEO Optimized**: Meta tags, structured data, local business schema
- **Brand Identity**: Red (#E60023) and black color scheme with premium typography

## Quick Start

1. **Install Dependencies**
   \`\`\`bash
   npm install
   \`\`\`

2. **Run Development Server**
   \`\`\`bash
   npm run dev
   \`\`\`

3. **Open in Browser**
   Navigate to `http://localhost:3000`

4. **Build for Production**
   \`\`\`bash
   npm run build
   npm run start
   \`\`\`

## Project Structure

\`\`\`
cafe9/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── globals.css         # Global styles and theme
│   ├── page.tsx            # Home page
│   ├── menu/
│   ├── gallery/
│   ├── about/
│   └── contact/
├── components/
│   ├── header.tsx          # Navigation header
│   ├── footer.tsx          # Footer
│   ├── hero.tsx            # Hero section
│   ├── feature-highlights.tsx
│   ├── signature-items.tsx
│   └── mobile-menu.tsx
├── public/
│   ├── logo/               # Logo files (SVG + PNG variants)
│   ├── menu.json           # Menu data
│   └── [images]            # Gallery and other images
└── README.md
\`\`\`

## Customization Guide

### 1. Update Contact Information

Edit these files:
- `components/footer.tsx` - Phone, email, hours
- `app/contact/page.tsx` - Full contact details

**Key locations to update:**
- Phone: +251 94 490 9090 → Your number
- Email: contact@cafe9hawassa.com → Your email
- Address: Hussein Mall, Piassa, Hawassa → Your location

### 2. Replace Images

All placeholder images use `/placeholder.svg`. Replace with actual images:

\`\`\`bash
# Place your images in /public/
public/
├── logo/                    # Logo files
├── hero-image.jpg          # Hero background
├── cafe-interior.jpg       # Interior shots
└── gallery/                # Gallery images (12 total)
\`\`\`

Then update the URLs in component files:
- `components/hero.tsx` - Line for backgroundImage
- `app/gallery/page.tsx` - Image paths in galleryItems array
- `public/menu.json` - Image paths for menu items

### 3. Update Google Map Coordinates

In `app/contact/page.tsx`, find the iframe and update:
- Current: `5.02903°N, 38.29949°E` (Hawassa center)
- Replace with your exact café coordinates

Get coordinates from: https://www.google.com/maps/

Generate new embed code:
1. Go to Google Maps
2. Search your location
3. Click "Share" → "Embed a map"
4. Copy iframe code and replace in contact page

### 4. Edit Menu Items

Update `/public/menu.json`:
\`\`\`json
{
  "categories": [
    {
      "id": "coffee",
      "name": "Coffee",
      "items": [
        {
          "id": "espresso",
          "name": "Espresso",
          "description": "Your description",
          "price": "45 ETB",
          "badge": "Chef Special",
          "image": "/path/to/image.jpg"
        }
      ]
    }
  ]
}
\`\`\`

### 5. Update Opening Hours

Edit in two locations:
- `components/footer.tsx` - Hours array
- `app/contact/page.tsx` - Hours array

### 6. Social Media Links

Update in `components/footer.tsx`:
- Replace "#" with actual social media URLs
- Update font icons or use SVG icons

## Logo Usage

Logo files in `/public/logo/`:
- **SVG**: Fully scalable vector format - use for any size
- **1024px PNG**: High-resolution, use for large displays
- **128px PNG**: Recommended for website headers
- **64px PNG**: Small web icons
- **Favicon ICO**: Browser tab icon

Link favicon in `app/layout.tsx`:
\`\`\`html
<link rel="icon" href="/logo/cafe9_favicon.ico">
\`\`\`

## Design System

### Colors
- **Primary Red**: `#E60023` (CTAs, accents)
- **Black**: `#000000` (Text, dark sections)
- **White**: `#FFFFFF` (Background, light text)
- **Gray Accents**: `#F8F7F5`, `#E8E8E8`, `#D4D4D4`

### Typography
- **Headings**: Merriweather (serif)
- **Body**: Inter (sans-serif)

### Components
- **Glass Effect**: `.glass` class for frosted glass containers
- **Red Glow**: `.glow-red` class for animated glow effects
- **Fade In**: `.fade-in` class for scroll animations

## Accessibility Features

- Semantic HTML elements
- ARIA labels on navigation and forms
- Keyboard focus styles (red outline)
- Color contrast meets WCAG AA standards
- Alt text on all images
- Form validation and error messages
- Screen reader friendly

## Performance Tips

1. **Images**: Use Next.js Image component for optimization
2. **Lazy Loading**: Gallery images load on scroll
3. **Code Splitting**: Routes lazy-loaded automatically
4. **Font Optimization**: Google Fonts loaded efficiently

## Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy with one click
4. Domain setup through Vercel dashboard

### Deploy to Other Platforms

This is a standard Next.js app, works with:
- Netlify
- AWS Amplify
- Firebase
- Any Node.js hosting

## SEO & Local Business

The site includes:
- Meta titles and descriptions
- Open Graph tags for social sharing
- Structured data (LocalBusiness schema)
- Mobile-friendly design
- Fast performance

Update in `app/layout.tsx` for better local SEO.

## Forms & Backend

Current contact form is **client-side only**. For backend processing:

1. **Email Service**: Integrate Nodemailer or SendGrid
2. **Database**: Add Supabase or Firebase
3. **Form Library**: Consider React Hook Form

Example integration points in `app/contact/page.tsx`.

## Support & Customization

For major customizations:
- Modify colors in `app/globals.css`
- Edit animations in `@keyframes` sections
- Add new pages in `/app/` directory
- Create new components in `/components/`

## License

This project is ready for use. Feel free to modify and deploy for Cafe 9.

---

**Last Updated**: November 2025
**Version**: 1.0
**Built with**: Next.js 16, React 19, Tailwind CSS 4
\`\`\`

```json file="" isHidden
