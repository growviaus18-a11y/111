# Bhayani Dental Clinic & Implant Center

> A premium, highly interactive React application for Bhayani Dental Clinic. Features a light-themed, luxury design system, dynamic GSAP ScrollTrigger animations, a WebGL Circular Image Gallery, and seamless multi-page routing.

![Bhayani Dental](https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&h=600&q=80) *(Representative Image)*

---

## ✨ Key Features

- **Premium Design System**: Clean, light-themed luxury aesthetic featuring cream backgrounds, serif headings (`'Playfair Display'`, `'Cinzel'`), and gold/teal accents.
- **Multi-Page Routing**: Built with React Router for dedicated service pages (`/dental-implants`, `/veneers`, `/smile-designing`, `/contact`). Lazy-loaded for optimal performance.
- **Dynamic GSAP Animations**: Sophisticated, staggered entrance and scroll animations via GSAP and ScrollTrigger.
- **WebGL Circular Gallery**: A highly interactive, drag-to-scroll 3D circular photo gallery powered by the `ogl` library.
- **Global State Management**: Integrated `@reduxjs/toolkit` for scalable state across components.
- **Smooth Scrolling**: Enjoy buttery 60fps inertia scrolling with `lenis`.
- **Responsive & SEO Optimized**: Fully responsive layouts with JSON-LD structured data for local dental SEO.

---

## ⚡ Quick Start (Local Development)

To run the project locally, ensure you have Node.js installed, then execute:

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🚀 Deployment Guide (Vercel & GitHub)

This project is configured out-of-the-box for seamless deployment on **Vercel**, the optimal platform for Vite/React applications.

### 1. Push to GitHub
First, push your local repository to a new GitHub repository:
```bash
git init
git add .
git commit -m "Initial commit - Bhayani Dental Application"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

### 2. Deploy to Vercel
1. Go to [Vercel](https://vercel.com/) and log in with your GitHub account.
2. Click **Add New...** > **Project**.
3. Import your newly created GitHub repository.
4. Vercel will automatically detect that this is a **Vite** project. 
    - The Build Command will be pre-filled as `npm run build` or `vite build`.
    - The Output Directory will be pre-filled as `dist`.
5. *(Optional)* If your React Router requires a URL rewrite for Direct Page Loads, ensure you configure Vercel routing properly. However, Vite handles standard client-side routing well on Vercel by default. If you see 404s on refresh, create a `vercel.json` file in your root folder:
   ```json
   {
     "rewrites":  [
       {"source": "/(.*)", "destination": "/index.html"}
     ]
   }
   ```
6. Click **Deploy**. Vercel will build and assign a live URL instantly!

---

## 📁 Project Structure

```text
bhayani-dental/
├── public/                 # Static assets (images, icons, etc.)
├── src/
│   ├── components/         # Reusable React components (Hero, Navbar, CircularGallery, etc.)
│   ├── pages/              # Route-level components for specific services
│   ├── hooks/              # Custom React Hooks
│   ├── store/              # Redux Toolkit store and slices
│   ├── App.jsx             # Root layout and React Router configuration
│   ├── main.jsx            # React mounting and Context providers
│   ├── index.css           # Global design system, mixins, and animations
│   └── CircularGallery.css # Specific styles for the WebGL Gallery
├── package.json            # Project dependencies and active scripts
├── vite.config.js          # Vite configuration
└── README.md               # You are here
```

---

## 🎨 Theme & Typography

- **Primary Colors**: Deep Navy (`#0b1c2d`), Luxury Gold (`#b8943d`), Medical Teal (`#0d9b94`).
- **Neutrals**: Cream Background (`#fbf8f1`), Warm Cream (`#f4ecd8`), White (`#ffffff`).
- **Headings**: `Playfair Display`, `Acta Display`, `Cinzel` (Serif).
- **Body Text**: `Inter`, `Outfit`, `Figtree` (Sans-Serif).

---

## 📦 Core Technologies

- [Vite](https://vitejs.dev/)
- [React](https://reactjs.org/)
- [React Router v6](https://reactrouter.com/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [GSAP (GreenSock)](https://greensock.com/gsap/)
- [OGL (WebGL)](https://github.com/oframe/ogl)
- [Lenis](https://github.com/studio-freight/lenis)

---

## 📞 Contact Integration Details

The application features pre-configured static links corresponding to Bhayani Dental Clinic.
- **Phone**: `+91 91525 25282`
- **WhatsApp Integration**: `https://wa.me/919152525282`
To update these, perform a global search and replace across the `src/components/` directory.
