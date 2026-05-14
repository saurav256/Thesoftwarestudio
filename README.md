# TheSoftwareStudio

A modern freelance studio website built with **Next.js 16**, **Tailwind CSS v4**, and **Framer Motion**. Offers services in web design, development, graphic design, content writing, SEO, branding, and college projects.

## 🌐 Live Demo

> Coming soon on Vercel

---

## 🗂️ Project Structure

```
TheSoftwareStudio/
├── app/
│   ├── about/
│   │   └── page.tsx          # About page
│   ├── contact/
│   │   └── page.tsx          # Contact page
│   ├── portfolio/
│   │   └── page.tsx          # Portfolio page
│   ├── services/
│   │   └── page.tsx          # Services page
│   ├── globals.css            # Global styles + Tailwind import
│   ├── layout.tsx             # Root layout with Navbar & Footer
│   └── page.tsx               # Home page
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx         # Responsive navbar with scroll effect
│   │   └── Footer.tsx         # Footer with social links
│   └── sections/
│       ├── Hero.tsx           # Hero section with stats
│       ├── Services.tsx       # Services grid + College Projects
│       ├── TechMarquee.tsx    # Scrolling technology logos strip
│       ├── Portfolio.tsx      # Portfolio projects grid
│       ├── ContactForm.tsx    # Contact form (Web3Forms)
│       └── About.tsx          # About section with values
├── public/                    # Static assets
├── next.config.ts
├── postcss.config.mjs
├── tailwind.config (v4 via postcss)
├── tsconfig.json
└── package.json
```

---

## ✨ Features

- **Responsive Design** — works on mobile, tablet, and desktop
- **Smooth Animations** — powered by Framer Motion
- **Contact Form** — integrated with Web3Forms (no backend needed)
- **Tech Marquee** — auto-scrolling technology logos strip
- **Google Color Theme** — blue, red, yellow, green brand colors
- **SEO Ready** — metadata configured in layout.tsx
- **Fast Performance** — Next.js App Router with static pages

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework |
| React 19 | UI library |
| TypeScript | Type safety |
| Tailwind CSS v4 | Styling |
| Framer Motion | Animations |
| Lucide React | Icons |
| Web3Forms | Contact form backend |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/saurav256/TheSoftwareStudio.git

# Navigate to project folder
cd TheSoftwareStudio

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) in your browser.

---

## 📜 Available Scripts

```bash
npm run dev      # Start dev server on port 3001
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## 📄 Pages

| Route | Description |
|---|---|
| `/` | Home — Hero, Services, Tech Marquee, Portfolio, Contact |
| `/services` | Full services + college projects listing |
| `/portfolio` | Portfolio projects grid |
| `/contact` | Contact form |
| `/about` | About TheSoftwareStudio + values |

---

## 📬 Contact Form Setup

The contact form uses [Web3Forms](https://web3forms.com) — free, no backend needed.

To use your own key:
1. Go to [web3forms.com](https://web3forms.com) and get a free access key
2. Replace the key in `components/sections/ContactForm.tsx`:

```tsx
<input type="hidden" name="access_key" value="YOUR_KEY_HERE" />
```

---

## 🚢 Deployment (Vercel)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) and login with GitHub
3. Click **New Project** → select this repo
4. Click **Deploy**

Done! Your site will be live at `https://thesoftwarestudio.vercel.app`

---

## 👤 Author

**Saurav Kumar**
- GitHub: [@saurav256](https://github.com/saurav256)
- LinkedIn: [saurav-kumar](https://www.linkedin.com/in/saurav-kumar-7b15b7243/)

---

## 📝 License

This project is for personal/commercial use by TheSoftwareStudio.
