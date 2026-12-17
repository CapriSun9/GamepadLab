# Gamepad Lab

[Français](README.fr.md) · [Full Gamepad Lab app](https://gamepad-lab.web.app/) · [Report a problem](https://github.com/CapriSun9/GamepadLab/issues)

Measure analog stick offset, circularity and button response using the browser Gamepad API. This repository extracts the diagnostics from Gamepad Lab into a small JavaScript library and a standalone tester. No dependencies, accounts or telemetry.

## Try the tester

Clone or download this repository. From its root run `python3 -m http.server 8080 --bind 127.0.0.1` and open [localhost](http://127.0.0.1:8080/).

1. Connect a controller, focus the page and press a button. The first controller with standard mapping and four axes is selected.
2. Release both sticks and click **Measure drift**. Keep the controller still for two seconds.
3. Rotate each stick slowly against the rim until coverage reaches 100%. Press and release each button to mark it ✓. Reset between trials.

## Use the library

Run `npm install github:CapriSun9/GamepadLab#v0.1.0` with Git installed, or import ./index.js directly from this checkout.

```js
import { summarizeRest } from 'gamepadlab-core';

const frames = [[0.03, 0.04, 0, 0], [0.03, 0.04, 0, 0]];
const [left, right] = summarizeRest(frames);
console.log(left.offset, right.offset); // 0.05, 0
```

Frames contain left X/Y and right X/Y. Offset is the length of the mean vector. Peak is the largest radius and motion is the largest single-axis range. Use stationary samples only. Center correction changes a copy of the reading and never writes to the controller.

For each stick, start with `let sweep = emptySweep()`, update with `sweep = recordSweepSample(sweep, x, y)`, then call `summarizeSweep(sweep)`. Each of 36 angular sectors retains its maximum radius. Radii outside 0.38–1.45 are ignored. Error is the mean absolute deviation from unit radius in percent, or null until all sectors are filled. Firmware and browser dead zones can hide drift. These readings alone cannot establish hardware failure.

## Contribute

Run `npm test` with Node 22 or 24. Include a regression test with fixes. For hardware reports, include controller model, connection type, OS, browser version, steps, expected and actual readings. Remove serial numbers and personal details. Please report unsupported mappings before proposing a new preset.

MIT © CapriSun9
