# Image Asset Manifest

All images are stored locally. The site does not hotlink to Unsplash at runtime.

## Demo stock photography

The following images are royalty-free demo photographs downloaded from [Unsplash](https://unsplash.com/) under the [Unsplash License](https://unsplash.com/license). They are placeholders for the studio’s own project photography.

| Local file | Used by | Original image |
| --- | --- | --- |
| `assets/images/project-01.jpg` | The Executive Suite gallery | [images.unsplash.com/photo-1600607687939-ce8a6c25118c](https://images.unsplash.com/photo-1600607687939-ce8a6c25118c) |
| `assets/images/project-office.jpg` | The Executive Suite | [images.unsplash.com/photo-1497366754035-f200968a6e72](https://images.unsplash.com/photo-1497366754035-f200968a6e72) |
| `assets/images/project-office-alt.jpg` | The Executive Suite gallery | [images.unsplash.com/photo-1497366811353-6870744d04b2](https://images.unsplash.com/photo-1497366811353-6870744d04b2) |
| `assets/images/project-02.jpg` | Urban Serenity | [images.unsplash.com/photo-1616486338812-3dadae4b4ace](https://images.unsplash.com/photo-1616486338812-3dadae4b4ace) |
| `assets/images/project-03.jpg` | The Grand Retreat gallery | [images.unsplash.com/photo-1600121848594-d8644e57abab](https://images.unsplash.com/photo-1600121848594-d8644e57abab) |
| `assets/images/project-04.jpg` | Urban Serenity / About image band | [images.unsplash.com/photo-1618221195710-dd6b41faaea6](https://images.unsplash.com/photo-1618221195710-dd6b41faaea6) |
| `assets/images/project-05.jpg` | Homepage hero / The Grand Retreat / Open Graph image | [images.unsplash.com/photo-1600585154340-be6161a56a0c](https://images.unsplash.com/photo-1600585154340-be6161a56a0c) |
| `assets/images/project-06.jpg` | Minimal Living | [images.unsplash.com/photo-1615529182904-14819c35db37](https://images.unsplash.com/photo-1615529182904-14819c35db37) |
| `assets/images/cta.jpg` | Closing call to action | [images.unsplash.com/photo-1600607688969-a5bfcd646154](https://images.unsplash.com/photo-1600607688969-a5bfcd646154) |
| `assets/images/about.jpg` | Introduction / The Modern Atelier | [images.unsplash.com/photo-1618219908412-a29a1bb7b86e](https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e) |

Unsplash images were downloaded at approximately 1400–2000 px wide and quality 85–88.

## Supplied Bluebell project photography

These files were supplied in the original workspace `images/` folder and copied into the site. Some carry a “Bluebell Interiors” watermark. Confirm the studio’s ownership and permission before publishing.

| Local file | Original supplied file | Used by |
| --- | --- | --- |
| `assets/images/hero-ceiling.jpg` | Custom AI-generated luxury twilight living room with timber & gypsum cove false ceiling | Homepage auto-sliding hero banner, The Grand Retreat, False ceiling design gallery |
| `assets/images/ceiling-living-cove.jpg` | Custom AI-generated luxury living & dining room with curved stepped gypsum false ceiling & amber cove | Homepage auto-sliding hero banner, Urban Serenity, Closing CTA, False ceiling design gallery |
| `assets/images/ceiling-office-baffle.jpg` | Custom AI-generated executive boardroom with acoustic timber baffle & linear LED false ceiling | Homepage auto-sliding hero banner, The Executive Suite, False ceiling design gallery |
| `assets/images/archive/bedroom-suite.jpg` | `source-assets/supplied/1 (25).jpeg` | The Golden Residence hero/gallery |
| `assets/images/archive/ceiling-gold-detail.jpg` | `source-assets/supplied/1 (18).jpeg` | Golden Residence gallery, journal, False ceiling design gallery |
| `assets/images/archive/ceiling-sculpture.jpg` | `source-assets/supplied/1 (22).jpeg` | Golden Residence gallery, False ceiling design gallery |
| `assets/images/archive/ceiling-modern.jpg` | `source-assets/supplied/1 (20).jpeg` | Urban Serenity gallery, Executive Suite gallery, False ceiling design gallery |
| `assets/images/archive/ceiling-hexagon.jpg` | `source-assets/supplied/1 (21).jpeg` | Executive Suite gallery, False ceiling design gallery |
| `assets/images/archive/ceiling-minimal.jpg` | `source-assets/supplied/1 (23).jpeg` | Minimal Living gallery, False ceiling design gallery |
| `assets/images/archive/ceiling-mosaic.jpg` | `source-assets/supplied/1 (29).jpeg` | The Grand Retreat gallery, False ceiling design gallery |
| `assets/images/archive/wood-ceiling.jpg` | `source-assets/supplied/1 (31).jpeg` | Urban Serenity gallery, Minimal Living gallery, journal, False ceiling design gallery |

## Brand assets

| File | Notes |
| --- | --- |
| `assets/images/favicon.svg` | Custom Bluebell flower/arch monogram, drawn for this build. |
| Inline SVG in each page | Header/footer brand mark and UI icons. No icon-font dependency. |

## Replacing images

1. Keep the same filenames to avoid touching code, or update the paths in `assets/js/data.js` and the relevant HTML.
2. Compress to WebP/AVIF if possible.
3. Keep the aspect ratios close to the originals so the editorial grid keeps its rhythm.
4. Rewrite every `alt` string for the new image. Alt text describes the room, not the file.
5. Update the Open Graph image references in each page if the hero image changes.

## Image sizes

| File | Pixels |
| --- | --- |
| `project-01.jpg` | 1600 × 1088 |
| `project-office.jpg` | 1600 × 1068 |
| `project-office-alt.jpg` | 1600 × 1068 |
| `project-02.jpg` | 1600 × 900 |
| `project-03.jpg` | 1600 × 1067 |
| `project-04.jpg` | 1600 × 844 |
| `project-05.jpg` | 1600 × 1067 |
| `project-06.jpg` | 1600 × 1600 |
| `cta.jpg` | 2000 × 1333 |
| `about.jpg` | 1400 × 2489 |
| `archive/bedroom-suite.jpg` | 1024 × 1024 |
| `archive/ceiling-gold-detail.jpg` | 736 × 1104 |
| `archive/ceiling-sculpture.jpg` | 1365 × 1820 |
| `archive/ceiling-modern.jpg` | 1080 × 1406 |
| `archive/ceiling-hexagon.jpg` | 1080 × 1218 |
| `archive/ceiling-minimal.jpg` | 945 × 1269 |
| `archive/ceiling-mosaic.jpg` | 720 × 611 |
| `archive/wood-ceiling.jpg` | 1280 × 938 |
