# Quick Setup Guide

## Immediate Next Steps

### 1. Update Payment Information (Required)

Edit `/data/payment-config.ts`:

```typescript
export const paymentMethods = {
  paypal: {
    email: 'YOUR-PAYPAL-EMAIL@example.com', // Update this
  },
  crypto: {
    wallets: {
      usdt: 'YOUR-USDT-WALLET-ADDRESS', // Update this
      btc: 'YOUR-BTC-WALLET-ADDRESS',   // Update this
      eth: 'YOUR-ETH-WALLET-ADDRESS',   // Update this
    },
  },
  momo: {
    phoneNumber: 'YOUR-MOMO-PHONE',     // Update this
    accountName: 'YOUR-ACCOUNT-NAME',   // Update this
  },
};
```

### 2. Update WhatsApp Number (Required)

Edit `/components/WhatsAppButton.tsx` (line 5):

```typescript
const phoneNumber = 'YOUR-WHATSAPP-NUMBER'; // Example: '237670123456'
```

### 3. Update Your Products (Optional)

Edit `/data/products.ts` to customize:
- Product names, descriptions, and prices
- Product images (replace Pexels URLs with your own)
- Download links (update with your file hosting URLs)
- Add or remove products

### 4. Update Domain (Required for Production)

Update these files with your actual domain:

1. `/app/layout.tsx` (line 11):
```typescript
metadataBase: new URL('https://YOUR-DOMAIN.com'),
```

2. `/app/sitemap.ts` (line 5):
```typescript
const baseUrl = 'https://YOUR-DOMAIN.com';
```

3. `/app/robots.ts` (line 11):
```typescript
sitemap: 'https://YOUR-DOMAIN.com/sitemap.xml',
```

### 5. Configure Email Delivery (Optional but Recommended)

For actual email delivery, choose one option:

**Option A: EmailJS (Easiest)**
1. Sign up at https://www.emailjs.com/
2. Install: `npm install @emailjs/browser`
3. Create an email template in EmailJS dashboard
4. Get your Service ID, Template ID, and Public Key
5. Update `/app/confirmation/page.tsx` to use EmailJS SDK

**Option B: Custom Email Service**
- Integrate SendGrid, AWS SES, or your preferred service
- Update `/lib/email.ts` with your email API

### 6. Deploy to Production

**Recommended: Vercel**
```bash
# Push to GitHub
git add .
git commit -m "Initial commit"
git push origin main

# Then deploy on Vercel
# 1. Go to vercel.com
# 2. Import your GitHub repository
# 3. Click "Deploy"
```

**Alternative: Netlify**
- Build command: `npm run build`
- Publish directory: `.next`

## Testing Locally

```bash
# Development mode
npm run dev

# Production build
npm run build
npm start
```

Visit http://localhost:3000

## File Structure Overview

```
Key files to customize:
├── data/
│   ├── products.ts          # Your products and categories
│   └── payment-config.ts    # Payment methods configuration
├── components/
│   └── WhatsAppButton.tsx   # WhatsApp number
├── app/
│   ├── layout.tsx           # Site metadata and domain
│   ├── sitemap.ts           # SEO sitemap
│   └── robots.ts            # SEO robots.txt
└── lib/
    └── email.ts             # Email configuration
```

## Support

Need help? Check the full README.md for detailed documentation.
