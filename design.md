# Personal Interactive Portfolio Templates from Awesome DESIGN.md

This file adapts the design-system catalog from `VoltAgent/awesome-design-md` into personal interactive website, portfolio, and creative-site templates. Each template is intentionally written as a build prompt: copy one block into an AI/web builder, pair it with the matching `DESIGN.md` from the source catalog, and replace bracketed placeholders with your own biography, projects, writing, services, and contact links.

> Personalization note: no prior-chat memory or private profile details are available in this workspace, so the templates use safe placeholders such as `[Your Name]`, `[Role]`, `[Featured Project]`, and `[Primary CTA]`.

## Shared Cloudinary Asset Strategy

Use Cloudinary-hosted assets for interactive imagery, responsive delivery, and creative motion surfaces. If you already have a Cloudinary cloud name, replace `demo` with it.

- **Portraits:** `https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,w_900,c_fill,g_auto/[portrait-public-id]`
- **Project covers:** `https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,w_1400,c_fill/[project-public-id]`
- **Background texture/video poster:** `https://res.cloudinary.com/demo/image/upload/e_blur:1200,o_45,f_auto,q_auto,w_1800/[texture-public-id]`
- **Logo/icon sprites:** `https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,w_256/[symbol-public-id]`
- **Interactive hover variants:** generate hover states with Cloudinary transformations such as `e_grayscale`, `e_contrast:35`, `e_colorize`, `r_40`, and responsive width breakpoints.

## Universal Interactive Portfolio Sections

Every template can share this content model:

1. **Hero:** name, specialty, personal manifesto, current availability, portrait or generative visual.
2. **Work Index:** filterable projects by discipline, year, stack, medium, or impact.
3. **Signature Project:** immersive case study with Cloudinary image/video assets and scroll-triggered captions.
4. **Studio / Process:** interactive timeline, method cards, tool stack, principles.
5. **Writing / Notes:** editorial cards for essays, experiments, talks, or learning logs.
6. **Proof:** testimonials, logos, metrics, awards, client outcomes.
7. **Contact:** direct CTA, social links, booking link, downloadable media kit.

## Design-System Template Index

### AI & LLM Platforms

#### Claude — Warm Editorial AI Portfolio
- **Best for:** reflective AI researcher, writer-engineer, product strategist, calm personal homepage.
- **Look:** warm terracotta accent, generous white space, essay-like hierarchy, soft human tone.
- **Build prompt:** Create a personal portfolio for `[Your Name]`, an `[AI/Product/Creative Role]`, using a warm editorial layout. The hero should feel like a thoughtful letter: oversized serif-style headline, short manifesto, terracotta CTA, and a Cloudinary portrait with soft rounded corners. Add interactive tabs for `Research`, `Products`, `Writing`, and `Advising`. Case studies should read like long-form essays with inline notes and calm hover states.
- **Cloudinary assets:** muted portrait, desk detail, handwritten diagrams, long-form article covers.

#### Cohere — Enterprise AI Dashboard Portfolio
- **Best for:** ML engineer, data consultant, AI infrastructure founder.
- **Look:** vibrant gradients, enterprise dashboard density, data modules, product credibility.
- **Build prompt:** Design `[Your Name]` as an AI systems operator dashboard. Use gradient hero panels, model-performance stat cards, interactive capability chips, and a live-looking project telemetry grid. Let visitors filter projects by `NLP`, `Agents`, `Evaluation`, and `Infrastructure`. Use Cloudinary to serve abstract gradient backplates and product screenshots.
- **Cloudinary assets:** gradient meshes, dashboard screenshots, vector diagrams.

#### ElevenLabs — Cinematic Voice Portfolio
- **Best for:** audio designer, voice AI creator, filmmaker, storyteller.
- **Look:** dark cinematic UI, waveform motifs, sound-stage atmosphere.
- **Build prompt:** Build a dark interactive audio portfolio for `[Your Name]`. The hero should include a Cloudinary video poster, animated waveform bars, and a play-button CTA for a voice reel. Projects become cinematic episode cards with audio snippets, transcripts, and behind-the-scenes notes. Add a `Voice Lab` section where hovering over cards changes waveform color and metadata.
- **Cloudinary assets:** audio-cover art, studio photos, waveform SVG/PNG overlays.

