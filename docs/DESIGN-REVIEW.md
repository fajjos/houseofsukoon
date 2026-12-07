# House of Sukoon — creative redesign and browser review

## Audit of the original execution

The original browser captures are preserved in `artifacts/visual/before/`. The main issues were an oversized headline covering the interior, a detached cream application-style toolbar, repeated alternating image/copy compositions, identical room treatments for every home, rendered-looking stock interiors, and a simple rectangular door surrounded by empty wall. The entrance and homepage photographs also had different visual geometry.

## Implemented creative direction

The site is now composed as a guesthouse journal. A small bilingual masthead sits over a photographic arrival, followed by an intimate threshold, a horizontal shelf of homes and one focused room tour. The lifestyle spread, Urdu-led story and enquiry stationery have different compositions. The three intentional brand interactions are the architectural entrance, brass room tags/key and a host’s welcome note. Essential property and contact links remain directly accessible.

Fraunces replaces the thin display headings. It is paired with DM Sans and Noto Nastaliq Urdu: three families in total. Heading sizes stay moderate. Moss ink, parchment, butter paper, restrained terracotta and sage shadows carry the identity; there are no rounded feature cards, decorative blobs, large badges or continuous ambient animations.

## Review and iterations

Chromium screenshots were taken before and after implementation, then opened and inspected during the work. The redesign was refined from those screenshots and motion recordings:

- Increased small annotations, location text and form labels on mobile.
- Simplified the mobile masthead booking action to keep it readable and thumb-accessible.
- Reworked the collection’s mobile caption hierarchy and the tour’s location placement.
- Removed visible seams between the entrance wall planes.
- Reduced the interior glow after its first recording washed out the room.
- Flattened the painted door surface within its 3D parent after screenshots revealed a compositing cutout during rotation.
- Killed competing hover/return handle tweens when the opening timeline starts.
- Moved pinned-tour cleanup to a layout effect after a real browser test caught a React `removeChild` error when switching homes.
- Increased responsive image widths for portrait crops after mobile screenshots showed soft detail.
- Replaced the original artificial-looking interiors; moved rejected candidates outside the served assets.
- Corrected low-contrast annotations and visible-label/accessibility-name mismatches found by axe.
- Replaced the full Urdu font request with a correctly shaped 28KB brand subset.

## Production browser evidence

The production build was served locally and reviewed at **360, 390, 768, 1024, 1440 and 1920px**. The automated capture script saved entrance, arrival, home collection, room tour, lifestyle, story, contact, property guide, photographic gallery and fullscreen gallery views. Mobile menu views were captured where applicable. No document horizontal overflow or JavaScript page errors were found in that pass.

Artifacts, relative to the repository:

- `artifacts/visual/redesign/`: final six-width screenshots and `results.json`.
- `artifacts/visual/interactions/`: entrance sequence frames, route/scroll screenshots, desktop journey video and interaction results.
- `artifacts/visual/interactions/journey-desktop.webm`: recorded browser journey.
- `artifacts/visual/accessibility.json`: axe results for the entrance, homepage, house guide, fullscreen gallery and mobile menu.

Interaction checks passed for mouse-handle resistance and return, downward mouse and touch entry, session memory, reduced-motion keyboard entry, collection selection, room-tab keyboard controls, the pinned scroll tour, welcome-note interaction, form validation, honest unconfigured-contact behavior, native property route transitions, browser-back scroll restoration, fullscreen gallery navigation, mobile navigation and touch swiping.

The axe WCAG A/AA audit reported no violations on the five scanned surfaces after corrections. Automated checks do not replace manual accessibility review, and image-dependent contrast items can require human judgment. Keyboard behavior and reduced motion were exercised separately.

Lint, TypeScript, enquiry validation tests, production build and HTTP route/image smoke checks passed. There is no Lighthouse score or guaranteed frame-rate claim. Desktop Chromium and emulated mobile were tested; actual iOS Safari, Android hardware and Instagram’s in-app browser remain real-device launch checks.

A JavaScript-disabled Chromium check also confirmed the server-rendered welcome, native property navigation and visible room photography. The enquiry submit button remains disabled without JavaScript, with an explanatory message, rather than submitting personal details to an unconfigured endpoint.

## Content boundary

All homes remain **Coming Soon** demonstration records. No prices, reviews, addresses, verified amenities, availability or Airbnb destinations were invented. The [asset manifest](ASSET-MANIFEST.md) identifies every used photograph, conceptual illustration, retired candidate and missing real-world asset. The stock room photographs establish a mood and are explicitly identified as different illustrative interiors.
