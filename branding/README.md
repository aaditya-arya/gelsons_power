# Official logo recreation

The user supplied a blurry Gelsons Power logo and confirmed that its background should be white. The restored logo retains the red/navy circular GP mark, the power-button motif and the two-line Gelsons Power wordmark.

Created with the built-in ImageGen tool, not the API/CLI. These PNG masters are raster recreations, not original vector artwork.

## Logo prompt

Recreate the supplied official Gelsons Power logo as crisp, high-resolution, flat brand artwork on a pure white background. Remove the yellow tint, dark top shading, blur and compression artifacts. Preserve the circular interlocking red/navy GP monogram, its white cutouts and power-button motif. Preserve the exact text “Gelsons” in navy above “Power” in red, with the navy power-button letter o. Match the reference's proportions, lettering, case, alignment and spacing. Use a wide horizontal composition with a small white border. No new tagline, shadows, gradients or decorative elements.

## Icon prompt

Isolate only the full circular GP monogram from the restored logo. Preserve its shape, red/navy colours, white negative spaces and central power-button motif. Remove the text, centre the monogram on a pure white square with approximately 8% padding, and use crisp flat rendering without shadows, texture or extra elements.

## Files and integration

- `gelsons-power-logo-master.png`: high-resolution logo recreation.
- `gelsons-power-icon-master.png`: square icon derivative.
- `public/images/gelsons-power-logo.png`: 1000-pixel website/download version.
- `public/images/gelsons-power-logo.webp` and `@2x.webp`: responsive website versions.
- `public/favicon-32.png`, `favicon-192.png`, `apple-touch-icon.png`: site icons.
- `public/og-image.png`: updated social sharing artwork.

Run `node scripts/prepare-branding.mjs` from the project root to regenerate deployment assets from the masters. Both header and footer use the same shared logo component; the mobile navigation inherits the header logo. LocalBusiness JSON-LD includes the restored logo URL.
