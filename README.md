# PrompterCam

Aplikasi web teleprompter & perakam video satu fail (PWA) — baca skrip dan rakam terus daripada kamera peranti tanpa backend.

Live: https://danielhafiz438-coder.github.io/promtercam/

## Video Iklan

[Tonton atau muat turun iklan PrompterCam (15 saat, MP4)](media/PrompterCam-15s.mp4)

Iklan motion graphics menegak yang memaparkan antaramuka sebenar PrompterCam, dengan muzik dan kesan bunyi asal.

## Ciri Utama
- Pratonton kamera dengan teleprompter boleh seret & ubah saiz (portrait & landscape)
- Kira detik dengan bunyi alert, auto-skrol, dan meter paras mikrofon
- Simpan/kongsi video terus ke Photos atau muat turun (`mp4`/`webm`)
- Sokongan PWA & mod luar talian (`sw.js` hanya cache fail shell awam)

## Kekunci Pintas (Desktop)
- `Space` — Mula / jeda skrol
- `R` — Mula / henti rakaman
- `ArrowUp` / `ArrowDown` — Lajukan / perlahankan skrol
- `+` / `-` — Besarkan / kecilkan tulisan
- `Escape` — Tutup panel skrip/tetapan atau pratonton rakaman

## Semakan Asas
```bash
node --test tests/smoke.test.mjs
```

## Had Diketahui
- Bitrate video dihadkan maksimum 20 Mbps (4K: 20 Mbps, 1440p: 16 Mbps, 1080p: 10 Mbps, 720p: 5 Mbps, 480p: 2.5 Mbps).
- Rakaman disimpan dalam RAM pelayar sehingga selesai; amaran dipaparkan apabila saiz mencecah ~150 MB.
- Untuk rakaman panjang dalam 4K pada iPhone/iOS Safari, pertimbangkan resolusi 1080p atau bahagikan kepada beberapa klip.

## Penyumbang
- [@danielhafiz438-coder](https://github.com/danielhafiz438-coder) — Pencipta & penyelenggara
- Antigravity — Audit kod & pembaikan kestabilan (`fix/audit-findings`)
