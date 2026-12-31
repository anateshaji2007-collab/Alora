# Alora — Boutique Dress Store (Demo)

Alora is a responsive, frontend-only online dress boutique built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **React Router (`HashRouter`)**.

> **Demo Notice:** This storefront runs entirely in the browser with no backend server, database, or API keys. Cart, wishlist, coupons, and orders are persisted locally in `localStorage`. Checkout simulates Cash on Delivery only and never collects card or banking details.

## Features

- **Home**: Editorial hero banner, 5 curated categories (Casual, Party, Ethnic, Office, Bridal), new arrivals, bestsellers, and delivery promise.
- **Shop**: Search, filters (category, size, colour, price, saved wishlist), and sorting across 20 sample dresses priced in `₹`.
- **Product Detail**: Multi-view gallery, size selector, interactive size guide modal, stock status, 6-digit PIN code delivery estimator, wishlist toggle, and related dresses.
- **Cart & Drawer**: Slide-over bag drawer plus full Cart page with quantity steppers, item removal, coupon codes, and live price breakdown.
- **Checkout**: Validated delivery address form, selectable home-delivery slots, Cash on Delivery only, and order confirmation screen with generated Order ID.
- **Track Order**: Lookup by Order ID or pick a saved order to step through the simulated delivery timeline (`Placed → Packed → Shipped → Out for Delivery → Delivered`).
- **Information Pages**: About, Contact, FAQ, Returns & Exchange, and Privacy Policy.

### Demo Coupon Codes

| Code | Offer | Minimum Order |
| --- | --- | --- |
| `ALORA10` | 10% off (up to ₹1,500) | ₹2,999 |
| `WELCOME500` | Flat ₹500 off | ₹4,500 |
| `BRIDAL15` | 15% off (up to ₹3,500) | ₹12,000 |

## Replacing Placeholder Images

All 20 sample dresses live in `src/data/products.ts` and use ES-imported lookbook images from `src/assets/images/`. Because they are ES-imported, Vite automatically bundles them with relative paths (`base: './'`) so images work cleanly both locally and inside a GitHub Pages repository subfolder.

To swap in custom photography:
1. Place your image files (`.jpg` / `.webp`) in `src/assets/images/`.
2. Import them at the top of `src/data/products.ts`.
3. Update the `src` values inside the corresponding product's `images` array.

## Local Development

**Prerequisites:** Node.js (current LTS recommended)

```bash
# Install dependencies
npm install

# Start the local dev server
npm run dev

# Build for production (outputs to dist/)
npm run build

# Preview the production build locally
npm run preview
```

## Deploying to GitHub Pages

This project includes a ready-to-use GitHub Actions workflow at `.github/workflows/deploy.yml` and uses `base: './'` in `vite.config.ts` alongside `HashRouter` for reliable subfolder routing.

1. Push this repository to GitHub with `main` as your default branch.
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Every push to `main` (or a manual run from the **Actions** tab) will install dependencies, run `npm run build`, upload `dist/`, and publish your site to `https://<username>.github.io/<repository-name>/`.
