<div align="center">

<img src="./public/favicon.svg" alt="Pastel Cat-Blob Santa Logo" width="96" height="96" />

# 🎄 Pastel Christmas Cat-Blob — Iran Edition

**A playful, interactive Christmas greeting landing page built with React & pure hand-drawn SVG art, inspired by the pastel cat-blob doodle aesthetic — celebrating the holidays with love from Iran.**

[![React](https://img.shields.io/badge/React-19-B5DAFF?style=for-the-badge&logo=react&logoColor=111111)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-FFE2EC?style=for-the-badge&logo=vite&logoColor=111111)](https://vite.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-E2F8B8?style=for-the-badge&logoColor=111111)](./LICENSE)
[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-F5ECFF?style=for-the-badge&logo=github&logoColor=111111)](https://tsshack.github.io/christmas-cat-landing/)

[Live Demo](https://tsshack.github.io/christmas-cat-landing/) · [Features](#-features) · [Design System](#-design-system) · [Quick Start](#-quick-start)

</div>

---

## ✨ Overview

**Pastel Christmas Cat-Blob** brings the charm of lo-fi, thick-outlined pastel cat-blob meme comics to a festive, responsive web experience. Every character, Santa hat, lineless pastel bow, Iranian tricolor flag, Christmas tree, and gift box is rendered in **pure custom SVG** enhanced with a subtle hand-drawn ink-wobble filter — zero external image assets required.

---

## 🎁 Features

| Section | What It Does |
| :--- | :--- |
| **🇮🇷 Interactive Hero Stage** | Santa-hat Blue Cat waving the **Iranian Flag** beside the Pink Bow Cat holding a gift and a pastel Christmas tree. Click the cats to trigger bounce animations, cycle holiday moods, and play a synthesized *Jingle Bells* chime. |
| **⏳ Live Christmas Countdown** | Real-time countdown (days, hours, minutes, seconds) to December 25th framed in chunky pastel comic cards with a scarf-wearing Santa cat. |
| **🖼️ 1:1 Festive Comic Strip** | Three square meme-style panels faithful to the original aesthetic — including *Iran Flag Santa*, *Pink Cat buried under too many gifts*, and the *4-Cat Pastel Family*. |
| **🎀 Gift Unboxing (`got a gift for you`)** | Three clickable hand-drawn gift boxes that unwrap with bouncy animations, heartfelt holiday wishes, and live reactions from the Santa cat. |
| **🎨 1080×1080 Greeting Card Maker** | Create custom square Christmas cards with recipient annotations, Persian/English wishes, solo or duo cats, pastel Christmas tree, Iran-tricolor scarf, and one-click **PNG** / **SVG** export. |
| **📌 Interactive Wish Wall** | Pin your own Christmas wish with a custom pastel cat avatar and like counter (persisted in `localStorage`). |
| **❄️ Snowfall & Web Audio Chime** | Lightweight HTML5 Canvas pastel snowfall toggle + zero-dependency Web Audio API *Jingle Bells* music box. |
| **📱 Fully Responsive & Accessible** | Mobile drawer navigation, fluid typography, touch-friendly controls, keyboard focus rings, and `prefers-reduced-motion` support. |

---

## 🎨 Design System

The UI and illustrations follow a cohesive **Pastel Cat-Blob Doodle** visual language:

- **Palette:** Pure `#FFFFFF` canvas paired with flat low-saturation pastels — Sky Blue (`#B5DAFF`), Baby Pink (`#FFE2EC`), Pastel Lime (`#E2F8B8`), Soft Lilac (`#F5ECFF`), and Warm Cream (`#FFF5D6`) — contrasted with festive accents (`#D62828`, `#239F40`, `#DA0000`).
- **Linework:** Thick hand-inked `#111111` outlines (`3px` UI borders with hard offset shadows, `11px` SVG strokes) subtly roughened via `<feTurbulence>` + `<feDisplacementMap>`.
- **Signature Contrast:** Character bows are intentionally **lineless** pastel shapes, while props (Iranian flag, Santa hat, gift boxes, tree) share the bold black ink outline.
- **Typography:** `Vazirmatn` for crisp Persian RTL copy paired with `Fredoka` for playful lowercase English meme captions.

---

## 📁 Project Structure

```text
christmas-cat-landing/
├── .github/workflows/
│   └── deploy.yml              # Automatic GitHub Pages deployment
├── public/
│   └── favicon.svg             # Custom Santa Cat-Blob SVG favicon
├── src/
│   ├── components/
│   │   ├── CatBlob.jsx         # Core Cat-Blob, IranFlag, ChristmasTree, FairyLights & GiftBox SVGs
│   │   ├── ComicStripSection.jsx
│   │   ├── CountdownStrip.jsx
│   │   ├── GiftUnboxSection.jsx
│   │   ├── GreetingCardMaker.jsx
│   │   ├── SnowCanvas.jsx      # Canvas pastel snowfall overlay
│   │   └── WishWallSection.jsx # Interactive localStorage Wish Wall
│   ├── styles/
│   │   └── theme.css           # Design tokens, doodle cards & responsive breakpoints
│   ├── utils/
│   │   └── chime.js            # Zero-dependency Web Audio API Jingle Bells synth
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
├── LICENSE
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** `>= 18`
- **npm** `>= 9`

### Local Development

```bash
# Clone the repository
git clone https://github.com/TssHack/christmas-cat-landing.git
cd christmas-cat-landing

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

---

## 🌐 Deploying to GitHub Pages

This repository includes a ready-to-use GitHub Actions workflow at [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. Open your repository **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Every push to `main` automatically builds and publishes the site to:
   `https://tsshack.github.io/christmas-cat-landing/`

---

## 👨‍💻 Author & Designer

Designed & developed with love by **Ehsan Fazli (احسان فضلی)** — [@TssHack](https://github.com/TssHack)

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.
