## Halloween CSS Art — Frontend Challenge

An accessible, CSS‑first Halloween scene with tasteful interactivity. The artwork features a glowing jack‑o'-lantern, moon and stars, parallax hills, haunted house silhouette, animated bats, drifting fog, a witch flyby, a floating ghost, and optional storm lightning. JavaScript is used sparingly to power controls and small interactions.

### Demo
- Live preview: [halloween-edition.vercel.app](https://halloween-edition.vercel.app/)

### Features
- Glowing jack‑o'-lantern with candle flicker
- Moon with craters and subtle star twinkle
- Parallax hills and haunted house silhouette
- Animated bats, drifting fog, witch flyby, floating ghost
- Storm mode: lightning flashes and window glow
- 8‑color theme palette to recolor the pumpkin
- Respects `prefers-reduced-motion`

### Controls
- Toggle Storm: enable/disable lightning and illuminated windows.
- Theme: open an 8‑color palette; the chosen color updates the pumpkin tones.
- Summon Spider: drop a spider on a silk thread (auto retracts).
- Pause Animations: freeze all scene animations.
- Tip: clicking the pumpkin also triggers a spider drop and a shooting star.

### Accessibility
- Decorative elements are marked with `aria-hidden`.
- The scene container uses `role="img"` with a descriptive label.
- Motion reduces automatically when users prefer reduced motion.

### Getting Started
This is a static site—no build step is required.

- Open `index.html` directly in your browser, or

### Customize
- Global colors and sizing are managed via CSS variables in `styles.css` (see `:root`).
- The pumpkin’s base/dark/shadow colors update dynamically when selecting a palette color.

### Tech Notes
- Artwork and animation primarily use CSS (gradients, clip-path, transforms, keyframes).
- JavaScript only wires up UI controls and small interactive touches.


