# Fitted

A mobile fashion marketplace for Nigeria with Zuri, an AI stylist.

Front-end only foundation: React, Vite, Tailwind CSS, React Router, Framer Motion and lucide-react. Mock data lives in `src/data/mock.js`. No backend.

## Run

```sh
npm install
npm run dev
```

The app renders inside a 390 x 844 phone frame centred on desktop, and fills the screen on phones.

## Design system

Part 1 of the design system is implemented as reusable components with states in `src/components/ui`:

- Buttons, inputs, search pill, chips, underline tabs
- Hero banner, category tile, product card, swatch, size chip, product sheet
- Outfit card, budget bar, quantity stepper, chat bubbles
- Bottom sheet, order timeline, toast, skeleton, empty state

Shell pieces live in `src/components`: AppShell, BottomNav, PageHeader, Placeholder and Reset demo.

## Routes

Every screen is a placeholder that shows only its screen name. Bottom navigation appears on Home, Shop, Zuri, Wishlist and Profile. All other screens use the page header. Filters, size guide and swap item are bottom sheets, not routes.

## Store and format

`src/store/StoreContext.jsx` holds user, guest flag, cart, wishlist, saved looks, current look, Zuri conversation, measurements, style tags, orders and checkout choices. The Reset demo button (desktop, outside the phone frame) restores the initial mock state.

`src/lib/format.js` formats money as ₦28,500 and dates as 22 Nov 2026.
