# Mohammed Hany — Portfolio (Zerox interface)

![Portofolio live site](https://github.com/user-attachments/assets/324f0a71-eb24-4e69-ab5a-d83254c10c65)

**Live demo:** https://mohammedhany01.github.io/Portofolio/

Dark portfolio for Mohammed Hany: a 3D-styled Zerox character, a voice + mic assistant,
a reflex mini-game, seven project cards and a business card page inside the site.

React 18 + Vite + Framer Motion + Lucide. No backend, no API keys.

---

## التشغيل (Windows)

من داخل فولدر المشروع، دوس دبل كليك على `START.bat`.

أو من الـ CMD:

```bat
git clone https://github.com/mohammedhany01/Portofolio.git
cd Portofolio
npm install
npm run dev
```

بعدها افتح: http://localhost:5173/Portofolio/

للنسخة الجاهزة للنشر:

```bat
npm run build
npm run preview
```

الـ build بيتطلع في فولدر `dist` — ارفعه على أي استضافة ثابتة (Vercel أو Netlify أو GitHub Pages).

---

## What is on the page

| Section | What it does |
| --- | --- |
| Hero | Zerox appears with an intro line, typed in text and spoken when the browser allows sound |
| About | Short bio, focus, stats |
| Skills | Back end, front end, data, tooling |
| Work | 7 project cards, each opening its GitHub repository |
| Arcade | "Core reflex": 30 seconds, tap the lit node, best score saved in the browser |
| Contact | GitHub, LinkedIn, WhatsApp, card |
| Card | `#/card` — monogram, links, save-contact (.vcf), copy link |

## Zerox: voice and mic

- **Voice out** uses the browser's speech synthesis. It starts after the first click or key press,
  because every browser blocks audio before a gesture. The speaker icon in the top bar mutes it.
- **Mic in** uses the browser's speech recognition. It works in Chrome and Edge, and asks for
  microphone permission the first time. On localhost this is allowed by the browser.
- If speech recognition is unavailable, the text box under the mic does the same job.
- Zerox answers from a fixed script in `src/lib/brain.js`. Nothing is sent anywhere: no API, no model,
  no network call.

## Editing content

| File | What lives there |
| --- | --- |
| `src/data/profile.js` | name, role, bio, links, stats, skills |
| `src/data/projects.js` | the 7 project cards: title, description, stack, repo link |
| `src/lib/brain.js` | what Zerox can answer, and the suggested questions |
| `public/projects/*.svg` | the preview image on each project card |

### His photo

The card and the avatar use the monogram **MH** by default. To use a photo instead, drop a square
image at `public/headshot.png` and it appears automatically, no code change.

### Project previews

The seven images in `public/projects/` are design previews, not screenshots of the running apps.
To use a real screenshot, replace the file and keep the same name, or point `preview` in
`src/data/projects.js` at a new image.

## Structure

```
src/
  App.jsx            page assembly, section tracking, voice state
  components/
    Nav.jsx          top bar
    Hero.jsx         first screen
    Zerox.jsx        the character (CSS 3D, tilts with the cursor)
    About.jsx  Skills.jsx  Projects.jsx  Game.jsx  Contact.jsx
    Dock.jsx         the Zerox panel: mic, text input, answers
    Reveal.jsx       scroll reveal
  pages/Card.jsx     the business card page
  data/              profile, projects
  lib/               speech.js (voice + mic), brain.js (answers)
  styles/            base.css, site.css, card.css
```

## Palette

From Color Hunt — https://colorhunt.co/palette/0b132b1c25413a506b5bc0be

`#0B132B` background · `#1C2541` panels · `#3A506B` borders · `#5BC0BE` accent
