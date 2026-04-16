# AirPods Max Cinematic Scrollytelling Experience

**👉 [Live Demo / Website](https://atharvajha21.github.io/airpods-max-antigravity/)**

A pure Vanilla HTML, CSS, and JavaScript implementation of a hyper-premium, Apple-level product landing page. This project uses a 240-frame 3D render sequence mapped to scroll position to recreate the "scrollytelling" experience of high-end consumer technology websites.

## 🌟 Key Features

*   **Scroll-Linked Canvas Sequence**: Hardware-accelerated `<canvas>` dynamically draws through a 240-frame breakdown (disassembly) and reassembly of the AirPods Max based purely on user scroll percentage.
*   **Retina Canvas Optimization**: Dynamically accounts for `window.devicePixelRatio`, upscaling the canvas pixel buffer to keep image assets extremely crisp on MacBooks, iPhones, and other high-DPI displays—crucial for maintaining a premium aesthetic.
*   **Cinematic Dark Mode**: Uses a pure charcoal baseline (`#000000`) designed to blend the frames seamlessly so the rendered device appears to float organically without visible box edges.
*   **Intersection Observer Fade-Ins**: Uses native HTML5 `IntersectionObserver` to trigger buttery-smooth `opacity` and `transform` CSS transitions as narrative beats enter the viewport center.
*   **Apple-style Glassmorphism**: Tailored navigation bar with translucent `.backdrop-blur-md`, tight typography tracking (Inter / SF Pro equivalents), and extremely clean structural borders.

## 🛠️ Technology Stack

*   **HTML**: Semantic sectioning and narrative layering stacked atop a pinned `<canvas>` container.
*   **CSS / Styling**: Powered primarily by **Tailwind CSS** (via CDN) utilizing custom configuration injections to declare precise brand colors, tight typography, and subtle gradients.
*   **JavaScript**: Highly optimized Vanilla JS tracking `window.scrollY`. The engine aggressively preloads 240 image frames into memory arrays for zero-latency scroll mapping, entirely removing the need for external timelines like GSAP.

## 🚀 Running Locally

Because it's a Vanilla JS/HTML setup, no `npm install` or complex build tools are required. However, due to CORS restrictions with local canvas images, you must serve it over a local HTTP server:

```bash
# Using Python
python3 -m http.server 8000

# Using Node (if installed)
npx serve .
```

Then, visit `http://localhost:8000` in your browser.

## 🧠 Approach & Philosophy

*   **No Code Generation/Framework Drift**: Built entirely on standard web APIs (Canvas 2D Context, `requestAnimationFrame`) to prove that high-end, Awwwards-tier UI interactions can be exceptionally lightweight. 
*   "**Vibe Coding**": An AI-augmented project leveraging the Antigravity system, blending technical precision with high-end aesthetic intuition to create something that feels just as good as it looks.

---
*Created by Atharva Jha. Built with ❤️ and Antigravity ✨.*
