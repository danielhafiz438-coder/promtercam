import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8'));

test('inline scripts and sw.js parse without syntax errors', () => {
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length, 2);
  scripts.forEach((m) => new Function(m[1]));
  new Function(sw);
});

test('no duplicate HTML ids and toast is announced to screen readers', () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(ids.length, new Set(ids).size);
  assert.match(html, /id="toast"[^>]*role="status"[^>]*aria-live="polite"/);
});

test('security meta headers present and no unsafe sinks or external URLs', () => {
  assert.match(html, /http-equiv="Content-Security-Policy"/);
  assert.match(html, /name="referrer"\s+content="no-referrer"/);
  for (const sink of ['eval(', 'Function(', 'document.write', 'outerHTML', 'http://', 'https://']) {
    assert.equal(html.includes(sink), false, `unexpected ${sink} in index.html`);
  }
  assert.equal((html.match(/innerHTML/g) || []).length, 2);
});

test('speed slider allows slow scroll down to 1', () => {
  assert.match(html, /id="quickSpeedSlider"[^>]*min="1" max="150"/);
  assert.match(html, /speed: \[1, 150\]/);
  assert.match(html, /Math\.max\(1, state\.speed - 5\)/);
});

test('English locale and core controls are labeled in English', () => {
  assert.match(html, /<html lang="en">/);
  assert.equal(manifest.lang, 'en');
  assert.match(html, /<title>PrompterCam — Teleprompter & Video Recorder<\/title>/);
  assert.match(html, /id="shutterBtn"[^>]*aria-label="Start or stop recording"/);
  assert.match(html, /id="openScriptBtn"[^>]*aria-label="Script and settings"/);
});

test('bitrate capped at 20 Mbps and dead code removed', () => {
  assert.equal(html.includes('35000000'), false);
  assert.match(html, /lo >= 2000 \? 20000000/);
  assert.equal(html.includes('mediaRecorder'), false);
  assert.equal(html.includes('countdownTimer'), false);
  assert.equal(html.includes('--accent-hover'), false);
});

test('service worker assets and PNG icons are valid', () => {
  assert.match(sw, /skipWaiting\(\)/);
  const files = ['index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
  for (const f of files) assert.equal(fs.existsSync(path.join(root, f)), true, `missing ${f}`);
  for (const icon of manifest.icons) {
    const filePath = path.join(root, icon.src.replace(/^\.\//, ''));
    const buf = fs.readFileSync(filePath);
    assert.equal(buf.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    const [ew, eh] = icon.sizes.split('x').map(Number);
    assert.equal(buf.readUInt32BE(16), ew);
    assert.equal(buf.readUInt32BE(20), eh);
  }
});
