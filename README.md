# Imboni Car Rentals

Vue 3 + Tailwind CSS site for renting and selling cars in Kigali, Rwanda.

## Getting started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Project structure

- `src/views/` — Home, Cars (browse/filter), CarDetail, Checkout, Bookings, About
- `src/components/` — NavBar (with mobile hamburger), SiteFooter, CarCard, PlateTag (signature badge component)
- `src/composables/useCars.js` — mock car catalogue (swap for a real API later)
- `src/composables/usePayment.js` — talks to the `imboni-backend` service (separate project)
  to trigger real MTN MoMo / Airtel Money payments and poll for confirmation.

## Design system

- Colors, fonts, and the "plate-tag" signature component are defined in
  `tailwind.config.js` and `src/style.css`.
- Fonts: Poppins (display), Inter (body), Space Mono (data/badges).

## Payment setup

This frontend expects the `imboni-backend` service to be running (locally or
deployed) to actually process MoMo/Airtel payments — see that project's README
for full setup, including getting MTN/Airtel API credentials.

```bash
cp .env.example .env
```

Set `VITE_API_BASE_URL` in `.env` to wherever the backend is running
(`http://localhost:4000` for local dev, or your deployed Render/Railway URL
once it's live).