#### Minimax — Neon Model Lab Portfolio
- **Best for:** experimental AI artist, model hacker, creative technologist.
- **Look:** bold dark interface with neon accents and speculative lab energy.
- **Build prompt:** Create an experimental AI lab site with black surfaces, neon cyan/magenta accents, glowing cards, and interactive model demos. The homepage should feel like a command center for `[Your Name]`'s experiments. Include a prompt wall, generated media gallery, and model cards with status badges.
- **Cloudinary assets:** generated artwork, glowing abstract textures, demo thumbnails.

#### Mistral AI — French Minimal Research Portfolio
- **Best for:** open-source developer, research engineer, technical founder.
- **Look:** engineered minimalism, purple tones, restrained confidence.
- **Build prompt:** Produce a clean research portfolio with precise spacing, light/dark sections, purple accent lines, and concise project explainers. Add an interactive paper/project matrix sorted by year and topic. Keep copy sparse, technical, and elegant.
- **Cloudinary assets:** monochrome portraits, architecture diagrams, conference photos.

#### Ollama — Local Terminal Portfolio
- **Best for:** CLI builder, open-source hacker, systems engineer.
- **Look:** terminal-first monochrome simplicity.
- **Build prompt:** Create a personal site that behaves like a friendly terminal. Use command rows such as `whoami`, `projects --featured`, and `contact --book`. Let visitors click commands to expand portfolio sections. Keep typography monospaced, surfaces minimal, and interactions quick.
- **Cloudinary assets:** tiny ASCII-inspired avatars, terminal screenshots, project GIFs.

#### OpenCode AI — Developer Dark Workspace
- **Best for:** coding-agent builder, full-stack engineer, devtools specialist.
- **Look:** developer-centric dark theme, code panes, keyboard actions.
- **Build prompt:** Build a dark IDE-style portfolio with file-tree navigation, tabbed case studies, inline code snippets, and keyboard-shortcut hints. The hero should look like an active workspace titled `[your-name].portfolio`. Add split panes for `About`, `Work`, `Stack`, and `Contact`.
- **Cloudinary assets:** code walkthrough clips, repo preview images, avatar.

#### Replicate — Clean API Portfolio
- **Best for:** ML API builder, independent software creator, automation consultant.
- **Look:** white canvas, code-forward, clean model cards.
- **Build prompt:** Design a portfolio that feels like a clean API docs homepage. The hero includes a simple value proposition and a code sample showing how to `hire([Your Name])`. Project cards should include inputs, outputs, model/stack, and live demo links.
- **Cloudinary assets:** generated output grids, before/after images, demo screenshots.

#### Runway — Film-Festival Creative Portfolio
- **Best for:** filmmaker, motion designer, AI video artist.
- **Look:** cinematic dark heroes, paper-white reading bands, black pill CTAs.
- **Build prompt:** Create a film-festival-style portfolio with full-bleed Cloudinary video posters, black hero overlays, and editorial white sections for director notes. Projects should open as screening pages with credits, stills, process, and impact.
- **Cloudinary assets:** video stills, poster art, behind-the-scenes photos.

#### Together AI — Blueprint Infrastructure Portfolio
- **Best for:** distributed systems engineer, AI platform consultant.
- **Look:** technical blueprint, gridlines, open-source infrastructure energy.
- **Build prompt:** Build a blueprint-style personal site with grid backgrounds, node diagrams, and modular infrastructure cards. Include a `Systems Map` visitors can explore by capability: `Serving`, `Data`, `Agents`, `Ops`.
- **Cloudinary assets:** architecture charts, blueprint textures, system screenshots.

#### VoltAgent — Terminal-Native Agent Portfolio
- **Best for:** AI agent developer, automation architect.
- **Look:** void-black canvas, emerald accent, terminal-native components.
- **Build prompt:** Make a black-and-emerald agent-control portfolio for `[Your Name]`. The hero should display active agents representing skills, projects, and services. Use status indicators, terminal logs, and task cards. Contact CTA: `deploy collaboration`.
- **Cloudinary assets:** agent diagrams, CLI captures, emerald abstract loops.

