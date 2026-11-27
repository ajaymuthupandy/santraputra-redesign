# Santra Putra — Test Speed, Cost, and Output

**Last verified:** 27 November 2026  
**Project:** Premium single-page redesign of Santra Putra Guesthouse  
**Local preview:** `http://localhost:3101/`

## Latest test speed

| Check | Measured time | Result |
|---|---:|---|
| Production build (`npm run build`) | 9.61 s | PASS — TypeScript, compilation, and static prerendering completed |
| Full QA gate, 1 page × 3 viewports | 58.72 s | PASS — 80 checks passed, 0 failed, 0 review items |
| Total latest build + QA time | 68.33 s | PASS |
| Previous WebGL, fallback, reduced-motion, and navigation checks | 8.67 s | PASS — exact 78px desktop and 72px mobile landings; zero runtime errors |
| Standalone TypeScript check | 2.25 s | PASS |
| Dependency installation | 84.28 s | Completed; 0 vulnerabilities reported |
| Original asset download | 65.76 s | Completed |

QA viewports: 1440×900, 1280×720, and 390×844. Checks covered section overlap and gaps, horizontal overflow, exact navigation landing, active navigation, sticky-header behavior, footer fit, image quality, broken images, hidden content, font and color rules, and console errors.

**REVIEW:** None. The isolated pre-deployment production run completed with 80 PASS, 0 FAIL, and 0 REVIEW items.

## Latest production redesign — 25 November 2026

- Applied the installed Stitch design workflow locally to the existing production codebase; hosted Stitch MCP generation was not available.
- Rebuilt the hero as a clean split composition with text and one original balcony photograph in separate grid columns, with no text-on-image overlay or repeated image.
- Added restrained React Three Fiber photographic pointer depth and an instant original-image fallback.
- Added section-contained GSAP perspective reveals, masked transforms, directional title movement, parallax, and ScrollTrigger storytelling.
- Added subtle 3D hover feedback to gallery tiles while retaining Framer Motion and Lenis interactions.
- Restored the original **Baskervville** font family sitewide, with 18px desktop header/footer menus and 21px mobile menus; all content and booking/contact links remain intact.
- Excluded third-party Stitch skill examples from the application TypeScript build; these references are not website source.
- Verified no section overlays/underlays, horizontal overflow, broken images, hidden content, or console errors.

## Cost

| Cost area | Current cost / status |
|---|---|
| Paid APIs used by the website | $0 — no paid API integrated |
| Original images and branding | $0 additional asset-generation or stock-photo cost |
| Local build and QA tooling | $0 direct tooling charge |
| Hosting / deployment | Not deployed; no hosting cost incurred |
| External reservation and maps | Existing third-party services; any existing provider fees are outside this project measurement |
| Assistant usage and local electricity | Not measurable from the project environment; not included |

## Output

- Complete Next.js 16.4.6, React, and TypeScript single-page website.
- Seven connected sections: Hero, About, Five Elements, Stay & Explore, Experience, Location, and Booking/Footer.
- React Three Fiber photographic depth, GSAP/ScrollTrigger motion, Framer Motion interactions, and Lenis anchor scrolling.
- Original SP logo, family story, contact details, directions, and locally stored original photography.
- Eleven retained original assets: **2.4 MB** in `public/` after WebP optimization and unused-asset removal.
- Production build directory: **57.41 MB** in `.next/` (not committed or uploaded as source).
- One statically prerendered `/` route.
- Direct HTTPS reservation endpoints returned HTTP 200; both Google Maps links resolved to the intended locations. No reservation was submitted.

## Verification artifacts

- QA summary: `qa/report.md`
- Machine-readable results: `qa/report.json`
- Desktop, laptop, and mobile screenshots: `qa/shots/`

## Tracking rule for future changes

After each change, run `npm run build` and the A-Eweb QA gate. Update this note with the new measured seconds, result counts, direct cost changes, and output size. Do not enter estimated values as measurements.

## Stitch skills connection — 25 November 2026

