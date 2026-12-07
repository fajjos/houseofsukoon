# House of Sukoon

A bespoke guesthouse journal: an architectural entrance, photographic arrival, bilingual wordmark, horizontal collection of homes, a single guided room tour, uneven editorial galleries and a host’s stationery for enquiries.

## Run locally

Use Node.js 22.18+ (Node 24 recommended).

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. On Windows, use `npm.cmd` if PowerShell blocks npm.ps1; copy the environment file with `Copy-Item .env.example .env.local`.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

With the production server running, use `npm run test:smoke` to verify all public routes, Urdu output, canonical metadata, missing-home handling and optimized image delivery. `npm run format` formats the source.

## Configure the brand

Edit `lib/config.ts` and `.env.local`:

- `NEXT_PUBLIC_SITE_URL`: real HTTPS origin, without a trailing slash. Used by canonical metadata, sitemap and robots. Replace the example domain before deployment.
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: international digits, e.g. country code followed by the real business number. No placeholder number is shipped.
- `NEXT_PUBLIC_CONTACT_EMAIL`: real business email.
- `NEXT_PUBLIC_INSTAGRAM_URL`: full profile URL.

Public environment variables are bundled at build time: rebuild after changing them. Empty contact settings hide social links. The enquiry form validates contact details and dates, then opens a prefilled WhatsApp message for the visitor to review and send. It does not send email, save enquiries or claim delivery. With no WhatsApp number, it clearly explains that enquiries are not yet open.

## Add or publish homes

`data/properties.ts` is the source of truth. Every record includes the complete `Property` type: identifiers, descriptions, room collections, address, capacity, prices, amenities, attractions, booking URLs, contact, policies and reviews.

1. Add a unique ID and URL-safe slug. `/homes/[slug]` and the sitemap are generated automatically at build time.
2. Store your own photographs in `public/images`, update `exteriorImage`, room collections and `rooms`, and write accurate alt text.
3. Replace demonstration descriptions and neighbourhood categories with verified details. Demo location categories are not verified property locations.
4. Set only verified amenities, distances, capacity, rules, times, prices and reviews. Unknown values stay `null` or empty.
5. Set the actual Airbnb URL, Google Maps URL and property WhatsApp number if different from the brand number.
6. Set `demonstration: false` and `status: 'Available'` only when the home is ready. Coming Soon records show notices instead of booking buttons. Available records show configured booking destinations only.
7. Update property-specific metadata descriptions when launching real inventory; the initial metadata deliberately describes concept homes.

Rebuild to publish data changes. No CMS, payment processing or availability service is connected. Airbnb remains the source of truth for configured listing availability and reservations.

## Architecture

- `app/`: homepage, dynamic home routes, privacy, terms, not-found, sitemap and robots.
- `components/entrance/`: separate plaster wall planes, wooden panels, hinges, lever and keyhole; approximately 2.1-second GSAP opening sequence. The interior and homepage use the same image and crop.
- `components/animations/`: distinct window masks, restrained editorial choreography and progressive native View Transition links. Links navigate immediately; browsers without View Transitions use normal Next navigation.
- `components/navigation/`: integrated masthead and folding mobile invitation. Scrolling reveals a compact full-width masthead, without rounded floating containers.
- `components/properties/`: native horizontal photographic collection, brass room tags and one selected room tour. The desktop tour pins for 440px; mobile and reduced-motion visitors get manual, keyboard-accessible room tabs.
- `components/gallery/`: native modal fullscreen gallery with keyboard arrows, swipe navigation, Escape and native focus containment.
- `components/booking/`: honest booking states, sticky mobile action bar and validated enquiries.
- `components/sections/`: photographic arrival with fine-pointer depth, interactive welcome note and shared footer.
- `components/ui/`: one bilingual wordmark in contextual variants, and an original SVG brass key.
- `data/`: typed, replaceable property records.
- `lib/`: brand configuration and enquiry validation.
- `public/images/`, `public/fonts/`: local demonstration assets and licensed fonts.

## Motion and accessibility

The entrance supports downward pointer dragging, click, tap, keyboard activation, Skip entrance and Escape. It remembers entry in sessionStorage for the browsing session. It traps keyboard focus while open and unlocks scrolling on exit. Storage errors do not prevent entry. Reduced-motion visitors enter immediately without the door transition. The core page is server-rendered and remains readable without JavaScript.

