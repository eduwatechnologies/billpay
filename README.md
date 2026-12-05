# BillPay (prototype)

Expo SDK 54, React Native 0.81, Expo Router, NativeWind (Tailwind), Reanimated 4.

## Run
```bash
npm install
npx expo start
```
Scan the QR code with Expo Go (SDK 54) on your phone, or press `a` for an Android emulator.

## Animation
- `components/Reveal.tsx`: staggered fade and slide-in. Wrap any block and set `index` to stagger it. Replays each time a screen gains focus.
- `components/CountUp.tsx`: the wallet balance counts up on Home.
- `components/PressableScale.tsx`: buttons and tiles spring down when pressed.
- `components/AdCarousel.tsx`: auto-advancing carousel with animated dots.
- Screen transitions are set in `app/_layout.tsx` (slide, fade, slide from bottom for Fund wallet).

## Placeholders
Anything in `[SQUARE BRACKETS]` (brand, bank name, ad copy) and the data plan prices in `lib/data.ts` are samples.
This is front-end only: no backend, wallet ledger, or payment provider is connected yet.
# billpay
