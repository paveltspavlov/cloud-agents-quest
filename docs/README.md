# Cloud Quest (study app)

> **Where this lives now.** This folder was the stand-alone repository **paveltspavlov/cloud-quest** (last commit de66b68). It is now the `docs/` folder of **[cloud-agents-quest](../README.md)**, the study-app half of the combined project. The app is unchanged: all links are relative, so it works from any folder. Build paths in this README are relative to `docs/`, and the published URL is `https://paveltspavlov.github.io/cloud-agents-quest/` when GitHub Pages serves the `/docs` folder of `main`. Learner progress is kept in `localStorage` for the `paveltspavlov.github.io` origin, so progress saved on the old `/cloud-quest/` address is visible on the new one in the same browser.

A static, D&D-flavoured learning app for **general cloud theory**, **general AI theory**, **Microsoft AZ-900** (Azure Fundamentals), and **Microsoft AI-901** (Azure AI Fundamentals). It is built to be published on **GitHub Pages**, to run locally, and to work **offline** after the first load.

Progress is stored in the browser (`localStorage`) only. There is no backend, no account, and no analytics.

## Disclaimer

Cloud Quest is an **unofficial study aid**. It is **not affiliated with, endorsed by, or sponsored by Microsoft, Google, or Amazon Web Services**. Microsoft, Azure, Microsoft Foundry, Microsoft Entra, Google Cloud, Gemini, Agent Development Kit, AWS, Amazon Bedrock, and the names of exams and services are trademarks of their respective owners.