#### xAI — Stark Futuristic Portfolio
- **Best for:** frontier-tech founder, futurist, researcher.
- **Look:** stark monochrome and futuristic minimalism.
- **Build prompt:** Create a black-white minimalist site with huge sparse statements, orbital motion accents, and sharp content reveals. Let each project feel like a signal from a research lab: title, thesis, proof, next frontier.
- **Cloudinary assets:** monochrome portraits, space/tech textures, high-contrast renders.

### Developer Tools & IDEs

#### Cursor — AI Code Editor Portfolio
- **Best for:** AI-native software engineer.
- **Build prompt:** Use a sleek dark editor layout with gradient accent glows, project tabs, command palette navigation, and an interactive `Ask my portfolio` search bar. Cloudinary project screenshots appear inside editor-preview panes.

#### Expo — Mobile Builder Portfolio
- **Best for:** React Native/mobile product developer.
- **Build prompt:** Create a dark code-centric portfolio with app-device mockups, tight typography, install/demo QR cards, and a project carousel that mimics mobile release notes. Use Cloudinary for app screenshots and short interaction clips.

#### Lovable — Friendly Full-Stack Builder Site
- **Best for:** indie maker, no-code/AI app builder.
- **Build prompt:** Build a playful gradient personal site with friendly copy, rounded cards, app idea boards, and a `build with me` CTA. Add an interactive before/after gallery of shipped prototypes.

#### Raycast — Productivity Launcher Portfolio
- **Best for:** productivity consultant, automation designer.
- **Build prompt:** Design the site as a command launcher. Visitors open sections through a floating command palette, vibrant gradients, and compact action cards. Include reusable Cloudinary icons for workflows and tools.

#### Superhuman — Premium Productivity Portfolio
- **Best for:** executive operator, growth strategist, productivity systems designer.
- **Build prompt:** Create a premium dark portfolio with purple glow, keyboard-first shortcuts, inbox-style case studies, and fast animated transitions. Every project card should feel like a high-priority message.

#### Vercel — Precision Frontend Portfolio
- **Best for:** frontend engineer, performance specialist.
- **Build prompt:** Use black-and-white precision, sharp grids, system fonts, deployment-style status chips, Lighthouse metrics, and clean case-study pages. Hero CTA: `View deployments`.

#### Warp — Terminal Workflow Portfolio
- **Best for:** platform engineer, DevOps consultant.
- **Build prompt:** Build a dark terminal workspace with block-based commands, collapsible output sections, and project runbooks. Cloudinary GIFs show terminal workflows and infrastructure dashboards.

### Backend, Database & DevOps

#### ClickHouse — Analytics Engineer Portfolio
- **Build prompt:** Yellow-accented technical docs style with query cards, benchmark stats, charts, and data-story case studies.
#### Composio — Integration Architect Portfolio
- **Build prompt:** Modern dark UI with colorful integration icons, workflow maps, and connector cards for projects/services.
#### HashiCorp — Infrastructure Consultant Portfolio
- **Build prompt:** Enterprise-clean black/white system with IaC modules, trust blocks, process diagrams, and crisp docs navigation.
#### MongoDB — Document Database Portfolio
- **Build prompt:** Green-accented developer docs site with collection-style project cards, schema snippets, and impact metrics.
#### PostHog — Playful Product Analytics Portfolio
- **Build prompt:** Developer-friendly dark interface with playful illustrated cards, experiment boards, product insights, and growth metrics.
#### Sanity — Editorial Content Systems Portfolio
- **Build prompt:** Dark-first editorial surface with huge display type, mono eyebrows, coral CTA, content-model diagrams, and CMS case studies.
#### Sentry — Reliability Engineer Portfolio
- **Build prompt:** Dark dashboard with issue cards, traces, severity labels, incident timelines, and purple-pink alert accents.
#### Supabase — Open-Source Builder Portfolio
- **Build prompt:** Dark emerald code-first site with SQL snippets, launch stats, auth/storage feature cards, and open-source contribution panels.

### Productivity & SaaS

