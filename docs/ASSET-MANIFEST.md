# House of Sukoon — image and material manifest

No actual House of Sukoon property photography has been supplied. **All current photographs are illustrative stock, not available accommodation and not a continuous photographic tour of the same home.** The property data remains marked `demonstration: true` and `Coming Soon`. Hero, tour and gallery labels make this clear to visitors.

## Photographs used in the redesign

| Local file          | Classification                | Role                                                        | Unsplash source ID                 |
| ------------------- | ----------------------------- | ----------------------------------------------------------- | ---------------------------------- |
| `sunlit-home.jpg`   | Illustrative stock photograph | Shared entrance interior, arrival scene, Willow inspiration | `photo-1493809842364-78817add7ffb` |
| `everyday-room.jpg` | Illustrative stock photograph | Threshold, Sunday inspiration, small details                | `photo-1519710164239-da123dc03ef4` |
| `reading-light.jpg` | Illustrative stock photograph | Olive inspiration, lifestyle corner                         | `photo-1513694203232-719a280e022f` |
| `room-study.jpg`    | Illustrative stock photograph | Architectural doorway; not an actual exterior               | `photo-1481277542470-605612bd2d61` |
| `bedroom-study.jpg` | Illustrative stock photograph | Bedroom mood, bedside light and linen                       | `photo-1522771739844-6a9f6d5f14af` |
| `kitchen-light.jpg` | Illustrative stock photograph | Kitchen mood                                                | `photo-1484154218962-a197022b5858` |
| `tea.jpg`           | Illustrative stock photograph | Tea ritual                                                  | `photo-1544787219-7f47ccb76574`    |

All files are local, served through Next Image. Original sources resolve at `https://images.unsplash.com/<source-id>`. Usage is under the [Unsplash License](https://unsplash.com/license). These images establish a direction; they are not evidence of amenities, location, room layouts or service availability.

## Designed materials

| Element                                                        | Classification                        | Implementation                                                                                    |
| -------------------------------------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Entrance wall, wooden panels, hinges, brass handle and keyhole | Conceptual architectural illustration | Layered CSS, independent DOM handle, GSAP timeline. No image claimed as a real property entrance. |
| Bilingual wordmark                                             | Brand typography                      | Fraunces and locally hosted Noto Nastaliq Urdu; correct Urdu text and shaping.                    |
| Brass key and numbered room tags                               | Original code-native illustration     | Lightweight inline SVG and CSS.                                                                   |
| Welcome stationery                                             | Original interface element            | Accessible note button; real brand story, no testimonial.                                         |
| Plaster / paper grain                                          | Procedural decorative texture         | Tiny inline SVG noise, low opacity, no bitmap dependency.                                         |

## Actual property photographs still required

For **each** home: exterior and doorway; wide living room; bedroom; kitchen; bathroom; balcony if present; material and hospitality details. Shoot these as one coherent sequence in real daylight, with consistent white balance. Obtain usage permission and write room-specific alt text. Do not use a photograph of another home to represent a verified room or amenity.

A matching doorway-to-living-room sequence will make the entrance more physically continuous. There is currently no verified balcony image, no Lucknow neighbourhood postcard photograph and no actual room inventory. The design deliberately does not invent them.

## Retired / rejected assets

The original rendered-looking interiors and the mismatched candidates have been moved out of `public` into `artifacts/asset-audit/retired/`, so they are not shipped as website assets:

| File                                                      | Reason                                                                                   |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `living.jpg`, `bedroom.jpg`, `details.jpg`, `reading.jpg` | Original interiors appeared rendered and did not support the new photographic direction. |
| `home-interior.jpg`                                       | Broad real-estate interior, different material language.                                 |
| `quiet-bedroom.jpg`                                       | Ornate bedroom, inconsistent with the simpler residential direction.                     |
| `arrival.jpg`, `quiet-house.jpg`                          | Foreign cabin exteriors; unsuitable as Lucknow home imagery.                             |
| `slow-living.jpg`                                         | Sparse workspace, insufficient hospitality warmth.                                       |

These local audit artifacts are ignored by Git and not used by the application.

## Fonts

Exactly three families are used: Fraunces (regular and italic, moderate weight, soft forms), DM Sans (interface and copy), Noto Nastaliq Urdu (brand signature). Fonts are local, loaded through `next/font/local`, with `display: swap`. SIL Open Font License copies are in `public/fonts`. The prior Cormorant binaries remain available but are no longer imported or downloaded by the application.

The active Urdu file is a Google Fonts text subset for `سکون`, including its shaping tables (about 28KB rather than 528KB). The full source remains in `public/fonts/font-6.ttf`. If you add other Urdu phrases, use the full font or regenerate the subset for all required text.
