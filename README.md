# Fitted

A fashion shopping app with Zuri, an AI stylist. Warm peach and cream surfaces, a vivid orange accent, Playfair Display for the wordmark and page titles, Inter for everything else.

## Run

```bash
npm install
npm run dev
```

Open the printed local URL. On desktop the app renders inside a 390 x 844 phone frame centred on a soft peach background.

## Screens

- Home: wordmark bar, search pill, hero banner, category tiles, New in row, looks by Zuri, two column grid
- Shop: serif title, search with sort sheet, underline tabs, filter chips, product grid
- Zuri: chat stylist with outfit cards and a budget bar, raised centre tab in the nav
- Product detail: full bleed photo with thumbnail rail, white sheet, sticky Add to bag
- Checkout: bag with budget bar, three step progress, delivery, payment, confirmation, order timeline
- Wishlist and Profile with saved pieces and orders

## Stack

Vite, React, TypeScript, lucide-react, Fontsource (Playfair Display and Inter). State lives in two small context providers (`src/store.tsx` for cart, wishlist and toasts, `src/nav.tsx` for tabs and the screen stack). Design tokens are in `src/styles/tokens.css`.