#### Cal.com — Scheduling Consultant Portfolio
- **Build prompt:** Clean neutral site with calendar-grid hero, availability widgets, booking CTA, and service packages.
#### Intercom — Conversational CX Portfolio
- **Build prompt:** Friendly blue conversational interface with chat bubbles, customer journey cards, and support automation case studies.
#### Linear — Minimal Product Leader Portfolio
- **Build prompt:** Ultra-minimal dark/light site with precise issue cards, roadmap timeline, purple accents, and keyboard navigation.
#### Mintlify — Documentation Specialist Portfolio
- **Build prompt:** Reading-optimized docs portfolio with green accents, sidebar navigation, article cards, and API/tutorial case studies.
#### Notion — Knowledge-Base Personal Site
- **Build prompt:** Warm minimal workspace with block sections, serif headings, soft surfaces, and database-style project filters.
#### Resend — Email Systems Portfolio
- **Build prompt:** Minimal dark email-API style with delivery metrics, monospace tags, campaign examples, and transactional design samples.
#### Zapier — Automation Portfolio
- **Build prompt:** Warm orange workflow site with illustrated zaps, automation recipe cards, and interactive process builder.

### Design & Creative Tools

#### Airtable — Structured Creative Database
- **Build prompt:** Colorful structured portfolio with grid/database views, project fields, filters, and friendly rounded components.
#### Clay — Organic Creative Studio
- **Build prompt:** Soft gradient art-directed portfolio with organic blobs, playful scroll motion, and tactile Cloudinary imagery.
#### Figma — Collaborative Design Portfolio
- **Build prompt:** Multicolor design-canvas site with frames, cursors, component tokens, and interactive prototype previews.
#### Framer — Motion-First Website Portfolio
- **Build prompt:** Bold black-and-blue site with animated sections, interactive cards, and high-impact transitions.
#### Miro — Visual Collaboration Portfolio
- **Build prompt:** Bright yellow infinite-canvas board with sticky notes, journey maps, service blueprints, and zoomable project clusters.
#### Webflow — Polished No-Code Portfolio
- **Build prompt:** Blue-accented marketing portfolio with visual-builder polish, CMS case studies, and conversion-focused sections.

### Fintech & Crypto

#### Binance — Trading-Floor Personal Brand
- **Build prompt:** Monochrome with Binance-yellow urgency, ticker cards, credibility metrics, and fast project filters.
#### Coinbase — Trust-Focused Fintech Portfolio
- **Build prompt:** Clean blue institutional layout with compliance-friendly case studies, product cards, and trust proof.
#### Kraken — Data-Dense Crypto Portfolio
- **Build prompt:** Purple-accent dark dashboards, market-style cards, analytics widgets, and technical explainers.
#### Mastercard — Warm Payments Portfolio
- **Build prompt:** Cream canvas with orbital pill shapes, warm editorial sections, and impact-led payment/product stories.
#### Revolut — Sleek Finance Portfolio
- **Build prompt:** Dark fintech interface with gradient cards, financial product modules, and precise metrics.
#### Stripe — Elegant Infrastructure Portfolio
- **Build prompt:** Purple gradients, lightweight type, API snippets, modular product surfaces, and founder-ready case studies.
#### Wise — Friendly Global Portfolio
- **Build prompt:** Bright green accent, transparent fee-style proof cards, friendly copy, and global impact map.

### E-commerce & Retail

#### Airbnb — Hospitality Portfolio
- **Build prompt:** Warm coral photography-driven personal site with rounded cards, location/story modules, and human testimonials.
#### Meta — Product Photography Portfolio
- **Build prompt:** Photography-first light/dark surfaces, blue CTAs, device/product mockups, and immersive media grids.
#### Nike — Bold Athletic Portfolio
- **Build prompt:** Monochrome, massive uppercase headlines, full-bleed Cloudinary photography, and campaign-style project reveals.
#### Shopify — Commerce Builder Portfolio
- **Build prompt:** Dark cinematic commerce site with neon green CTA, merchant success cards, and product launch stories.
#### Starbucks — Community Brand Portfolio
- **Build prompt:** Earth-green and cream palette, warm editorial storytelling, menu-like service cards, and neighborhood/community proof.

### Media & Consumer Tech

