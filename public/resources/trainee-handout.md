# AI Masterclass — Young Engineers  
## Trainee Handout — Engineer-Grade GenAI

**Workshop:** Beyond ChatGPT — MAHATRANSCO civil & electrical trainees (~24)  
**Use this as:** pocket reference after the session (same file shared in `/share`)

---

## 1. What you already know vs what this session adds

You know how to open ChatGPT and get a draft. This workshop does **not** repeat that. You leave with:

1. **Classify** utility data before every paste — SCADA, unreleased outages, bid sheets, and PII stay off free AI.  
2. **Prompt** like an engineer — role, bay/feeder, source drawing or circular, limits, format.  
3. **Verify** every number and safety line against OLMS, drawings, and manuals — fluent ≠ true.  
4. **RAG** public/manual PDFs with page cites — not mega-paste of full specs.  
5. **Stack fluency** — Copilot in M365, Excel analytics, Fabric/Power BI when IT enables.  
6. **Deepfake hygiene** — pause before gang WhatsApp forwards; label synthetic media.

**Closing line:** Draft fast. Check drawings slow. Verification + stack fluency is your edge.

---

## 2. Which tool for which job (and data class)

| If you need… | Open (after classifying data) |
|---|---|
| Site diary, BOQ language, rewrite, EN/MR/HI notice | ChatGPT, Claude, or **Copilot** (licensed) |
| Standards / circulars with links | Perplexity |
| Long **public** manual — cited answers | NotebookLM / RAG upload |
| Mail, MoM, Word report draft | **Copilot** in Outlook / Word |
| Feeder / outage table question, chart | **Excel + Copilot** (sanitised or IT-approved export) |
| Division KPI dashboard | **Power BI** / **Fabric** (governed datasets) |
| Training concept image | Gemini / approved image tool — **label** |
| Synthetic voice/video for training | Approved tool — **disclose AI** |

**Never** route live SCADA, protection dumps, embargoed outage lists, or tender evaluation into consumer chat.

---

## 3. Never-upload list (free / public AI)

Treat free AI like shouting across a public road.

Do **not** paste or upload:

- SCADA / real-time grid exports or protection snapshots  
- Unpublished outage schedules or internal loading studies  
- Tender evaluation / pre-award bid comparison  
- Aadhaar, bank KYC packs, employee ID bundles  
- Citizen name + address + phone + ID together  
- Confidential “for official use only” investigation files  

**30-second test:** Would I accept this exact text on a public website tomorrow? **No** → wrong tool or tier.

### Data tiers (DPDP + grid discipline)

| Tier | Examples | Tool path |
|---|---|---|
| Public | Press notes, gazetted circulars | Consumer AI OK |
| Internal | Draft memos, sanitised diaries | Enterprise Copilot / IT path |
| Confidential | Grid security, citizen PII | On-prem / approved only |
| Classified | Restricted ops | No internet-connected AI |

---

## 4. Engineer-grade prompt pattern

```
Role: You assist a MAHATRANSCO trainee engineer drafting desk-ready text.

Context: [Sanitised only — bay, feeder, date window; redact names/IDs]

Task: [Site diary / outage advisory / BOQ clarification / toolbox talk]

Source: [Paste excerpt OR "use only text below" — no inventing OLMS data]

Audience: [SE / AE / contractor / citizens]

Tone: Clear, formal, practical

Format: [Table / bullets / WhatsApp <40 words / formal letter]

Rules:
- Do not invent kV, ampacity, lengths, quantities, helplines, or clause numbers
- Mark gaps [VERIFY]
- No SCADA or restricted grid data in this chat
```

**Iterate in-thread:** polish → Marathi/Hindi → WhatsApp length.

---

## 5. Ready prompts (sanitised examples only)

### A. Planned outage advisory

```
Draft a citizen-facing planned maintenance advisory (max 120 words).
Use [VERIFY] for dates, areas, and helpline — invent nothing.
End: rely only on official MAHATRANSCO channels.
```

### B. Site diary → AE summary

```
Turn these sanitised field notes into a site-diary summary for the AE.
Headings: Work done / Delays / Safety / Tomorrow.
Max 220 words; mark missing quantities [VERIFY].
```

### C. BOQ / drawing ambiguity mail

```
Draft a formal mail to contractor asking clarification on Item [X] vs drawing sheet [Y].
Tone: professional, not accusatory. No invented specs — quote only pasted lines.
```

### D. Excel (dummy or approved export only)

```
From the table provided, rank feeders by outage hours in March.
Show top 3 and one actionable line for the weekly huddle. Do not invent rows.
```

### E. Weak vs strong

Weak: `Write about the outage.`

Strong: full pattern in section 4.

---

## 6. RAG habit (manuals & public PDFs)

1. Upload **only** IT-cleared or public documents.  
2. Ask for answers **with section or page references**.  
3. Open the cited page — you sign the technical interpretation.  
4. Full 200-page spec? **RAG**, not one chat paste.

---

## 7. Engineer Desk Playbook (daily)

1. **Tool** — consumer vs Copilot vs Excel vs Fabric/Power BI  
2. **Classify** paste before opening any AI  
3. **Prompt** — role, task, site context, source, limits, format  
4. **Numbers** — Ask → Clean → Chart → Verify  
5. **Media** — label synthetics; deepfake drill before forward  
6. **Save** good prompts; **escalate** doubts to SE / IT  

---

## 8. Deepfake drill (site WhatsApp)

**PAUSE → SOURCE → INSPECT → SEARCH → VERIFY → ESCALATE**

Urgent emotional forwards are a tactic. Confirm on saved control-room / SE numbers — not by replying in the suspicious thread.

---

## 9. Workplace stack (when IT enables)

- **Copilot** — Word / Outlook / Excel drafts inside tenant permissions  
- **Excel + Copilot** — table questions on approved exports  
- **Fabric + Power BI** — governed datasets → dashboards → Copilot on trusted data  
Same classify · prompt · verify — M365 is not a bypass for the never-upload list.

---

## 10. Workshop links

- Trainee deck: `/trainees`  
- Prompt playground: `/playground`  
- Checklists: Resource Pack slide (scene 27)

*Training materials only. Follow MAHATRANSCO IT, DPDP, and grid security rules at work.*