# D3DDD Marble & Shop Drawing Calculator

A free, open-source Chrome extension for marble/stone quantity estimates and
quick BOQ (bill of quantities) calculations — built by
[D3DDD](https://d3ddd.com) (Dubai 3D Design & Draft).

![Screenshot](store-assets/screenshot-1-1280x800.png)

## Features

- Marble / stone net area in m² and ft²
- Wastage allowance (%)
- Slab count estimate from your slab size
- Estimated material cost from an AED rate per m²
- BOQ quick calc (quantity × unit rate)

## Privacy

- **No permissions requested** (`"permissions": []` in `manifest.json`)
- No tracking, analytics, cookies, remote code, or data collection
- All calculations run locally in your browser
- Links open https://d3ddd.com only when you click them

See [PRIVACY.md](PRIVACY.md).

## Install (developer mode)

1. Clone or download this repository.
2. Open `chrome://extensions` in Chrome.
3. Turn on **Developer mode**.
4. Click **Load unpacked** and select this folder.
5. Click the D3DDD icon in the toolbar and calculate.

## Run tests

The calculation logic in `popup.js` is unit-tested with Node's built-in
test runner (no dependencies):

```bash
npm test
# or
node --test
```

## Project structure

```
manifest.json     Manifest V3 extension manifest (zero permissions)
popup.html        Popup UI
popup.css         Popup styles
popup.js          Calculation logic + UI wiring (exports pure functions)
icons/            Extension icons (16/32/48/128)
store-assets/     Screenshots and promo tile
test/             Unit tests for the calculation logic
PRIVACY.md        Privacy policy
STORE-LISTING.md  Chrome Web Store listing copy
```

## Contributing

Contributions are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).
Good first contributions: unit toggles (ft/in), translations (Arabic/Urdu),
accessibility fixes, and more tests.

## Disclaimer

Estimates only. Always confirm final quantities from approved shop drawings
and cutting lists before ordering or cutting material.

## Licence

[MIT](LICENSE) © 2026 D3DDD
