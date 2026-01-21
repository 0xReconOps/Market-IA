# DigiStore - Premium Digital Products E-Commerce

A modern, production-ready e-commerce website built with Next.js 13 (App Router), React, TypeScript, and Tailwind CSS for selling digital products.

## Features

- Modern, conversion-focused UI/UX design
- 4 Product categories: Ebooks, Logos, Flyers, Mannequins
- 20 Digital products (5 per category)
- Multiple payment methods: PayPal, Cryptocurrency (USDT, BTC, ETH), MTN Mobile Money
- Instant download delivery via email
- WhatsApp AI bot integration for customer support
- Fully responsive mobile-first design
- SEO optimized with sitemap and robots.txt
- No database required - uses static data
- Fast performance with Next.js App Router

## Tech Stack

- **Framework**: Next.js 13 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Configure your settings (see Configuration section below)

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Configuration

### 1. Payment Information

Edit `/data/payment-config.ts` to update your payment details:

- **PayPal**: Update the email address
- **Cryptocurrency**: Update wallet addresses for USDT, BTC, and ETH
- **MTN MoMo**: Update phone number and account name

### 2. WhatsApp Bot

Edit `/components/WhatsAppButton.tsx`:

- Update the `phoneNumber` variable with your WhatsApp number (format: country code + number, e.g., "1234567890")
- Customize the pre-filled message

### 3. Email Delivery

The project includes a basic email template in `/lib/email.ts`. To enable actual email sending:

**Option 1: EmailJS (Recommended)**
1. Create a free account at [EmailJS](https://www.emailjs.com/)
2. Install EmailJS: `npm install @emailjs/browser`
3. Get your Service ID, Template ID, and Public Key
4. Update the email sending logic in `/app/confirmation/page.tsx`

**Option 2: Custom Email Service**
- Integrate with your preferred email service (SendGrid, AWS SES, etc.)
- Update the email sending logic in `/lib/email.ts`

### 4. Product Data

Edit `/data/products.ts` to:
- Add/remove products
- Update product details (name, description, price, images)
- Update download links
- Modify categories

### 5. Images

- Product images are currently using Pexels stock photos
- Replace with your own product images by updating the `image` field in `/data/products.ts`

### 6. Domain Configuration

Update the base URL in:
- `/app/sitemap.ts` - Change `baseUrl` to your domain
- `/app/robots.ts` - Update the sitemap URL

## Project Structure

```
project/
├── app/
│   ├── category/[slug]/     # Category pages
│   ├── product/[id]/        # Product detail pages
│   ├── checkout/            # Checkout page
│   ├── confirmation/        # Order confirmation
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Homepage
│   ├── sitemap.ts           # SEO sitemap
│   └── robots.ts            # SEO robots.txt
├── components/
│   ├── Header.tsx           # Navigation header
│   ├── Footer.tsx           # Site footer
│   ├── ProductCard.tsx      # Product card component
│   ├── CategoryCard.tsx     # Category card component
│   └── WhatsAppButton.tsx   # WhatsApp float button
├── data/
│   ├── products.ts          # Product data
│   └── payment-config.ts    # Payment configuration
└── lib/
    └── email.ts             # Email utilities
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure build settings
4. Click "Deploy"

### Deploy to Netlify

1. Push your code to GitHub
2. Import your repository on [Netlify](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `.next`
5. Click "Deploy"

## Customization

### Colors

The site uses orange as the primary color. To change:
1. Update Tailwind classes in components (replace `orange-600`, `orange-700`, etc.)
2. Update gradient colors in homepage hero section

### Content

- Update site name and branding in `/components/Header.tsx` and `/components/Footer.tsx`
- Modify homepage content in `/app/page.tsx`
- Update metadata in `/app/layout.tsx`

## SEO Optimization

The site includes:
- Semantic HTML structure
- Meta tags and Open Graph tags
- Dynamic metadata for product and category pages
- Sitemap for search engines
- Robots.txt configuration
- Fast loading performance

## Support

For questions or issues:
- Email: support@digistore.com
- WhatsApp: Click the floating button on any page

## License

This project is proprietary and confidential.

## Notes

- No database is used - all data is static
- No authentication system included
- Payment verification is manual (trust-based)
- Email delivery requires configuration
- Download links are placeholder URLs - update with actual file hosting

---

Built with ❤️ using Next.js and React
