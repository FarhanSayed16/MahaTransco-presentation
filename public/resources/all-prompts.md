# The AI Masterclass — Complete Prompt Pack

**For:** Officers attending The AI Masterclass  
**How to use:** Copy any prompt → paste into ChatGPT / Claude / Gemini / NotebookLM → replace placeholders in [brackets] → verify before you sign or publish.

**Golden rule:** Never paste confidential / citizen personal data into free public AI tools.

---

## Quick reusable template

```
[ROLE]
You are [role].

[CONTEXT]
[Only non-confidential background]

[TASK]
[What you need]

[AUDIENCE]
[Citizens / field officers / seniors / press]

[TONE / LENGTH / FORMAT]
[e.g. formal · max 150 words · bullets]

[AVOID]
- Invented numbers, legal sections, phone numbers
- Mark unknowns as [VERIFY]
```

---

## Table of contents

- **Citizen** (2)
  - [p16] Citizen Complaint Response
  - [p22] Myth vs fact citizen note
- **Data** (2)
  - [p14] Data extraction
  - [p21] Grievance theme clustering (hypothesis only)
- **Media** (4)
  - [p10] Image prompt - Substation
  - [p11] Image prompt - Engineer
  - [p12] Video script prompt
  - [p17] HeyGen avatar — maintenance advisory
- **Meetings** (1)
  - [p15] Meeting Agenda
- **Research** (5)
  - [p07] RTI-style FAQ
  - [p08] Factual scrub
  - [p09] Research query
  - [p23] NotebookLM — deadlines with pages
  - [p24] NotebookLM — field officer FAQ
- **Safety** (2)
  - [p13] DPDP classification
  - [p25] Deepfake public clarification (fictional)
- **Translation** (2)
  - [p05] Bilingual EN+Marathi outline
  - [p18] EN–Marathi notice pair
- **Writing** (8)
  - [p01] Power shutdown advisory
  - [p02] Meeting to decision minutes
  - [p03] D.O. tone rewrite
  - [p04] Simplify to Class-10 reading level
  - [p06] 3-minute speaking notes
  - [p19] Multi-channel outage cascade
  - [p20] RTI routine reply draft
  - [p26] Officer reusable prompt template

---

## Citizen

### p16 — Citizen Complaint Response

- **Tool suggestion:** claude
- **Type:** lab

```
Draft an empathetic, formal response to a citizen complaint related to power transmission / right-of-way / service disruption under the department's remit (or redirect correctly if it belongs to a distribution company).

Complaint text:
[Paste citizen message]

Response requirements:
1. Acknowledge the inconvenience without admitting liability beyond facts given.
2. Clarify jurisdiction if the issue is likely DISCOM vs TRANSCO.
3. State what has been / will be checked (use process language; no fake ticket IDs).
4. Give realistic next-step expectations using placeholders for timelines.
5. Provide official channel guidance only — no personal mobile numbers.
6. Keep under 160 words; bilingual option: English body + Marathi summary paragraph.

Rules:
- Do not invent feeder names, compensation amounts, or fault causes.
- Mark unknowns as [VERIFY].
- Tone: respectful, calm, administratively precise.
```

### p22 — Myth vs fact citizen note

- **Tool suggestion:** chatgpt
- **Type:** lab

```
You are the Public Information Officer for a public department.

Draft a short myth-vs-fact note (max 120 words) correcting a circulating rumour that 'all of Maharashtra will have a 12-hour blackout tomorrow'.

Rules:
- Calm, factual tone
- Do not invent outage schedules — use [VERIFY control room] where facts are missing
- Direct citizens only to official channels
- Do not attack any person or political party
- Suitable for website and WhatsApp broadcast
```

## Data

### p14 — Data extraction

- **Tool suggestion:** claude
- **Type:** lab