- Connected `google-labs-code/stitch-skills` as a project-local Agent Skills package.
- Installed and verified all **16 skills** under `.agents/skills/`.
- Kimi Code now detects the project skills, including design generation, code-to-design, React components, design-system extraction, and Stitch upload workflows.
- Direct connection cost: **$0**; no hosted Stitch generation was run.
- Website source and visual output were not changed, so the previous production build and QA measurements remain valid.
- Hosted Stitch actions still require the separate Stitch MCP server configuration and user credentials.

## 3D animation enhancement — 25 November 2026

- Added perspective hero-title entrances and scroll-driven hero image tilt.
- Added alternating Z-depth, rotateX, and rotateY reveals to photographic sections and the location map.
- Added continuous image-only 3D rotation alongside existing parallax, keeping every effect inside clipped media frames.
- Container reveals settle to their exact final geometry so navigation, spacing, and footer measurements remain stable.
- Preserved reduced-motion behavior and avoided pinned sections.
- Final production build: **4.92s**. Final QA: **57.74s**, **79 PASS**, **0 FAIL**. One existing intentional padding REVIEW remains.

## Premium 3D production enhancement — 25 November 2026

- Restored the original Baskervville typography throughout the rendered website.
- Used the already-installed Three.js / React Three Fiber / Drei stack; no new dependency or added dependency cost.
- Added a lightweight photographic hero scene with a restrained physical frame, soft lighting, realistic rough materials, gentle shadows, and atmospheric fog.
- Added mouse movement, supported device-orientation input, and scroll-controlled camera/group depth.
- Added an inline progress loading treatment while assets are actively loading, with an instant original-image fallback.
- Reduced pixel ratio, antialiasing, and shadow quality on lower-power hardware; rendering pauses off-screen and in hidden tabs.
- Reduced-motion mode removes WebGL and displays the static original photograph. WebGL failures also preserve normal content and interactions.
- Confirmed loader completion, canvas initialization, fallback loading, exact navigation, mobile interaction, original font rendering, and zero runtime errors.
- Final build **7.33s**; final QA **61.16s**, **80 PASS**, **0 FAIL**, **0 REVIEW**.

## Animated gradient enhancement — 27 November 2026

- Added slow linear-gradient animation to all seven sections, the sticky header, and the footer.
- Used only existing brand and neutral colors: cream, stone, forest, charcoal, and terracotta; no decorative gradient blobs.
- Gradient layers are clipped within their owning surfaces and never capture pointer input.
- Motion uses opacity only, avoiding layout or navigation measurement changes. Reduced-motion mode renders static gradients.
- Verified all seven section animations, header/footer animations, and reduced-motion behavior with zero runtime errors.
- Final build **3.53s**; final QA **55.85s**, **79 PASS**, **0 FAIL**, with one reviewed intentional mobile padding variation.

## Deployment — 27 November 2026

- GitHub repository: `https://github.com/ajaymuthupandy/santraputra-redesign` (private, `main` branch).
- Vercel project: `ajaymuthupandy/santraputra-redesign`, connected to the GitHub repository.
- Local verification used isolated port **3101** because port 3100 belonged to a different project.
- Used WebP quality 80 and a maximum 1600px content-image size without changing rendered layout dimensions.
- Used photography decreased from **4.75 MB JPEG to 2.45 MB WebP**; deployable `public/` is **2.4 MB** including the original logo.
- Production output is **57.41 MB** locally and remains excluded from Git along with dependencies, QA artifacts, local secrets, agent tooling, and machine-specific MCP settings.
- Commit author is Ajay Muthupandy using the recognized GitHub noreply identity.

## Verified production deployment — 27 November 2026

- Live production URL: `https://santraputra-redesign.vercel.app/`.
- Production returned **HTTP 200** and the correct Santra Putra page.
- Local QA: **80 PASS / 0 FAIL / 0 REVIEW**.
- Live QA: **80 PASS / 0 FAIL / 0 REVIEW** at the same three viewports.
- Local and live full-page and bottom-frame screenshots were visually compared; layout, sizing, typography, imagery, booking section, and footer match.
- GitHub repository confirmed **PRIVATE** at `https://github.com/ajaymuthupandy/santraputra-redesign`.
- Deployment was produced automatically from the Git-connected `main` branch by Vercel.
