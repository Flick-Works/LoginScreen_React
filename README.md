# ✨ Flick-Works — 3D Liquid Glass Login Page

A modern, buttery-smooth **3D React Login & Sign-Up Page** featuring authentic Apple-style **Liquid Glass** refraction, photorealistic alpine day/night landscapes, animated sun/moon transitions, and GPU-accelerated 60fps animations.

[![MIT License](https://img.shields.io/badge/License-MIT-a98cff.svg)](./LICENSE)
[![React 19](https://img.shields.io/badge/React-19-61dafb.svg?logo=react&logoColor=white)](https://react.dev/)
[![Vite 8](https://img.shields.io/badge/Vite-8-646cff.svg?logo=vite&logoColor=white)](https://vite.dev/)
[![GitHub](https://img.shields.io/badge/GitHub-Flick--Works-181717.svg?logo=github)](https://github.com/Flick-Works)

---

## 📸 Visual Preview

| 🌙 Night Mode | ☀️ Day Mode |
| :---: | :---: |
| ![Night Alpine Landscape](./public/mountains-night.jpg) | ![Day Alpine Landscape](./public/mountains-day.jpg) |

> **Tip:** To showcase a live recorded animation right here, drop a `demo.gif` into `public/` and reference it with `![Flick-Works Live Demo](./public/demo.gif)`.

---

## 🚀 Features

- **Authentic Liquid Glass UI** — Powered by [`liquid-glass-react`](https://github.com/rdev/liquid-glass-react) with real SVG `<feDisplacementMap>` edge bending, chromatic aberration, and specular rim highlights.
- **3D Day ↔ Night Theme Transition** — Smooth crossfade between photorealistic alpine mountain scenes as the **Sun sets** and the **Moon rises** with twinkling stars and drifting clouds.
- **Working Sign In & Create Account Flow** — Seamless mode toggle inside the same glass card (with Full Name, Email, Password visibility toggle, and live form feedback notice).
- **60fps GPU-Optimized Animations** — `requestAnimationFrame`-throttled mouse parallax, zero heavy Gaussian blur filters, and compositor-only `transform`/`opacity` transitions.
- **Accessible & Responsive** — Proper ARIA labels, `aria-live` notices, keyboard focus rings, `prefers-reduced-motion` support, and clean mobile breakpoints.
- **100% Free & Open Source** — Built with React 19, Vite, and MIT-licensed libraries.

---

## 🛠️ Tech Stack

- **React 19** + **Vite 8**
- **liquid-glass-react** (MIT) — Optical refraction & glass physics
- **Vanilla CSS3** — Theme variables, parallax, keyframe animations, responsive layout
- **oxlint** — Fast linting

---

## ⚡ Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/Flick-Works/LoginScreen_React.git
cd LoginScreen_React

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run `oxlint` checks |

---

## 🌐 Browser Compatibility

- **Chromium (Chrome, Edge, Brave, Opera):** Full SVG `<feDisplacementMap>` refraction + chromatic aberration + specular rim lighting.
- **Safari & Firefox:** Gracefully renders frosted glass styling with crisp rim highlights where backdrop SVG displacement is limited.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.

---

## 👤 Author

Made by **Vansh Patel (Flick-Works)**

- GitHub: [@Flick-Works](https://github.com/Flick-Works)
- Instagram: [@Vansh._.patel31](https://instagram.com/Vansh._.patel31)