```
Extract structured data from the unstructured administrative text below.

Return a Markdown table with columns:
| Field | Value | Source span (short quote) | Confidence (High/Med/Low) |

Extract only what is explicitly present:
- Tender / work name
- NIT or file reference (if any)
- Dates (publish, bid submission, opening)
- Estimated value / EMD (if stated)
- Location / circle / division
- Eligibility highlights
- Contact office (if stated)

Rules:
- Never invent missing numbers or dates.
- If a field is absent, write "Not stated".
- If two values conflict, list both and mark Low confidence.
- After the table, list "Ambiguities" as bullets.
- Do not provide legal interpretation — extraction only.

UNSTRUCTURED TEXT:
[Paste notice / email / scanned OCR text]
```

### p21 — Grievance theme clustering (hypothesis only)

- **Tool suggestion:** claude
- **Type:** lab

```
You are an analyst supporting a grievance cell.

I will paste anonymised, non-confidential sample grievance texts (no names, phones, or IDs).

Task:
1. Cluster them into themes
2. Rank themes by approximate volume
3. Propose 3 root-cause hypotheses for the top theme
4. Clearly label all hypotheses as UNVERIFIED — for review meeting only, not for enforcement action

If the paste looks like it contains personal data, refuse and ask me to redact first.
```

## Media

### p10 — Image prompt - Substation

- **Tool suggestion:** midjourney
- **Type:** lab

```
Create a photorealistic wide-angle photograph of a modern high-voltage electrical substation in Maharashtra at golden hour.

Include: steel gantries, transformers, insulator strings, gravel yard, chain-link perimeter, distant hills, overcast-to-sunset sky.

Style: documentary photojournalism, natural colour, shallow atmospheric haze, no cinematic neon glow.

Strict exclusions:
- No readable logos, board names, or number plates
- No recognisable faces of real officials
- No text overlays, watermarks, or UI chrome
- No unsafe worker poses near live equipment
- No fictional city names

Composition: horizontal 16:9, suitable for a training slide or public awareness banner about grid infrastructure (not a crisis scene).
```

### p11 — Image prompt - Engineer

- **Tool suggestion:** midjourney
- **Type:** lab

```
Generate a realistic photograph of an electrical transmission engineer inspecting outdoor switchyard equipment during daytime.

Subject: adult engineer in PPE (helmet, high-visibility vest, safety boots), holding a clipboard or tablet, standing at a respectful safe distance from equipment.

Setting: Indian state utility switchyard; clean, orderly, professional atmosphere.

Style: editorial documentary, natural lighting, 35mm look, muted colours.

Strict exclusions:
- No celebrity or politician likenesses
- No readable name badges, IDs, or Aadhaar-like cards
- No brand logos on equipment
- No dramatised sparks, explosions, or accidents
- No text in the image

Purpose: illustration for internal training on field inspection discipline — not a stock "hero" poster.
```

### p12 — Video script prompt

- **Tool suggestion:** heygen
- **Type:** lab

```
Write a 30–40 second AI avatar video script for a public safety briefing.

Topic: why citizens must treat transmission towers and substation fences as restricted areas.

Script requirements:
1. Opening greeting in simple English (optionally note a Marathi version can follow)
2. One clear safety message
3. Two concrete do's and one don't
4. Where to report unsafe activity near towers (use placeholder: official utility / local police channel — do not invent numbers)
5. Closing thank-you

Format the output as:
- On-screen title (max 6 words)
- Spoken script with approximate timing marks (0:00 / 0:10 / 0:20 / 0:30)
- Suggested avatar tone: calm, authoritative, non-alarmist
- Disclosure line to display: "This video uses an AI-generated presenter for public awareness."

Do not invent statistics or incident stories.
```

### p17 — HeyGen avatar — maintenance advisory

- **Tool suggestion:** heygen
- **Type:** lab

```
Write a ready-to-paste HeyGen avatar script for a 25–35 second The AI Masterclass public advisory video.

Spoken script (use this wording unless a fact is missing):
"Namaskar. This is a short public advisory from your department. Planned maintenance may affect power supply in selected areas tonight between 10 PM and 2 AM. Please plan essential activities accordingly. For updates, check official channels only. Do not rely on forwarded WhatsApp messages. Thank you."

Also provide:
1. On-screen captions broken into 4 short lines
2. Avatar direction: formal Indian official attire, neutral studio background, steady eye contact, moderate pace
3. Language note: primary English; offer a Marathi twin script with the same facts
4. Mandatory end-card text: "AI-generated presenter — verify on official channels"
5. Do-not-list: no fake logos, no invented phone numbers, no maps with wrong circles

Output as sections: Spoken EN | Spoken MR | Captions | Production notes.
```

