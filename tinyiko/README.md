# Tinyiko Phones Repair — Website

Premium React website for Tinyiko Phones Repair, Mandela Square, Sebokeng.

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Start development server

```bash
npm start
```

Opens at `http://localhost:3000`

### 3. Build for production

```bash
npm run build
```

Output goes to `/build` — ready to deploy.

---

## 📁 Project Structure

```
src/
├── App.jsx                  # Root component, scroll progress bar
├── index.js                 # React DOM entry
├── index.css                # Global design system (CSS variables, animations)
└── components/
    ├── Loader.jsx            # Loading screen animation
    ├── Navbar.jsx            # Sticky navbar with blur, mobile menu
    ├── Hero.jsx              # Full-screen hero + Spline 3D + particles
    ├── Stats.jsx             # Animated counter stats bar
    ├── Services.jsx          # Services grid with glassmorphism cards
    ├── WhyUs.jsx             # Trust section + animated phone diagram
    ├── Pricing.jsx           # Pricing cards with WhatsApp CTAs
    ├── Testimonials.jsx      # Customer review cards
    ├── Contact.jsx           # Booking form → WhatsApp + map embed
    ├── Footer.jsx            # Footer with navigation
    └── WhatsAppFloat.jsx     # Floating WhatsApp button
```

---

## 🌐 Deployment — GitHub Pages

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to `package.json`:
   ```json
   "homepage": "https://yourusername.github.io/tinyiko-phones-repair",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary neon | `#00d4ff` |
| Secondary | `#7b2fff` |
| WhatsApp | `#25d366` |
| Background | `#020408` |
| Dark surface | `#040810` |
| Text | `#e8edf5` |
| Muted | `#6b7a99` |
| Font display | Syne 800 |
| Font body | DM Sans 300/400/500 |

---

## 📲 WhatsApp Integration

All CTAs route to `https://wa.me/27659613046` with pre-filled messages.
The contact form compiles form data into a WhatsApp message automatically.

---

## 🔧 Customisation

- **Business info**: update `WA_NUMBER`, address, hours in each component
- **Pricing**: edit `PLANS` array in `Pricing.jsx`
- **Services**: edit `SERVICES` array in `Services.jsx`
- **Testimonials**: edit `TESTIMONIALS` array in `Testimonials.jsx`
- **3D Scene**: swap Spline iframe URL in `Hero.jsx`

---

Built with React · Framer Motion · Spline · ❤️ by AYEYE Creative Agency
