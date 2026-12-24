# PrompterCam

A single-file teleprompter and video recorder web app (PWA). Read a script and record directly from your device camera, with no backend.

Live: https://danielhafiz438-coder.github.io/promtercam/

## Promo Video

[Watch or download the PrompterCam ad (15 seconds, MP4)](media/PrompterCam-15s.mp4)

A vertical motion-graphics ad featuring the PrompterCam interface, with original music and sound effects.

## Key Features
- Camera preview with a draggable, resizable teleprompter (portrait and landscape)
- Countdown with an alert sound, auto-scroll, and a microphone level meter
- Save recordings to Photos, share them, or download them as `mp4`/`webm`
- PWA support and offline mode (`sw.js` only caches public shell files)

## Keyboard Shortcuts (Desktop)
- `Space` — Start / pause scrolling
- `R` — Start / stop recording
- `ArrowUp` / `ArrowDown` — Increase / decrease scroll speed
- `+` / `-` — Increase / decrease font size
- `Escape` — Close the script/settings panel or recording preview

## Smoke Test
```bash
node --test tests/smoke.test.mjs
```

## Known Limits
- Video bitrate is capped at 20 Mbps (4K: 20 Mbps, 1440p: 16 Mbps, 1080p: 10 Mbps, 720p: 5 Mbps, 480p: 2.5 Mbps).
- Recordings stay in browser memory until you record again or close the app; a warning appears once a recording reaches about 150 MB.
- For long 4K recordings on iPhone or iOS Safari, record in 1080p or split the recording into shorter clips.

## Contributors
- [@danielhafiz438-coder](https://github.com/danielhafiz438-coder) — Creator and maintainer
- Antigravity — Code audit and stability fixes (`fix/audit-findings`)