## Meetings

### p15 — Meeting Agenda

- **Tool suggestion:** chatgpt
- **Type:** lab

```
Create a crisp 60-minute board / senior management meeting agenda for a public department / transmission utility leadership.

Use these topics as inputs (expand into timed agenda items):
[Paste topics — e.g., outage performance, CapEx review, safety incidents, citizen grievances, IT security]

Agenda format:
1. Meeting objective (1 line)
2. Timed agenda table: Time | Item | Owner | Decision needed? (Y/N) | Pre-read
3. Parking lot for non-priority items
4. Decision log template (blank rows)
5. Closing: confirm owners and deadlines (last 5 minutes)

Rules:
- Assume chair is a senior officer; keep titles generic if not provided.
- Suggest realistic time boxes that sum to 60 minutes.
- Flag any topic that needs confidential papers as "Closed session — Tier 3 materials".
- Do not invent performance KPIs; use placeholders like [VERIFY KPI].
- Tone: formal, action-oriented, no motivational fluff.
```

## Research

### p07 — RTI-style FAQ

- **Tool suggestion:** perplexity
- **Type:** lab

```
Using only the public circular / policy text provided, generate an RTI-style FAQ for citizens and junior staff.

Create 8–10 Q&A pairs covering:
- What the scheme / order is
- Who is eligible or affected
- How to apply / comply
- Timelines mentioned in the source
- Documents required (only if stated)
- Grievance / appeal path (only if stated)
- What is explicitly not covered

Rules:
- Answers must be grounded in the pasted text. Quote or paraphrase closely.
- If the source is silent, answer: "Not specified in the provided circular." Do not invent.
- Keep each answer under 60 words.
- Add a final section: "Points requiring official confirmation" listing any ambiguities.
- Formal, neutral tone suitable for a public FAQ page.

PUBLIC CIRCULAR TEXT:
[Paste text — public / gazetted content only]
```

### p08 — Factual scrub

- **Tool suggestion:** perplexity
- **Type:** lab

```
Act as a verification officer. Scrub the draft below for factual risk before senior approval.

Check and report in a table with columns: Claim | Risk (High/Med/Low) | Why | Suggested fix | Status (Keep / Edit / Remove / [VERIFY]).

Focus on:
1. Numbers, dates, percentages, and budget figures
2. Legal section citations and rule names
3. Names of persons, villages, feeders, contractors
4. Absolute statements ("always", "never", "all citizens")
5. Comparisons with other states / utilities without sources
6. Anything that could mislead citizens if published

Then rewrite a cleaned draft that:
- Removes or brackets unverified claims as [VERIFY]
- Preserves the officer's intent
- Stays under the original length

Do not invent replacement facts.

DRAFT TO SCRUB:
[Paste draft]
```

### p09 — Research query

- **Tool suggestion:** perplexity
- **Type:** lab

```
Research and summarise the latest publicly available guidelines relevant to high-voltage transmission line safety clearances and right-of-way practices in India, with emphasis on administrative communication for state transmission utilities like The AI Masterclass.

Deliver:
1. Executive summary (120 words)
2. Key obligations officers typically need to communicate to citizens / local bodies (bullets)
3. Common misconceptions to avoid in public notices
4. Source list with titles and links (or official document names)
5. "Uncertainty log" — what you could not verify confidently

Rules:
- Prefer official / primary sources (CEA, MoP, state notifications, gazetted orders).
- Clearly separate "established in cited source" vs "general practice".
- Do not invent section numbers. If unsure, say so.
- Flag any content that should not be used as legal advice: this is a briefing aid only.
- End with 5 follow-up questions an SDM / Circle office should ask field engineers before drafting a public notice.
```

### p23 — NotebookLM — deadlines with pages

- **Tool suggestion:** notebooklm
- **Type:** demo

```
List every deadline, date, or time-bound action mentioned in this document, with the page number for each.
```

### p24 — NotebookLM — field officer FAQ