#### Apple — Premium Product Portfolio
- **Build prompt:** Premium whitespace, cinematic Cloudinary imagery, smooth scroll reveals, and product-launch style case studies.
#### HP — Clean Hardware/Systems Portfolio
- **Build prompt:** Pure white canvas, electric-blue CTAs, geometric decorations, and technical capability panels.
#### IBM — Enterprise Systems Portfolio
- **Build prompt:** Carbon-like structured grid, blue palette, dense technical content, and enterprise case-study architecture.
#### NVIDIA — GPU/AI Power Portfolio
- **Build prompt:** Green-black energy, performance metrics, technical diagrams, and high-compute project visuals.
#### Pinterest — Visual Discovery Portfolio
- **Build prompt:** Red-accent masonry grid, image-first project discovery, save/like microinteractions, and moodboard filters.
#### PlayStation — Gaming Creative Portfolio
- **Build prompt:** Channel-style layout, cyan hover interactions, game-like project tiles, and media-rich case pages.
#### SpaceX — Frontier Engineering Portfolio
- **Build prompt:** Stark black/white full-bleed imagery, mission timelines, launch-style metrics, and futuristic copy.
#### Spotify — Music/Creator Portfolio
- **Build prompt:** Dark surfaces, vibrant green CTAs, album-art project cards, playlist-like navigation, and audio embeds.
#### The Verge — Tech Editorial Portfolio
- **Build prompt:** Acid-mint and ultraviolet editorial system with bold magazine cards, hot-take essays, and news-grid layouts.
#### Uber — Urban Product Portfolio
- **Build prompt:** Bold black/white, tight typography, map-like sections, operational metrics, and city-energy imagery.
#### Vodafone — Telecom/Scale Portfolio
- **Build prompt:** Monumental uppercase headings, red chapter bands, network diagrams, and enterprise communication stories.
#### WIRED — Dense Editorial Portfolio
- **Build prompt:** Paper-white broadsheet density, serif editorial headlines, ink-blue links, and magazine-style writing archive.

### Automotive

#### BMW — Premium Engineering Portfolio
- **Build prompt:** Dark premium surfaces, precise spacing, metallic Cloudinary imagery, and engineering-focused case studies.
#### BMW M — Performance Portfolio
- **Build prompt:** Motorsport contrast, M-color accent streaks, speed metrics, and sharp project spec panels.
#### Bugatti — Luxury Creative Portfolio
- **Build prompt:** Cinema-black austerity, monumental type, sparse copy, and museum-like project presentations.
#### Ferrari — Dramatic Editorial Portfolio
- **Build prompt:** Black-white chiaroscuro with rare red accents, cinematic reveals, and performance storytelling.
#### Lamborghini — Cathedral-Black Portfolio
- **Build prompt:** True black surfaces, gold accents, angular cards, and dramatic hero photography.
#### Renault — Colorful Innovation Portfolio
- **Build prompt:** Vivid aurora gradients, zero-radius buttons, French modernist layout, and mobility/product stories.
#### Tesla — Radical Minimal Portfolio
- **Build prompt:** Full-viewport Cloudinary imagery, extreme subtraction, centered CTAs, and product-like project sections.

### Retro Web Nostalgia

#### Dell 1996 — Retro Catalog Portfolio
- **Best for:** playful personal site, nostalgia brand, hardware tinkerer.
- **Build prompt:** Create a period-accurate 1996 portfolio: black page frame, flat ribbon cards, chunky titles, Times-like body text, faux GIF stickers, award seals, and beveled project images served from Cloudinary.

#### Nintendo.com 2001 — Y2K Console Portfolio
- **Best for:** game developer, pixel artist, creative technologist.
- **Build prompt:** Build a Y2K console-chrome personal site with beveled periwinkle panels, carbon nav, amber glows, outlined wordmarks, circuit-board hero field, and pixel character callouts.

## Runnable Prototype Gallery

A standalone prototype gallery is available at [`prototypes/index.html`](prototypes/index.html). It includes one simple interactive card prototype for every design system in this file, with category filters, search, Cloudinary placeholder imagery, and hover/open interactions. Use it as a visual index before turning an individual template into a full personal website.

## Implementation Checklist

- Copy the relevant upstream `DESIGN.md` into the project root before building a chosen template.
- Replace every placeholder with your real name, role, project data, metrics, and contact details.
- Upload final portraits, covers, videos, and textures to Cloudinary; then replace placeholder URLs.
- Add keyboard, hover, scroll, and filter interactions that match the chosen design language.
- Keep trademarks descriptive only; do not imply affiliation with the source brands.
