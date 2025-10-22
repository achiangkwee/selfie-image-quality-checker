# Selfie quality pre-check: blur, light and exposure

Tell people their selfie is blurry or too dark right away, before it is sent to a liveness check that is going to fail it anyway.

## Getting started

Needs Node 18 or newer, no dependencies (the command line reads PPM images, convert with `magick in.jpg out.ppm`). From the repository folder:

```bash
cd selfie-image-quality-checker
npm test
```

## Usage

```js
import { analyzeSelfie } from "./src/index.js";
import { readPpm } from "./src/ppm.js";

const { width, height, rgba } = readPpm("examples/sample.ppm");
const result = analyzeSelfie(width, height, rgba, 8);
console.log(result);
```

Result:

```json
{
  "width": 24,
  "height": 24,
  "brightness": 126.934,
  "contrast": 74.412,
  "sharpness": 113342.013,
  "underexposed_pct": 7.292,
  "overexposed_pct": 4.34,
  "issues": [],
  "ok": true
}
```

The sample file in `examples/` is a small synthetic fixture generated for the tests, not a real document.

Or from the command line:

```bash
node bin/cli.js examples/sample.ppm
```

## API

- `analyzeSelfie(width, height, rgba, minSide = 200)`

## How it works

- Converts to luminance (Rec. 601 weights) and measures mean brightness and contrast as the standard deviation of luminance.
- Sharpness is the variance of the Laplacian, the usual blur measure: sharp edges give a high value, a smooth blurry image gives a low one.
- Reports the share of nearly black pixels (luma 15 or less) and nearly white pixels (245 or more).
- Turns the numbers into plain-language issues: too small, too dark, too bright, blurry, low contrast, large dark areas and blown-out highlights.

## Before you rely on it

- The thresholds are starting points for a typical front camera at about 600 px wide. Calibrate them on your own photos.
- It looks at the whole frame. It does not find the face, so a sharp background can hide a blurry face. Crop to the face first if you can.
- Quality is a precondition for liveness and recognition, not a substitute.

## Contributing

`node --test` runs the test suite. Every case is a small input and the output it must produce, kept in `test/cases.json`.

## Related tools

FaceOnLive's face recognition SDK reports face quality, pose angles and landmarks alongside detection, and its Android library includes a guided capture screen.

[FaceOnLive](https://faceonlive.com) · [GitHub](https://github.com/FaceOnLive)

## License

MIT, see [LICENSE](LICENSE).
