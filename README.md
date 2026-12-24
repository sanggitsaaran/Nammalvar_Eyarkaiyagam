# Nammalvar Eyarkaiyagam

[Visit the store](https://nammalvar-eyarkaiyagam.vercel.app/)

Organic farm products in Coimbatore, Tamil Nadu. Customers can call the store or review a prefilled WhatsApp order before sending it. Delivery and payment are arranged directly with the store. Opening WhatsApp preserves the cart.

## Store configuration

Copy .env.example to .env.local for local use and configure the same two public variables in Vercel. Keep private credentials out of the frontend. On a new Supabase project, apply the SQL migration once, enable Google login and allow the exact /admin redirect for each site origin. After each family member signs in, use supabase/authorize-editor.sql in the dashboard with their verified Google user ID.

The bilingual /admin page updates availability and pack prices. Supabase overrides take precedence over repository defaults. The cart checks again before opening WhatsApp. If the check fails, customers can retry or call. Without Supabase configuration the site uses the static catalog alone.

## Local development

Use Node.js 22 and npm. Run these commands from the repository root.

~~~sh
npm ci
npm run dev
~~~

Open the local URL printed by Vite. Before deploying, run the following checks.

~~~sh
npm run lint
npm test
npm run build
npm run preview
~~~

The production build goes into `dist/`. Vercel uses vercel.json to serve the React app on direct visits to /products, /cart and /admin. After deployment, reload all three pages and check that adding a product, changing its quantity and refreshing the cart preserves the total.

## Repository guide

| Location | Contents |
| --- | --- |
| src/pages | Product listing and shopping cart |
| src/App.jsx | Routes and home page layout |
| src/components | Navigation, home sections, product cards and filters |
| src/constants/index.jsx | Store content, testimonials, ordering instructions and links |
| src/constants/products.js | Categories, products, pack sizes and rupee prices |
| src/context | Cart state, browser storage and useCart hook |
| src/assets | Farm photos, product photos and avatars |
| public | Store logo and favicon |
| tests | Catalog integrity checks |

## Updating products

The first available pack is selected by default. Each pack has its own editable price in rupees. Additional sizes were initially priced proportionally to the listed pack, rounded to whole rupees. Check these prices before publishing.

Keep product IDs stable. Add a pack to the product's packs array for each confirmed selling size, for example { size: "500g", price: 120 }. Set isAvailable to false on a product or available to false on an individual pack to disable ordering. Listed products default to orderable. Confirm stock with the store.

Saved carts use current catalog prices. Removing a product or changing a pack size can remove that item from existing carts. Replace placeholderImg with an imported photo when available.

## Contact

270, Ranga Konar St, Kattoor Main, Ram Nagar, Coimbatore, Tamil Nadu 641009

[Call +91 78459 80054](tel:+917845980054) or [email the store](mailto:nammalvarkovai@gmail.com).
