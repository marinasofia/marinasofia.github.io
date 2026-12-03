# Marina Martin Portfolio

A night ride on a New York subway car, built in three.js. The ad cards, the strip map, the sign over the door, the payphone and the paper on the seat each open part of the portfolio. Each project is its own stop: step off the train onto the platform and read it on a lit poster that rolls from panel to panel.

[Open the portfolio](https://marinasofia.github.io/) · [Text version](https://marinasofia.github.io/lofi.html)

A short recording of the ride is on the [GitHub profile](https://github.com/marinasofia). The re-encoded GIF came out over 2 MB, so it is not checked in here.

## Why

The site is a product demo of the same habits as the projects. Measure: every project panel leads with a number and says how it was measured. Fall back: no WebGL, no JavaScript or a slow connection lands on the text version with the same content. Keep it accessible: everything works from the keyboard, reduced motion is respected and the 3D scene is marked decorative.

## Run locally

```sh
python3 -m http.server 8018 --bind 127.0.0.1
```

Open `http://127.0.0.1:8018/`. There is no build step and no API key.

## Source guide

- `index.html`: the page shell, the sheets for About, Work and Contact, the platform placard and the terminal.
- `site.js`: the car, the stations, the platform with its three project spots, the trains, and the copy for every panel.
- `site.css`: the overlays, set in vintage print type on aged paper.
- `lofi.html` and `lofi.js`: the same content as a plain page, for quick reading and for browsers without WebGL. The script adds smooth scrolling, rows that settle in as you reach them and numbers that count up once; the page is complete without it.
- `assets/vendor/`: self hosted three.js, GSAP and Lenis (see Vendored).
- `sourcer.html`, `rekindle.html`, `knowledge-assistant.html`, `statement-agent.html`: redirects that keep older links working.
- `tests/`: link, anchor and ID checks that run in CI.

## Vendored

- three.js r160 (`assets/vendor/three.module.js`, `REVISION = '160'`) and its `RoomEnvironment` addon.
- three.js r160 post-processing addons in `assets/vendor/jsm/` (EffectComposer, RenderPass, GTAOPass, UnrealBloomPass, OutputPass and the shaders they import), from the three@0.160.0 npm tarball, sha512 checked against the registry. They give the scene ambient occlusion, a little bloom on the lamps and tone mapping; touch screens skip the ambient occlusion.
- Surface textures in `assets/tex/` (tiles, brushed steel, concrete, painted steel, rubber, gravel) from ambientCG under CC0. See `assets/tex/README.md`.
- GSAP 3.15.1 with SplitText and ScrollTrigger (`assets/vendor/gsap.min.js`, `SplitText.min.js`, `ScrollTrigger.min.js`), from the npm tarball, sha512 checked against the registry.
- Lenis 1.3.30 (`assets/vendor/lenis.min.js`), MIT, from the npm tarball, sha512 checked against the registry.

Files in `assets/vendor/` keep their own licenses and are not covered by this repository's MIT license: GSAP under the [GSAP standard license](https://gsap.com/standard-license), Lenis (`LICENSE-lenis`) and three.js (`LICENSE-three`) under MIT.

Cache busting is the `?v=` query on `site.css` and `site.js` in `index.html`; bump it when either file changes.

## Accessibility

Reduced motion turns off the camera moves, the swaying car, the trains, the flickering lights, the film grain and the text animations, and the text version scrolls natively. Every part of the site is reachable from the keyboard: A, W, T and C open About, Work, the terminal and Contact, 1 2 3 open the projects, L opens the text version, the arrow keys move through a project, and Esc returns to the car. The text version has everything without the 3D scene. On touch screens a one time hint says what to tap.

## Checks

```sh
node --check site.js
python3 -m unittest discover -s tests -v
```

CI runs both, plus a copy lint with Vale.

## Publishing

GitHub Pages publishes `main`. Developed privately; the first public commit is a squash.

[MIT license](LICENSE) · [Security](SECURITY.md)
