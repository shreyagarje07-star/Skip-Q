# SkipQ – Campus Canteen Skip-the-Queue App

A clean React Native (Expo) prototype for college canteens.

## Features

### Screen 1 – Live Crowd Status
- Two canteens: **Main Canteen** & **Juice Center**
- Color-coded badges: 🟢 Empty · 🟡 Moderate · 🔴 Crowded
- Estimated wait time
- Pull-to-refresh + refresh button (randomizes status for demo)

### Screen 2 – Pre-Order Menu
- 4 items: Samosa ₹15, Veg Puff ₹20, Cold Coffee ₹40, Sandwich ₹30
- Emoji image placeholders
- Add to Cart
- Floating dark cart bar with total + Checkout button

### Screen 3 – Checkout & QR Pickup
- Order summary
- **Pay with Razorpay** (mock payment flow)
- After payment: large QR code, order number, counter number, ready time
- “Scan to Collect” button

## Design
- Clean minimal UI
- Primary green `#16A34A` + accent orange `#EA580C`
- Soft cards, rounded corners, subtle shadows

## Run the app

```bash
cd SkipQ
npm install
npx expo start
```

Then scan the QR with Expo Go, or press `w` for web / `a` for Android emulator.

## Tech Stack
- Expo + React Native
- React Navigation (Bottom Tabs + Native Stack)
- Context API for cart
- react-native-qrcode-svg for QR generation
- @expo/vector-icons (Ionicons)

Mock data only – no real backend or payment gateway.
