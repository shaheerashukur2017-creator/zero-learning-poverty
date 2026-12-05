# Zero Learning Poverty: Did they really learn?

**Aethermind 2026 National Innovation Challenge · Round 1 submission**
**Category:** Education (Edtech) · **SDG:** Target 4.1, Indicator 4.1.1

## The problem

Bangladesh has enrolled most of its children in school, but enrolment does not show whether they are learning. Teachers, parents and school managers usually find a learning gap only at exam time, when a child may already be years behind. Many working parents have no time to check, and many parents are not confident judging their child's learning.

## Our solution

A voice-based learning check for **Grades 1–5, in Bangla and English**, used by three groups:

1. **Students** sign in with 2 secret pictures and take a 3-minute check by reading aloud, naming pictures and answering a story question.
2. **Parents** see a colour report, the exact mistakes found, an audio summary in Bangla or English, and a 5-minute home activity. A "Taught vs learned" page compares each lesson the teacher logged with the child's and the class's results. A duties page lists parent responsibilities and teacher notices.
3. **Teachers** see class results with automatic alerts, filter by curriculum version (Bangla / English version), log lessons, send notices and upload the class list.

Skills are tracked separately by curriculum version, because Bangla-version and English-version students tend to have different strengths. We will test this in our pilot.

## Status (Round 1)

This repository is a **static frontend prototype** with sample data, built in line with rulebook section 5.3. There is no backend, database or AI code. That will be built during the official build window (11–20 December 2026).

- The **microphone is live**: the app asks for permission, measures loudness to tell whether the child spoke, and calculates speaking time and reading speed. No audio is recorded or sent anywhere.
- **Word recognition is not built yet.** After the child speaks, they tap the closest match to what they said. The word-by-word marking of correct, wrong, skipped and extra words (`lib/align.js`) is real logic. Speech recognition replaces the manual choice in the build phase.

## Tech stack

- [Next.js](https://nextjs.org) 16 (React 19), exported as a static site and hosted on Vercel
- Browser Web Audio API (microphone loudness) and Web Speech API `speechSynthesis` (reading text aloud)

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

| Path | What it does |
|---|---|
| `app/page.js` | App state and screen flow: institution → role → sign in → role app |
| `components/` | Screens: institution picker, role picker, sign-in, student, parent and teacher apps |
| `components/LearningCheck.js` | The 4-step student check |
| `lib/align.js` | Word-by-word comparison (edit-distance alignment) |
| `lib/useMicListener.js` | Microphone permission and loudness detection |
| `lib/speech.js` | Text-to-speech helpers |
| `lib/data.js` | Skills, tasks, activities and sample data |

## Planned for the build phase (11–20 December 2026)

- Speech recognition for Bangla and English, replacing the manual "what did you say" step
- Scoring of accuracy, reading speed and clarity against grade-level benchmarks
- Per-child skill tracking to flag children likely to fall behind
- AI-written parent summaries and home activities
- Real accounts and a database for schools, classes, students and parents

## AI and third-party tool disclosure

In line with rulebook section 7.2:

- **AI assistance:** Claude (by Anthropic) was used to help write this repository's code and documentation. Team members reviewed and edited the output.
- **Fonts:** Noto Sans Bengali and Nunito, from Google Fonts.
- **Browser APIs:** Web Audio API (loudness only) and Web Speech API `speechSynthesis`. No speech recognition, AI model or outside API is called.
- No AI-generated images or videos are used.

## Team

- Team name: Zero Learning Poverty
- Members: _[add names, universities and GitHub usernames]_

## Licence

MIT. See `LICENSE`.
