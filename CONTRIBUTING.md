# Contributing

Thanks for helping improve the D3DDD Marble & Shop Drawing Calculator.

## Ground rules

- Keep the extension **permission-free and tracking-free**. Pull requests
  that add permissions, analytics, remote code, or data collection will
  not be merged.
- One focused change per pull request, with a clear description of the
  problem and how you tested it.
- Match the existing code style (plain HTML/CSS/JS, no build step, no
  dependencies).
- Be kind and constructive in issues and reviews.

## Getting started

1. Fork the repository and create a branch from `main`.
2. Load the extension locally: `chrome://extensions` → Developer mode →
   **Load unpacked** → select the repo folder.
3. Make your change, reload the extension, and test in the popup.
4. Run the unit tests: `npm test` (or `node --test`).
5. Open a pull request describing the change and your testing.

## Good first contributions

- Feet/inches input toggle alongside metres
- Arabic or Urdu UI translation
- Accessibility improvements (focus states, labels, contrast)
- Input validation messages for empty/negative values
- Additional unit tests (rounding, edge cases)
- Documentation fixes and worked examples

## Reporting bugs

Open an issue with: what you entered, what you expected, what happened,
and your Chrome version. Screenshots help.

## Licence

By contributing, you agree your contributions are licensed under the
[MIT License](LICENSE).