GSAP is scoped and reverted on unmount. The pinned tour uses layout-effect cleanup so changing homes cannot leave pin spacers in React’s tree. Mobile interaction uses native scrolling. Gallery controls and contact forms have accessible names and visible focus states. Next Image supplies responsive sizes and lazy loading below the hero; fonts use next/font/local with swap and no external font requests. The entrance makes the underlying page inert while open. Normal back navigation restores the previous homepage scroll position.

## Imagery and font rights

All current interiors are **illustrative stock images, not photographs of actual House of Sukoon properties**. Labels appear in the hero, tours and property galleries. Replace them before publishing real homes.

The full [asset manifest](docs/ASSET-MANIFEST.md) lists used stock photographs, original conceptual illustrations, retired candidates and actual property imagery still required. The redesigned application does not use the original rendered-looking interiors. Rejected files are preserved outside `public` in local audit artifacts.

Fraunces, DM Sans and Noto Nastaliq Urdu are the three active font families, locally hosted under the SIL Open Font License; licenses are in `public/fonts`. Urdu uses `lang="ur"`, `dir="rtl"`, Nastaliq shaping and generous line height. Fraunces replaces the thin display face with softer, more readable forms.

## Deploy

Deploy to Vercel or a Node.js host supporting Next.js 16. Set the public environment variables, build with `npm run build`, then run `npm start`. No API credentials or database are required. Run behind HTTPS. Publish final business privacy/retention and booking terms before accepting reservations. Current legal pages accurately describe the demonstration and WhatsApp flow.

## Verification

Playwright and Chromium are installed as development tooling. With a server running:

```sh
npx playwright install chromium
npx playwright install webkit
npm run test:visual
npm run test:interactions
npm run test:a11y
npm run test:mobile
npm run test:lighting
```

Set `TEST_ORIGIN` to your running server if it is not `http://localhost:3000`. On PowerShell: `$env:TEST_ORIGIN='http://localhost:3001'`.

The visual script captures entrance, homepage, collection, tour, lifestyle, story, contact, property guide, gallery and mobile menu at 360, 390, 768, 1024, 1440 and 1920px; it checks page errors and document overflow. The interaction script records the desktop journey and tests handle resistance/return, mouse and touch entry, reduced motion, session memory, room selection, keyboard tabs, the welcome note, form validation, route continuity, back scroll restoration and gallery swipe/keyboard controls. The accessibility script runs axe WCAG A/AA checks on the entrance, homepage, house guide, fullscreen gallery and mobile menu. Artifacts are in `artifacts/visual/`, ignored by Git. See the [design review](docs/DESIGN-REVIEW.md).

The mobile reliability suite covers touch viewports from 320px to 844px, including landscape and rotation, in Chromium and WebKit. It checks entry, navigation, enquiry validation, gallery controls, scroll restoration and horizontal overflow. A constrained Chromium scenario also checks 4× CPU throttling, a slower network, blocked session storage and the legacy dialog fallback. Mobile uses native scrolling without pinned tours or scroll-linked masking. Overlays use shared fixed-body scroll locking for iOS webviews; gallery gestures distinguish horizontal swipes from vertical and multi-touch gestures. Display cutouts, browser chrome and short landscape screens have dedicated CSS handling. Browser zoom remains available.

These are browser-engine and viewport tests, not physical iOS Safari, Android or Instagram app tests. No Lighthouse score or real-device frame-rate claim is made. Before launch, check those browsers on actual devices, replace demonstration data, and test a real configured WhatsApp enquiry.

## Lighting and mobile motion

The small wall switch in the navigation changes between warm daylight and an evening palette. The choice persists locally, with a pre-hydration theme bootstrap to avoid a light flash on repeat visits. It works without storage access too. Theme colours and tactile frame/switch styling live in `app/atmosphere.css`; no photographs are represented as genuine night-time views. Wordmarks are reserved for the entrance, navigation and footer.

Touch devices get short, once-only perspective reveals and a small transform-based hero depth effect, with native scrolling and no pinned tour. Reduced-motion preferences disable these effects. `test:lighting` checks mobile animation activation/cleanup, chapter visibility, theme switching/persistence, overflow and automated day/evening accessibility across Chromium and WebKit. Screenshots are saved under `artifacts/visual/lighting/`.