- **Tool suggestion:** notebooklm
- **Type:** demo

```
Generate a list of 8 likely questions a field officer would ask about this document, with short answers.
```

## Safety

### p13 — DPDP classification

- **Tool suggestion:** chatgpt
- **Type:** lab

```
You are helping an Indian government / PSU officer apply a practical DPDP-aligned data sensitivity check before using any AI tool.

Classify each item in the list below into Tier 1–4 and justify in one sentence:

Tier 1 — Public: gazetted / published / press content → consumer AI OK
Tier 2 — Internal: drafts, memos, non-public schemes → enterprise AI + no-training clause preferred
Tier 3 — Confidential: PII, Aadhaar-linked data, FIRs, tender evaluations, unpublished financials → on-prem / local SLM only
Tier 4 — Classified: cabinet / national security grade → air-gapped only

Also answer:
1. May this content be pasted into ChatGPT / Claude consumer chat? Yes/No
2. Safer alternative workflow if No
3. Redaction checklist before any upload

Output as a table: Item | Tier | Why | Consumer AI? | Next step

ITEMS:
[Paste document titles, field names, or short excerpts — redact real PII first]
```

### p25 — Deepfake public clarification (fictional)

- **Tool suggestion:** chatgpt
- **Type:** lab

```
You are drafting for a Public Information Officer.

Scenario (FICTIONAL): A WhatsApp forward claims to be a voice note from a senior officer ordering immediate feeder shutdowns. It has not been verified.

Draft a 90-word clarification for official channels that:
- Does not amplify the fake audio
- Asks citizens to ignore unverified forwards
- Points only to official channels
- Avoids naming any real living official
- Reminds staff of the PAUSE → VERIFY habit

Mark any operational facts as [VERIFY].
```

## Translation

### p05 — Bilingual EN+Marathi outline

- **Tool suggestion:** chatgpt
- **Type:** lab

```
Create a bilingual outline (English + Marathi) for the public communication below.

Context: district administration citizen advisory or project update.

Output structure:
A. English outline
   - Title
   - 5–7 section headings
   - Under each heading: 2–3 bullet points (not full paragraphs)
B. Marathi outline
   - Same structure, natural official Marathi (not word-for-word calque)
C. Glossary
   - 8–12 key terms in EN | MR for consistent reuse across drafts

Rules:
- Keep tone formal and neutral.
- Do not invent dates, feeder names, compensation amounts, or contact numbers.
- Use [VERIFY] for any missing fact.
- Headings should be usable as-is for a notice, press note, or website page.

SOURCE BRIEF:
[Paste English or Marathi draft / bullet points]
```

### p18 — EN–Marathi notice pair

- **Tool suggestion:** chatgpt
- **Type:** lab

```
Produce a matched English + Marathi pair of a short official public notice for a public department / district administration.

Input brief (facts only):
[Paste bullets: what / where / when / why / action for citizens / official update channel]

Deliver:
1. English notice (90–140 words) — formal public notice style
2. Marathi notice (same meaning, natural official Marathi, not literal translation)
3. Side-by-side checklist confirming both versions share identical facts
4. Term consistency table: EN term | MR term (8–10 rows)

Rules:
- Do not add new facts.
- Keep names of places and times identical across languages.
- If a fact is missing, insert [VERIFY] in both versions.
- Avoid Sanskritised over-formal Marathi that citizens cannot parse; prefer clear administrative Marathi.
- End both versions with: updates only via official channels.
```

## Writing

### p01 — Power shutdown advisory

- **Tool suggestion:** chatgpt
- **Type:** lab

```
You are the Public Information Officer for Maharashtra State Electricity Transmission Company Limited (The AI Masterclass).

Draft a public safety advisory for a scheduled power shutdown with the following facts:
- Area: parts of Pune Rural Circle (list as "selected feeders under [Circle]")
- Date and window: tonight, 22:00 to 02:00 IST
- Reason: planned maintenance on 220 kV line bay
- Essential services: hospitals and critical installations to be informed via local field offices

Requirements:
1. Formal, calm, citizen-facing tone suitable for website, WhatsApp broadcast, and press note.
2. Include: what is affected, when, why, what citizens should do, and where to get official updates.
3. Explicitly say updates come only from official channels.
4. Keep under 180 words. Use short paragraphs. No invented phone numbers or feeder names.
5. End with a one-line apology for inconvenience.
```

