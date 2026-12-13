# MERGE_MAP: cloud-quest into cloud-agents-quest

Sources: **cloud-quest** main @ de66b6814685acafd3ff484c4f7c90549b3d5627 (45 files) and **cloud-agents-quest** main @ f36d58f8d14cf93c13201264e6e51b4538e9d16f (162 files).

Rule: every cloud-quest path P maps to `docs/P`. Every cloud-agents-quest path stays where it was. Status: IDENTICAL = same git blob SHA as the source; MODIFIED = edited on merge (reason given); BINARY = pushed in browser, not via text API.

## A. cloud-quest -> cloud-agents-quest/docs/

| cloud-quest path | merged path | status |
|---|---|---|
| .nojekyll | docs/.nojekyll | IDENTICAL |
| README.md | docs/README.md | MODIFIED: kept in full; added a merge note at the top and corrected the GitHub Pages steps for the docs/ folder; title now '(study app)' |
| _src/agent_links.py | docs/_src/agent_links.py | IDENTICAL |
| _src/build_data.py | docs/_src/build_data.py | IDENTICAL |
| _src/concepts.py | docs/_src/concepts.py | IDENTICAL |
| _src/concepts_agents.py | docs/_src/concepts_agents.py | IDENTICAL |
| _src/encounters_ai.py | docs/_src/encounters_ai.py | IDENTICAL |
| _src/encounters_ai901.py | docs/_src/encounters_ai901.py | IDENTICAL |
| _src/encounters_az900.py | docs/_src/encounters_az900.py | IDENTICAL |
| _src/encounters_cloud.py | docs/_src/encounters_cloud.py | IDENTICAL |
| _src/expand_ai.py | docs/_src/expand_ai.py | IDENTICAL |
| _src/expand_ai901.py | docs/_src/expand_ai901.py | IDENTICAL |
| _src/expand_az900.py | docs/_src/expand_az900.py | IDENTICAL |
| _src/expand_cloud.py | docs/_src/expand_cloud.py | IDENTICAL |
| _src/learn.py | docs/_src/learn.py | IDENTICAL |
| _src/qhelp.py | docs/_src/qhelp.py | IDENTICAL |
| _src/realm_adk.py | docs/_src/realm_adk.py | IDENTICAL |
| _src/realm_awsagents.py | docs/_src/realm_awsagents.py | IDENTICAL |
| _src/realm_azagents.py | docs/_src/realm_azagents.py | IDENTICAL |
| _src/sections.py | docs/_src/sections.py | IDENTICAL |
| css/styles.css | docs/css/styles.css | IDENTICAL |
| fonts/OFL-Atkinson-Hyperlegible.txt | docs/fonts/OFL-Atkinson-Hyperlegible.txt | IDENTICAL |
| fonts/OFL-Cinzel.txt | docs/fonts/OFL-Cinzel.txt | IDENTICAL |
| fonts/atkinson-400-italic.woff2 | docs/fonts/atkinson-400-italic.woff2 | IDENTICAL (BINARY) |
| fonts/atkinson-400.woff2 | docs/fonts/atkinson-400.woff2 | IDENTICAL (BINARY) |
| fonts/atkinson-700.woff2 | docs/fonts/atkinson-700.woff2 | IDENTICAL (BINARY) |
| fonts/cinzel-400.woff2 | docs/fonts/cinzel-400.woff2 | IDENTICAL (BINARY) |
| fonts/cinzel-700.woff2 | docs/fonts/cinzel-700.woff2 | IDENTICAL (BINARY) |
| icons/favicon.svg | docs/icons/favicon.svg | IDENTICAL |
| icons/icon-192.png | docs/icons/icon-192.png | IDENTICAL (BINARY) |
| icons/icon-512.png | docs/icons/icon-512.png | IDENTICAL (BINARY) |
| index.html | docs/index.html | MODIFIED: added one footer link to the hands-on quests repository; everything else identical |
| js/app.js | docs/js/app.js | IDENTICAL |
| js/concepts.js | docs/js/concepts.js | IDENTICAL |
| js/encounters-adk.js | docs/js/encounters-adk.js | IDENTICAL |
| js/encounters-ai.js | docs/js/encounters-ai.js | IDENTICAL |
| js/encounters-ai901.js | docs/js/encounters-ai901.js | IDENTICAL |
| js/encounters-awsagents.js | docs/js/encounters-awsagents.js | IDENTICAL |
| js/encounters-az900.js | docs/js/encounters-az900.js | IDENTICAL |
| js/encounters-azagents.js | docs/js/encounters-azagents.js | IDENTICAL |
| js/encounters-cloud.js | docs/js/encounters-cloud.js | IDENTICAL |
| js/meta.js | docs/js/meta.js | IDENTICAL |
| js/storage.js | docs/js/storage.js | IDENTICAL |
| manifest.json | docs/manifest.json | IDENTICAL |
| sw.js | docs/sw.js | IDENTICAL |

## B. cloud-agents-quest files (all kept at the same path)

162 files. Unchanged by blob SHA: 161. Modified: README.md. (README.md: original text kept under a new '## Hands-on campaign' heading, with a new intro on top that describes the combined project.)

## C. New files

- index.html
- MERGE_MAP.md (this file)

## D. Overlap and conflicts

- No path collided except `README.md` (both repos) and `index.html` (new root landing; the app's own index.html moved to docs/). cloud-quest's README became `docs/README.md`; the root README now describes both halves.
- `.nojekyll` moved to `docs/.nojekyll` (it must sit at the Pages publish root). `.gitignore`, `pyproject.toml` and `.env.example` exist only in cloud-agents-quest and are untouched (pyproject packages are explicit, so docs/_src is not packaged).
- Name overlap, not file overlap: the study app's *Azure Citadel* realm (AZ-900) vs the hands-on *Realm II: The Azure Citadel*. The README explains the difference. The app's agent realms (Gemini Spire, Agent Forge, Bedrock Bastion) are paired with hands-on Realms I to III in the README table.
- Git history of cloud-quest (17 commits) is not carried over; only the tree at de66b68.

Totals: cloud-quest 45 files -> 43 identical, 2 modified (README.md, index.html). All 45 are present under docs/.
