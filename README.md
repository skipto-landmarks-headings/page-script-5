# SkipTo Page Script, Version 5.10

See the [documentation](https://skipto-landmarks-headings.github.io/page-script-5/) for more information on SkipTo.

## SkipTo.js Information
* [Browser Extension Information](https://skipto-landmarks-headings.github.io/page-script-5/extensions.html)
* [Bookmarklets](https://skipto-landmarks-headings.github.io/page-script-5/bookmarklets.html)
* [Page Script](https://skipto-landmarks-headings.github.io/page-script-5/page-script.html) ([Configuration](https://skipto-landmarks-headings.github.io/page-script-5/config.html) and [Examples](https://skipto-landmarks-headings.github.io/page-script-5/examples.html))

## Version History

* [CHANGELOG.md](CHANGELOG.md) for Page Script
* [CHANGELOG-EXTENSION.md](CHANGELOG.md) for Browser Extensions


## Using SkipTo.js in a project

The page script is distributed as two files in the `docs/dist` directory: `skipto.js` and the minified `skipto.min.js`.
Changes are committed to the `main` branch between releases, so always use the files of a release tag (e.g. `v5.11.1`) instead of the files on `main`.

* **Copy the files:** download `docs/dist/skipto.min.js` from a release tag and add it to your project.
* **Install with npm:** install the package from a release tag:

  ```
  npm install github:skipto-landmarks-headings/page-script-5#<tag>
  ```

  Only the distribution files are installed. `skipto` resolves to `skipto.min.js` and `skipto/skipto.js` to the non-minified file.

## Building Code

The SkipTo.js code is open-source. You may feel slightly adventurous and decide to change some colors by creating a built-in color theme or even enhance the script with your changes. Once you do this, here is how you compile the skipTo script for production.

```
git clone https://github.com/skipto-landmarks-headings/page-script-5.git
cd page-script-5
npm install
npm run build
```

You should now have a directory called `docs/dist` with the necessary files in it.

Use `npm run lint` to check the code with ESLint.

## Copyright and license

Copyright 2022, 2023, 2024, 2025, 2026 Jon Gunderson under the [BSD license](LICENSE.md).

Copyright 2021 University of Illinois and PayPal under the [BSD license](LICENSE.md).
