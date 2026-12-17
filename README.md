# Remotion Product Promo

Programmatic product-promo videos built with [Remotion](https://www.remotion.dev/) (React → MP4). Two promo compositions from a real e-commerce video workflow, generalized for reuse: brand names and product details are placeholders — swap in your own.

## Compositions

- **`StoreBrandPromo`** (`src/StoreBrandPromo.tsx`) — a short-form product promo composition: product imagery, headline copy, price/offer framing, and brand sign-off, timed for social feeds.
- **`StoreBrandGlampPromo`** (`src/GlampPromo.tsx`) — a variant composition for a home/lighting product, showing how the same promo structure adapts to a different product.

## Usage

```bash
npm install
npm run studio          # preview in Remotion Studio
npx remotion render src/index.ts StoreBrandPromo out/product-promo.mp4
```

Put your own product photos in `public/` and update the image filenames and copy in the composition files.

## Pairing with voiceover

These compositions are designed to be finished with a sound-design pass: a locked female brand voice (TTS), light SFX under key moments, and music ducked under the voice. See the `kokoro-local-tts` project for a free local voiceover pipeline.
