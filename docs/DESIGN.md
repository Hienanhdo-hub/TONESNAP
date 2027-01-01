# ToneSnap V0.4 — Color Workbench
## Visual approach
ArtCraft’s public website was visually reviewed at https://getartcraft.com/ : a restrained editorial rhythm, bold sans typography, crisp lines, prominent actions, and technical monospace labels. Its separate LightCraft photo editor uses a dark image stage with a compact inspector (https://getartcraft.com/apps/lightcraft). ToneSnap uses those interaction principles independently: original graphite workspace, acid-green accent, spacious image stage, a compact camera inspector, progressive context disclosure, a live step navigator, and an accessible recipe inspector. No ArtCraft code, logo, asset or layout is copied.

ToneSnap has a light theme too. Both dark/light options and VI/EN persist locally; camera controls and data keys remain unchanged. Navigation uses native scrolling, changes of focus are accessible, inspector tabs support left/right arrows and home/end, and CSS/JS respects `prefers-reduced-motion`.

## Visual assets and honesty
`assets/studio-reference.webp` is a generated original photograph of a blue-hour waterfront with modern concrete architecture, 720×540, 32,478 bytes. It is bundled locally. It contains neither third-party assets nor user photographs. Clicking Try this photo actually analyzes the WebP's pixels. The four studio demo cards render locally filtered variants of this same image; the clicked demo's canvas pixels are analyzed, with original procedural illustrations as a safe fallback if Canvas filters are unavailable.

In the recipe library, filtered mood previews and original swatches illustrate an aesthetic; they are not actual camera JPEGs, color-calibrated comparisons or simulated sensor output. The UI labels this distinction. The user’s source overlays remain transcribed only; no user-found photos, private media or location metadata have been bundled.

## Open-source frontend evaluation
- [Lucide](https://github.com/lucide-icons/lucide), actively maintained SVG icon toolkit with vanilla-JS package and ISC license (some inherited Feather icons under MIT); [license](https://github.com/lucide-icons/lucide/blob/main/LICENSE). The existing original inline SVG icon set is enough for this UI, so no imported icon assets or dependency.
- [Motion](https://github.com/motiondivision/motion), vanilla JS animation API ([docs](https://motion.dev/docs/quick-start), [license](https://github.com/motiondivision/motion/blob/main/LICENSE.md), MIT). Not imported because CSS transitions and native focus/scroll give the needed lightweight effects.
- [Lenis](https://github.com/darkroomengineering/lenis), MIT ([license](https://github.com/darkroomengineering/lenis/blob/main/LICENSE), [releases](https://github.com/darkroomengineering/lenis/releases)); package docs describe native-like scroll smoothing and nested-scroll handling. Not imported rather than interfering with forms, camera lists, accessibility or phone gestures.

There are no third-party runtime scripts, fonts or external photo/CDN calls. No framework migration; the build remains HTML/CSS/vanilla JavaScript. The existing 18 cameras, 180 presets, EXIF reader, reference-study data and core color engine are retained.

## Architecture
- index.html: new workbench, accessible tab groups, progressive context and controls with original engine IDs.
- style.css: responsive theme tokens, compact editor layout and reduced-motion fallback.
- workspace.js: saved theme, step jumps/status, local context counts, tab keyboard navigation, bilingual labels.
- app.js: same analysis and context flow plus original illustrative photo sample and matching filtered demo analysis.

Rollback: previous published source commit `25eca8945a079dd82e92aa4ca3414084a436208c` remains intact in GitHub history.
