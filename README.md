# Soharab Ahamad — Portfolio v2.0
**Data Scientist & Data Engineer · 3D Animated React Portfolio**

---

## 🚀 Run in VS Code (3 steps)

```bash
# Step 1 — Go into the project folder
cd soharab-portfolio-v2

# Step 2 — Install dependencies (~2-3 min)
npm install

# Step 3 — Start the dev server
npm start
```

Opens at → **http://localhost:3000**

---

## ✨ What's Inside

| Section | Content |
|---|---|
| **Hero** | 3D animated data orb (Three.js), typewriter roles, quick stats |
| **About** | Bio, education timeline, quick facts, language bars |
| **Skills** | 6 animated skill groups: Languages, DE, ML/AI, MLOps, DB/Cloud, Viz |
| **Projects** | All **7 production projects** with expandable cards + filter by category |
| **Experience** | Skillcraft internship + Comed Kares program with impact bullets |
| **Contact** | Copy-to-clipboard email/phone, LinkedIn, GitHub links |

---

## 🎨 Design System

- **Fonts:** Bebas Neue (display) · JetBrains Mono (code) · Outfit (body)
- **Palette:** Deep black `#050508` · Neon amber `#ff6b00` · Gold `#ffaa00` · Red `#ff4444`
- **FX:** Custom glowing cursor · Scanline overlay · Scroll-triggered animations · 3D orb with orbital rings

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Scene3D.js       ← Three.js 3D orb with rings & particles
│   ├── Navbar.js        ← Sticky nav with active section tracking
│   ├── Hero.js          ← Landing + typewriter + stat bar
│   ├── About.js         ← Bio + education + languages
│   ├── Skills.js        ← 6 skill groups + certs
│   ├── Projects.js      ← 7 projects with filter + accordion
│   ├── Experience.js    ← Timeline with impact bullets
│   └── Contact.js       ← Copy-to-clipboard + links
├── App.js               ← Root + custom cursor + section tracking
└── index.js
```

## 🛠 Tech Stack

- React 18 · Three.js · @react-three/fiber · @react-three/drei · Framer Motion
