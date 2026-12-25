# AGENTS.md

## Project
- Static, no-build Christmas mini-site (plain HTML/CSS/JS). No package manager, lint, test, or CI config.
- Not a git repository. To preview, open `index.html` directly in a browser or serve the folder with any static server (e.g. `python3 -m http.server`).

## Structure & conventions
- `index.html`: password gate on entry (validates against `data/sesionesDb.js`) + main menu (links to the 4 scenes) + local background music (`assets/fondo.mp3`, loop, starts on first user interaction; discreet mute toggle). Shows `FELIZ NAVIDAD [NOMBRE]` for the active session.
- `pages/*.html`: each scene is self-contained (inline `<style>` and `<script>`, no shared JS/CSS bundles). Keep new pages self-contained to match.
- `data/sesionesDb.js`: mini "DB" for per-person sessions (name/pass/message/theme) + localStorage helpers (`window.NavidadSession`). Loaded by `index.html` and scene pages that need session context.
- `img/`: only the 4 menu PNGs used by `index.html` (`casete.png`, `esfera.png`, `vela.png`, `estrella.png`). Filenames/casing must match references exactly.
- `assets/`: local media. Real filenames are case-sensitive here: `fondo.mp3` (menu bg) and `Feliznavidad.mp3` (radio). Keep paths exact.

## Navigation (keep relative paths consistent)
- Menu -> page: `pages/<name>.html` (from `index.html`).
- Page -> menu: `../index.html` (from `pages/`).
- From `pages/`: `../data/sesionesDb.js`, `../assets/...`

## Page/content mapping (filenames are not literal)
- `pages/estrella.html` ("Estrella" in menu): interactive snow globe ("Bola de Cristal").
- `pages/esfera.html` ("Esfera" in menu): animated Christmas tree scene.
- `pages/vela.html` ("Vela"): candle/room scene; the one-time letter/password flow lives here.
- `pages/musica.html` ("Musica"/casete): boombox; user opens door, drags cassette in, then plays.

When asked to edit a "scene", confirm by page content/purpose, not just the filename.

## Session/gift flow
- Entry: `index.html` asks for password first and sets the active session (`localStorage`). Logout clears only active session and returns to password gate (does NOT clear consumed-letter marks).
- Letter: belongs to `pages/vela.html` only. With an active session, lighting the candle and pressing the letter opens/consumes it for that session (one-time). If no active session is present, vela falls back to asking password.
- Consumed letters stay blocked (cannot be reopened). Dev reset: `NavidadSession.reset()` or `NavidadSession.reset('Ace')` in console.
- When the candle extinguishes/sequence ends, return to dark state (no halo/flame/letter visible).

## Gotchas
- `pages/musica.html` uses local `../assets/Feliznavidad.mp3` (`<audio id="audioPlayer" loop preload="auto">`) only; no YouTube/iframes/external links. `audio.play()` must be triggered by user click and errors surfaced in UI.
- UI text is Spanish and some existing copy omits accents inconsistently; follow the style of the specific file you are editing unless asked to normalize.
