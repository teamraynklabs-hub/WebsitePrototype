# Mera Pind Balle Balle - Rural Empowerment Website

A beautifully designed, production-quality Next.js website prototype for **Mera Pind Balle Balle**, a brand dedicated to empowering rural women artisans through authentic handmade products.

## 🌾 About the Brand

Mera Pind Balle Balle represents:
- **Pride** - Celebrating traditional craftsmanship
- **Empowerment** - Supporting rural women to become self-reliant
- **Authenticity** - 100% genuine handmade products from villages

**Mission:** "Now Every Village Will Be Self Reliant"

## ✨ Features

### Pages
- **Home** - Full-screen hero, featured products, categories, testimonials
- **Products** - Filterable grid with category, price range, and search filters
- **Product Detail** - Large images, artisan stories, benefits, related products
- **About** - Brand story, mission, impact statistics, journey timeline
- **Story** - Emotional storytelling with artisan profiles
- **Blog** - Blog listing and detail pages with SEO-ready layout
- **Contact** - Contact form, WhatsApp integration, business info
- **Cart** - LocalStorage-based shopping cart with order summary

### Technical Features
- ✅ Fully responsive mobile-first design
- ✅ Sticky navbar with smooth animations
- ✅ Shopping cart with LocalStorage persistence
- ✅ Wheat pattern backgrounds and warm mustard-orange branding
- ✅ ShadCN UI components for consistency
- ✅ SEO-ready with proper meta tags
- ✅ TypeScript for type safety
- ✅ Tailwind CSS for styling

## 🚀 Getting Started

### Prerequisites
- Node.js 20+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:5000](http://localhost:5000)

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
mera-pind-balle-balle/
├── app/                      # Next.js app directory
│   ├── about/               # About page
│   ├── blog/                # Blog pages
│   ├── cart/                # Shopping cart
│   ├── contact/             # Contact page
│   ├── products/            # Products listing & detail
│   ├── story/               # Story page
│   ├── layout.tsx           # Root layout with navbar/footer
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── components/              # Reusable components
│   ├── ui/                  # ShadCN UI components
│   └── shared/              # Shared components (Navbar, Footer)
├── data/                    # JSON data files
│   ├── products.json        # Product catalog
│   ├── blogs.json           # Blog posts
│   └── testimonials.json    # Customer testimonials
├── lib/                     # Utility functions
│   ├── utils.ts             # Helper functions
│   └── cart-context.tsx     # Shopping cart context
└── public/                  # Static assets
    ├── logo.png             # Brand logo
    └── products/            # Product images (placeholder)
```

## 🎨 Design System

### Colors
- **Mustard Yellow** - Primary brand color (#f59e0b)
- **Orange** - Accent color (#d97706)
- **Earthy Tones** - Warm, natural background colors
- **White** - Clean, modern contrast

### Typography
- Modern, clean fonts with subtle desi feel
- Bilingual support (English + Punjabi)

### Components
- Rounded cards with soft shadows
- Warm gradients
- Wheat pattern backgrounds
- Village-made badges
- Smooth animations

## 🛍️ Product Categories

1. **Spiritual** - Diyas, incense sticks, religious items
2. **Wellness** - Organic turmeric, herbal tea, natural products
3. **Food** - Desi ghee, honey, traditional foods
4. **Handicrafts** - Phulkari, bamboo baskets, handwoven items

## 👩‍🌾 Artisan Stories

Each product features:
- Artisan name and village
- Traditional skill/craft
- Personal story
- Direct impact message

## 📦 Deployment Options

### Option 1: Deploy to Render

1. **Create a ZIP file:**
   ```bash
   zip -r merapind.zip . -x "node_modules/*" ".next/*" ".git/*"
   ```

2. **Upload to Render:**
   - Go to [Render.com](https://render.com)
   - Create a new Web Service
   - Upload your ZIP file
   - Set build command: `npm install && npm run build`
   - Set start command: `npm start`
   - Deploy!

### Option 2: Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Option 3: Deploy to Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod
```

## 🔧 Environment Configuration

For production, you may want to add:

```env
NODE_ENV=production
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

## 📱 Mobile Responsive

The website is fully responsive across all devices:
- Mobile phones (320px+)
- Tablets (768px+)
- Desktops (1024px+)
- Large screens (1440px+)

## 🎯 Prototype Notice

This is a **presentation prototype** designed to showcase:
- Brand identity and design system
- User experience and interface
- Product catalog and artisan stories
- Shopping cart functionality (LocalStorage only)

**Note:** Checkout is disabled as this is a frontend-only prototype.

## 📄 License

This project is created for demonstration purposes.

## 🙏 Acknowledgments

Inspired by the incredible rural women artisans of Punjab who preserve traditional crafts while building self-reliant communities.

---

**Made with ❤️ for rural empowerment**

*"Now Every Village Will Be Self Reliant"*
# WebsitePrototype