The questions and explanations are **original practice material**. They are not copied from Microsoft Learn, Google or AWS documentation, official practice assessments, or third-party question banks, and they are not a dump of any exam. Always verify important facts on [Microsoft Learn](https://learn.microsoft.com/).

Exam coverage follows the official study guides:

- [AZ-900 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900) — skills measured as of **20 July 2026**
- [AI-901 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-901) — skills measured as of **15 April 2026** (AI-901 replaced AI-900)
- [AI-103 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103) — Microsoft Certified: Azure AI Apps and Agents Developer Associate, skills measured as of **16 April 2026**, live (AI-103 replaced AI-102, which retired 30 June 2026)
- [AWS AIP-C01 exam guide](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html) — AWS Certified Generative AI Developer – Professional, standard version (registration opened and guide refreshed per AWS's note of **17 March 2026**; beta ended 31 March 2026). The guide itself carries no date.
- [Google Professional Agentic Architect exam guide](https://services.google.com/fh/files/misc/professional_agentic_architect_exam_guide_english.pdf) — Google uses no exam code; PDF dated **5 November 2026** (no printed date); GA since mid-November 2026; certification also requires hands-on labs after the exam.

## Realms and encounter counts

| Realm | Topic | Encounters |
| --- | --- | ---: |
| The Cloud Commons | General cloud theory | 40 |
| The Arcane Grove | General AI theory | 48 |
| The Azure Citadel | AZ-900 | 137 |
| The Foundry of Minds | AI-901 | 97 |
| The Gemini Spire | Google ADK · Professional Agentic Architect | 35 |
| The Bedrock Bastion | Agents on AWS · AIP-C01 | 35 |
| The Agent Forge | Agents on Azure · AI-103 | 34 |
| **Total** |  | **426** |

By section:

- **AZ-900:** cloud concepts 33 (exam weight 25–30%), architecture and services 65 (35–40%), management and governance 39 (30–35%).
- **AI-901:** AI concepts and capabilities 42 (40–45%), implementing AI solutions with Microsoft Foundry 55 (55–60%).
- **Cloud Commons:** basics, models, and cost 12; shared responsibility and service types 12; benefits 16.
- **Gemini Spire (Google PAA):** low-code 4 (~13%), coding agents 6 (~17%), custom agents 12 (~33%), evaluate and deploy 8 (~22%), security and governance 5 (~15%).
- **Bedrock Bastion (AIP-C01):** D1 FM integration and data 11 (31%), D2 implementation 9 (26%), D3 safety and governance 7 (20%), D4 optimisation 4 (12%), D5 testing and troubleshooting 4 (11%).
- **Agent Forge (AI-103):** plan and manage 10 (25–30%), generative AI and agents 12 (30–35%), vision 4, text 4, information extraction 4 (10–15% each).
- **Arcane Grove:** foundations 4; generative AI, prompts, and agents 12; responsible AI 7; language, speech, and vision 17; information extraction and RAG 8.

AI-901 implementation topics (Foundry SDK, agents, Azure Language, Speech and Voice Live, vision and image generation, Content Understanding, Foundry IQ, and voice agents) are kept beginner-friendly. Items that are more technical are marked in the encounter.

### Content update — 1 December 2026

The four realms were checked against the current study guides and Microsoft Learn learning paths, as published on 1 December 2026:

- **AZ-900:** the three "Introduction to Cloud Infrastructure" paths (cloud concepts; architecture and services; management and governance). This adds encounters for the newer Learn units on sustainability, encryption and Azure Key Vault, cost optimisation (reservations, savings plan, Spot), and AI/ML/IoT/edge services, and for containers, Durable Functions, IaC, Service Health, lock types, and policy initiatives. Distractors were rewritten. Learn notes that the TCO calculator has been retired. Learn still covers the Service Trust Portal, although the study guide no longer lists it.
- **AI-901:** "AI concepts for developers and technology professionals" and "Get started with AI apps and agents", including the new Foundry IQ and Foundry voice agents modules. Items now cover the Responses API, deployment types and TPM, publishing agents, the Azure Language SDK and MCP server, Voice Live, GPT-Image and Sora video jobs, Content Understanding analyzers, Foundry IQ knowledge bases, and voice-agent turn detection.
- **General realms:** Responsible AI links now point to the Learn unit, not the Azure Machine Learning docs page. New encounters cover multicloud, sustainability, CNNs, vision transformers, the speech recognition pipeline, RAG chunking and vector search, multi-agent systems, conversation history, and OCR.

Encounter IDs were kept wherever a skill was rewritten, so saved progress still applies. The service worker cache name was bumped to `cloud-quest-v3`, so returning visitors get the new content. `build_data.py` now also prints a soft lint, which is only a warning. It reports answer-position spread and cases where the correct option is much longer than the others.

### Learn expansion and the Codex — 1 December 2026 (second pass)

- **141 new encounters**, written from a live re-check of the same five Learn paths and both study guides: AZ-900 +73 (most of them for cloud concepts and management, which were thin), AI-901 +40, Cloud Commons +14, and Arcane Grove +14. New items live in `_src/expand_*.py`, and `build_data.py` appends them to each realm.
- **Sections:** `_src/sections.py` maps every skill to a study-guide domain (AZ-900, AI-901) or a topic area (the theory realms). Realm pages now list encounters grouped by section, in section order. IDs are unchanged, so saved progress still applies.
- **The Codex:** original study notes in `_src/concepts.py`, generated to `js/concepts.js`. Routes are `#/codex` (all realms), `#/codex/<realm>` (realm overview), and `#/codex/<realm>/<section>` (topic notes with Learn links and a "Practise this section" button).
- **Answer-cue clean-up:** 28 older Cloud Commons and Arcane Grove items whose correct option was much longer than every distractor now have plausible, similar-length distractors and rotated answer letters. The meaning of each correct answer is unchanged. A second pass gave 16 more of them (and lengthened one distractor in 9 of the 28) more plausible distractors, so the correct option is no longer usually the longest. Their answer letters and correct options are unchanged, so 44 older items differ in total.
- **Pattern and originality checks:** new select-all items vary how many options are correct (3 or 4) and which letters they use, new true/false items are not all False, and new match items never pair rows in order. A script compares every new item and concept note with the saved Learn unit text, and no 12-word run is copied.

**Learn layer — 27 December 2026.** Each realm now has detailed lessons (`#/learn`) aligned to the official outlines fetched on 27 December 2026. The service worker cache name is `cloud-quest-v6`.

**Publishing order:** `sw.js` serves cached files first. Its cache name is now `cloud-quest-v4`. Publish the new `js/` files (including `js/concepts.js`), `index.html`, and `css/styles.css` together with, or before, the new `sw.js`, and never publish the v4 `sw.js` on its own ahead of them.

## How to run it locally

The app is plain HTML, CSS, and JavaScript. You only need a static file server (GitHub Pages, or any local server). Opening `index.html` directly as a `file://` URL may work for basic browsing, but the service worker (offline cache) requires `http://` or `https://`.

From this folder:

```bash
python3 -m http.server 8080
```

Then open [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

Any other static server is fine, for example:

```bash
npx --yes serve -p 8080
```

## Publish on GitHub Pages

The site uses **relative paths** (`./css/...`, `./js/...`, hash routes such as `#/map`), so it can live at the root of a Pages site or at a project-pages subpath such as `https://<user>.github.io/<repo>/`.

1. In the combined `cloud-agents-quest` repository the site lives in `docs/`. (As a stand-alone repository, the contents of this folder would be the site root.)
2. In the repository on GitHub: **Settings → Pages**.
3. Under **Build and deployment**:
   - **Source:** Deploy from a branch.
   - **Branch:** `main` (or `gh-pages`, if you prefer a dedicated branch).
   - **Folder:** `/docs` for the combined repository (`/ (root)` only if this folder were its own repository).
4. Save, wait for the Pages deployment to finish, and open the published URL.

A `.nojekyll` file is included so GitHub’s Jekyll build does not skip any folders.

If the site is served from a project subpath, do not move the files behind an absolute `/` base. Relative links and the service worker already use `./`.

## What you can do in the app

- On a first visit you get a short class picker (you can skip it). Every class is flavour only and walks the same encounters.
- Open **Learn** to read detailed lessons for each realm, organised by the official outline, then practise the matching encounters.
- Open the parchment quest map and tap a region to enter that realm, then work through encounters in any order.
- Use **Continue where you left off** to resume.
- After each answer, read the explanation and follow the Microsoft Learn module when one is linked.
- Check XP, levels, badges, and a short journal on the **Journal** page.
- Reset progress from the journal, on this device only.

## Updating the questions

Question text lives in Python sources under `_src/`:

- `_src/encounters_cloud.py`
- `_src/encounters_ai.py`
- `_src/encounters_az900.py`
- `_src/encounters_ai901.py`
- `_src/expand_cloud.py`, `_src/expand_ai.py`, `_src/expand_az900.py`, `_src/expand_ai901.py` (1 December 2026 expansion)
- `_src/sections.py` (skill → section map)
- `_src/concepts.py` (Codex study notes)
- `_src/qhelp.py` (small helpers for the expansion files)
- `_src/learn.py` (Microsoft Learn URLs)
- `_src/outlines.py`, `_src/lessons_*.py` (Learn-layer lessons and official outlines)

Regenerate the committed JavaScript with:

```bash
python3 _src/build_data.py
```

That script validates IDs, answers, and Learn URLs, then writes `js/encounters-*.js`, `js/concepts.js`, `js/meta.js`, and `js/lessons.js`. Those generated files are what GitHub Pages serves; there is no build step at publish time. Run `python3 _src/check_learn.py` to confirm every outline objective has a lesson, every lesson cites an official source, and the official URLs still return HTTP 200.

## Accessibility and offline use

- Keyboard-accessible controls, visible focus, skip link, and `aria-live` for short status messages.
- Large tap targets for phones.
- `prefers-reduced-motion` is respected.
- Light and dark themes (toggle in the header; the choice is saved locally).
- Fonts are self-hosted (Cinzel and Atkinson Hyperlegible, SIL Open Font License — see `fonts/`).
- After one visit over HTTPS or localhost, a service worker caches the app shell so later visits still work offline. Microsoft Learn links still need a network connection.

## Licence and trademarks

The original code and practice questions in this repository may be used and adapted for teaching and personal study. Fonts remain under their SIL Open Font License files in `fonts/`. Microsoft trademarks remain Microsoft’s. Do not present this app as official Microsoft material.