### p02 — Meeting to decision minutes

- **Tool suggestion:** claude
- **Type:** lab

```
You are an Executive Assistant to a senior administrative officer in the power transmission sector.

Convert the rough meeting notes below into formal Decision Minutes suitable for file noting and circulation to Circle / Division offices.

Structure the output as:
1. Meeting title, date, venue (use placeholders if missing)
2. Chair and key attendees (roles, not personal commentary)
3. Agenda items (numbered)
4. Discussion summary — max 3 bullets per agenda item
5. Decisions taken — imperative, accountable, with owner and target date
6. Action points table: Action | Owner | Deadline | Status (Open)
7. Next review date

Rules:
- Do not invent financial figures, legal citations, or attendance.
- Flag any unclear item as [VERIFY].
- Use formal Indian administrative English.
- Keep total length under 450 words.

PASTE NOTES HERE:
[Paste transcript or rough notes]
```

### p03 — D.O. tone rewrite

- **Tool suggestion:** claude
- **Type:** lab

```
Rewrite the text below as a formal Demi-Official (D.O.) letter from a senior district administration officer to a peer officer.

Preserve the factual intent. Improve tone, structure, and clarity.

D.O. conventions to follow:
- Opening: respectful personal address (Dear Shri/Smt. …)
- Purpose in the first paragraph
- Context and urgency in the second
- Specific request / coordination needed in the third
- Closing: courtesy line + signature block placeholders
- Avoid bureaucratic padding and legal preamble
- Do not invent designations, dates, or file numbers — use [PLACEHOLDER] where needed
- Length: 120–180 words

Mark any claim that needs confirmation as [VERIFY].

SOURCE TEXT:
[Paste informal memo or email]
```

### p04 — Simplify to Class-10 reading level

- **Tool suggestion:** chatgpt
- **Type:** lab

```
Simplify the technical / policy text below so a Class-10 educated citizen or junior field staff member can understand it.

Goals:
- Keep all mandatory safety and compliance meaning intact.
- Replace jargon with plain language; where a technical term must stay, add a short plain explanation in parentheses.
- Short sentences. Active voice. No metaphors.
- Prefer bullet lists for steps, warnings, and do/don't items.
- Do not invent new rules, voltages, distances, or penalties.
- If something is ambiguous in the source, write [VERIFY] instead of guessing.

Output format:
1. One-sentence plain summary
2. Key points (bullets)
3. What citizens / staff must do
4. What they must not do

SOURCE TEXT:
[Paste circular, SOP excerpt, or technical note]
```

### p06 — 3-minute speaking notes

- **Tool suggestion:** claude
- **Type:** lab

```
Convert the long report / circular / briefing note below into speaking notes for a 3-minute oral briefing to senior officers.

Audience: administrative leadership (IAS / senior engineers / circle heads).

Produce:
1. Opening line (10 seconds) — why this matters now
2. Three key points (45 seconds each) — each with one supporting fact from the source
3. Risks / open issues (30 seconds)
4. Recommended next action (20 seconds) — one clear ask
5. Optional Q-bank: 3 likely questions with short answer cues

Rules:
- Speakable language; short clauses; no dense paragraphs.
- Do not invent statistics. If a figure is missing, write [VERIFY].
- Highlight anything that looks like an AI guess with [VERIFY].
- Total speaking notes under 350 words.

SOURCE DOCUMENT:
[Paste or summarise the report]
```

### p19 — Multi-channel outage cascade

- **Tool suggestion:** chatgpt
- **Type:** demo

```
You are a communications officer at a state administration office.

Draft a formal citizen advisory (max 120 words) that planned maintenance may affect power supply in selected areas over the next three days. Use [VERIFY] for date window, areas, and helpline — invent nothing.

After the English draft, wait for my follow-ups. I will ask you to: (1) convert to Marathi, (2) translate to Hindi, (3) rewrite as WhatsApp under 40 words, (4) rewrite as an official social post under 280 characters with one hashtag.
```

