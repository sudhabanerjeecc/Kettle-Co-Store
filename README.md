# ☕ Kettle & Co. – Aurora Pour-Over Kettle Product Detail Page

A premium editorial-style Product Detail Page (PDP) built with **React**, **Vite**, **TypeScript**, and **Tailwind CSS**, showcasing the **Aurora Pour-Over Kettle** for the fictional luxury coffeeware brand **Kettle & Co.**

🔗 **Live Demo:** https://kettle-co-store.vercel.app/ *(Update if different)*

🔗 **Repository:** https://github.com/sudhabanerjeecc/Kettle-Co-Store

---

## 📖 Project Overview

This project was created to demonstrate the implementation of a modern, premium e-commerce Product Detail Page following strict design, accessibility, and user experience requirements.

The page presents the **Aurora Pour-Over Kettle** in an elegant editorial layout inspired by luxury lifestyle and coffee brands.

The implementation focuses on:

* Premium visual design
* Accessibility (WCAG AA compliance)
* Responsive layouts
* Component architecture
* State management
* Interactive product selection
* Loading, Empty, Error, and Success states

---

## ✨ Features

### 🖼️ Editorial Product Gallery

* Large hero product image
* Thumbnail navigation
* Keyboard accessible controls
* Smooth image switching
* Loading skeleton states

### ☕ Product Information

* Aurora Pour-Over Kettle details
* Product pricing
* Star rating display
* Product description
* Quantity selector
* Add to Cart functionality

### 🎨 Variant Selection

Available color options:

* Copper
* Matte Black
* Cream

Includes:

* Active selection state
* Out-of-stock handling
* Disabled purchase actions

### 🛒 Add To Cart Experience

* Interactive quantity stepper
* Success toast notification
* Accessible feedback states

### 📋 Product Specifications

Detailed specification table including:

* Capacity
* Material
* Weight
* Compatibility
* Dimensions

### 🛡️ Trust Badges

Custom badge section featuring:

* Free Returns
* 2-Year Warranty
* Ships Within 24 Hours

### 🎛️ State Dashboard

Built-in testing panel allowing designers and reviewers to preview:

* Normal State
* Loading State
* Empty State
* Error State
* Success Toast

---

## ♿ Accessibility

This project was designed with accessibility as a first-class requirement.

### WCAG AA Compliance

To maintain visual consistency while satisfying accessibility requirements:

| Color   | Usage                  |
| ------- | ---------------------- |
| #3b2a20 | Espresso Primary       |
| #f4ece2 | Cream Background       |
| #c2703d | Copper Accent          |
| #9c4b1a | Accessible Copper Text |

### Accessibility Features

* WCAG AA color contrast
* Keyboard navigation
* Focus indicators
* Semantic HTML
* Accessible form controls
* Screen-reader friendly interactions
* Proper image alt text

---

## 🎨 Design System

### Brand Colors

```css
Espresso: #3b2a20
Cream: #f4ece2
Copper: #c2703d
Copper Dark: #9c4b1a
```

### Typography

#### Display Font

* Playfair Display

#### Body Font

* Plus Jakarta Sans

---

## 🛠 Tech Stack

### Frontend

* React
* TypeScript
* Vite

### Styling

* Tailwind CSS
* Custom CSS Animations

### UI Architecture

* Component-Based Design
* Responsive Layout System

### Tooling

* ESLint
* PostCSS
* npm

---

## 📂 Project Structure

```text
src/
│
├── components/
│   ├── ImageGallery.tsx
│   ├── ProductInfo.tsx
│   ├── SpecsAndBadges.tsx
│   ├── StateDashboard.tsx
│   └── Toast.tsx
│
├── assets/
│
├── hooks/
│
├── data/
│
├── App.tsx
├── main.tsx
│
└── index.css
```

---

## 🚀 Installation

### Clone Repository

```bash
git clone https://github.com/sudhabanerjeecc/Kettle-Co-Store.git
```

### Navigate To Project

```bash
cd Kettle-Co-Store
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

---

## 🏗 Build Project

Create a production build:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

---

## 🧪 Testing & Verification

### Build Verification

```bash
npm run build
```

Ensures:

* TypeScript compilation succeeds
* Production bundle generates correctly

### Manual Testing Checklist

#### Product Flow

* Select variant
* Change quantity
* Add to cart

#### Out of Stock

* Select unavailable variant
* Verify CTA disabled state

#### Loading State

* Enable Loading mode from State Dashboard

#### Error State

* Trigger mock API error

#### Empty State

* Trigger product unavailable view

#### Success State

* Trigger custom toast notification

#### Responsive Testing

Verify layouts at:

* 375px (Mobile)
* 768px (Tablet)
* 1280px+ (Desktop)

---

## 📱 Responsive Design

The Product Detail Page has been optimized for:

| Device  | Width   |
| ------- | ------- |
| Mobile  | 375px+  |
| Tablet  | 768px+  |
| Desktop | 1280px+ |

Features include:

* Responsive image gallery
* Fluid typography
* Adaptive layouts
* Touch-friendly controls

---

## 🎯 Key Highlights

✅ Premium Editorial Design

✅ WCAG AA Accessibility

✅ Responsive Across Devices

✅ Interactive Product Variants

✅ Loading, Empty & Error States

✅ Custom Toast Notifications

✅ Component-Based Architecture

✅ Production Ready

---

## 📸 Screenshots

Add screenshots here:

```text
/public/screenshots/home.png
/public/screenshots/mobile.png
/public/screenshots/loading-state.png
/public/screenshots/error-state.png
```

---

## 🔮 Future Improvements

Potential enhancements:

* Real cart integration
* Product recommendations
* Wishlist support
* Product reviews system
* Inventory API integration
* Dark mode support
* Animations with Framer Motion
* CMS integration

---

## 👨‍💻 Author

**Sudha Chandan Banerjee**

GitHub:
https://github.com/sudhabanerjeecc

---

## 📄 License

This project was created as a frontend implementation challenge and is available for educational and portfolio purposes.

---

### ⭐ If you found this project helpful, consider giving the repository a star.