### p20 — RTI routine reply draft

- **Tool suggestion:** chatgpt
- **Type:** lab

```
You are assisting a Public Information Officer at a state transmission utility.

Draft a polite, formal first-reply template for a routine RTI application seeking already-published tariff / circular information.

Constraints:
- Do not invent section numbers of the RTI Act — mark as [VERIFY legal cell]
- Tone: courteous, precise, non-defensive
- Max 150 words
- Include placeholders for registration number, date, and enclosure list
- End by stating that the reply is a draft for PIO review before issue
```

### p26 — Officer reusable prompt template

- **Tool suggestion:** chatgpt
- **Type:** lab

```
[ROLE]
You are [e.g. Executive Assistant to the Chief Engineer / PIO].

[CONTEXT]
[Paste only non-confidential background. Redact names/IDs.]

[TASK]
[What you need drafted or analysed.]

[AUDIENCE]
[Citizens / field officers / senior management / press]

[TONE]
[Formal / calm / imperative / plain-language]

[LENGTH]
[e.g. max 150 words / one page]

[FORMAT]
[Bullets / numbered actions / letter / WhatsApp / table]

[AVOID]
- Invented numbers, legal sections, phone numbers, feeder names
- Mark unknowns as [VERIFY]
- Do not include confidential or citizen personal data
```

## Live demo — Multi-channel writing cascade

Use in one ChatGPT/Claude conversation, step by step.

### 1. English circular

```
You are a communications officer at a state electricity transmission company.

Draft a public advisory informing citizens that planned maintenance may affect power supply in selected areas over the next three days due to monsoon-related line work.

Constraints:
- Formal, calm, clear tone suitable for a District / circle office notice
- Max 120 words
- Include placeholders for date window, affected areas, and helpline — do not invent feeder names, village lists, or phone numbers (use [VERIFY] / [TBD])
- End with: rely only on official channels
```

### 2. Marathi

```
Convert the previous English advisory into Marathi (Devanagari), keeping it formal enough for an official citizen notice. Do not invent new facts.
```

### 3. Hindi

```
Now translate the original English advisory into Hindi, same formal tone. Do not invent new facts.
```

### 4. WhatsApp

```
Rewrite the English advisory as a short WhatsApp broadcast message, under 40 words, suitable for a citizen group. Keep the official-channels line.
```

### 5. X / Twitter

```
Rewrite the English advisory as a post for the utility's official social account, under 280 characters, with one appropriate hashtag. No invented phone numbers.
```

## NotebookLM / document intelligence pack

Upload a **public** PDF only. Then run:

### Summarize

```
Summarize this document in five bullet points for a senior officer who has not read it.
```

### Deadlines + pages

```
List every deadline, date, or time-bound action mentioned in this document, with the page number for each.
```

### Field FAQ

```
Generate a list of 8 likely questions a field officer would ask about this document, with short answers.
```

### Briefing note

```
Draft a one-page briefing note for a senior officer based on this document, in formal government style.
```

## Prompt methods ladder (workshop lab)

### Zero-shot

```
Write an email about the power outage.
```

### Role

```
You are the Chief Engineer at state transmission utility. Write an email about the power outage.
```

### Few-shot

```
You are the Chief Engineer at state transmission utility. Write an email about the power outage.

Example:
Subject: Outage at Substation A
Body: The outage was due to a transformer failure.

Now write one for Substation B.
```

### Constraints

```
You are the Chief Engineer at state transmission utility. Write an email about the power outage.

Example:
Subject: Outage at Substation A
Body: The outage was due to a transformer failure.

Now write one for Substation B. Keep it under 50 words. Do not use jargon.
```

### Chain of Thought

```
You are the Chief Engineer at state transmission utility. Write an email about the power outage.

Example:
Subject: Outage at Substation A
Body: The outage was due to a transformer failure.

Now write one for Substation B. Keep it under 50 words. Do not use jargon.

Think step-by-step: first identify the audience, then draft the core message, then review against the constraints.
```

---

*End of prompt pack — The AI Masterclass*
