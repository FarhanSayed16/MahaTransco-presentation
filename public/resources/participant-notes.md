# The AI Masterclass — Participant Notes (Share Pack)

**What this is:** Ready-to-share handout for officers after / during The AI Masterclass.  
**How to share with Sir:** Send the whole `share/` folder (or these two files + the prompt pack).  
**Format:** Markdown — open in any editor, WhatsApp/email as files, or paste into Google Docs / Word.

---

## 1. What you will leave with

1. **Which AI tool** to open for writing, research, documents, image, video.  
2. **What never** to paste into free public AI.  
3. **How to ask** (Role · Context · Task · Audience · Tone · Length · Format · Avoid).  
4. **How to verify** before you rely — including deepfake forwards.

**Closing line:** AI will not replace officers. Officers who understand AI will outperform those who don't.

---

## 2. Tool cheat sheet

| Job | Open |
|---|---|
| Draft / rewrite / multi-channel | ChatGPT or Claude |
| Draft + image | Gemini |
| Research with links | Perplexity |
| Long public PDFs + page citations | NotebookLM |
| Slides from a summary | Gamma |
| Image concepts | Gemini / Midjourney / ChatGPT Images |
| Short video / avatar | Runway / HeyGen (**disclose** AI presenter) |
| Voice (approved scripts only) | ElevenLabs |

---

## 3. Never upload to free / public AI

Treat free tools like an **open phone line**.

Do **not** paste / upload:
- Confidential / FOUO government files  
- Aadhaar or any citizen ID numbers  
- FIR content, investigation records, evidence  
- Cabinet / pre-decisional drafts  
- Unpublished financials or budgets  
- Medical records  
- Citizen name + address + phone + ID combinations  
- Tender evaluation / bid files before award  

**Habit question:**  
> Would I be comfortable if this exact text appeared on a public website tomorrow?  
If **no** → do not paste into a free tool.

### Data tiers (quick)

| Tier | Examples | Environment |
|---|---|---|
| 1 Public | Press notes, gazetted circulars | Consumer AI OK |
| 2 Internal | Drafts, memos | Enterprise AI + no-training clause |
| 3 Confidential | PII, tender evals, unpublished financials | On-prem / local SLM |
| 4 Classified | Cabinet / security | Air-gapped only |

---

## 4. Prompt template (use every day)

```
[ROLE]
You are [e.g. PIO / Executive Assistant to Chief Engineer].

[CONTEXT]
[Only non-confidential background. Redact names/IDs.]

[TASK]
[What you need drafted or analysed.]

[AUDIENCE]
[Citizens / field officers / senior management / press]

[TONE]
[Formal / calm / plain-language]

[LENGTH]
[e.g. max 150 words / one page]

[FORMAT]
[Bullets / letter / WhatsApp / table]

[AVOID]
- Invented numbers, legal sections, phone numbers, feeder names
- Mark unknowns as [VERIFY]
```

Then **iterate:** translate → shorten → reformat for WhatsApp / social.

---

## 5. Multi-channel writing (demo pattern)

One notice → four audiences in minutes (same chat):

1. English circular  
2. Marathi  
3. Hindi  
4. WhatsApp (&lt;40 words)  
5. Social post (&lt;280 characters)

Judgment stays with the officer. Retyping dies.

*(Full prompts are in `01_ALL_PROMPTS.md`.)*

---

## 6. Document intelligence (NotebookLM)

Upload a **public** policy PDF only. Then ask:

1. Summarize in 5 bullets for a senior officer  
2. List every deadline/date with **page number**  
3. 8 field-officer FAQs with short answers  
4. One-page formal briefing note  

Citations speed verification — they do **not** replace judgment.

---

## 7. Hallucination & verification

- Fluent is not the same as true.  
- Never treat AI-stated facts, numbers, dates, or legal citations as final until checked.  
- Mark gaps as `[VERIFY]`.  
- AI drafts. **The officer remains accountable.**

### Verification loop
**Draft → Verify against a source → Sign**

---

## 8. Synthetic media & deepfakes (SGI)

- Label AI-generated images / voice / video in official communications where required.  
- IT Rules (SGI): platforms must keep persistent labels; worst intimate deepfake content has faster takedown duties.  
- Do **not** clone real officers without authority.

### Deepfake 6-step (viral forward)

1. **PAUSE** — urgency is often a trap  
2. **SOURCE** — official channel?  
3. **INSPECT** — lip-sync, glitches, odd audio  
4. **SEARCH** — reverse lookup + official posts  
5. **VERIFY** — second official path (control room / PIO)  
6. **ESCALATE** — IT / cyber cell; do not amplify first  

---

## 9. Officer daily playbook (OS)

1. Choose the **right tool** for the job  
2. Choose the **right environment** for the data tier  
3. Use the **enterprise prompt template**  
4. For long files → **NotebookLM / RAG** (public only)  
5. **Verify** facts; label synthetic media  
6. **Save** best prompts and personas for reuse  

---

## 10. Likely Q&A (short answers)

| Question | Short answer |
|---|---|
| Can I put AI text in an official file as-is? | No — first draft only; same review & sign-off. |
| What happens to data in free tools? | May be used to improve models — never put confidential / citizen PII. |
| Will this replace translation / design / IT cells? | No — removes first-draft delay; humans still finalise. |
| How do we know it isn’t making things up? | You don’t by default — verify; NotebookLM cites pages. |
| Who is accountable for errors? | The same officer who would be without AI. |

*(Full Q&A bank: see workshop `content/notes/qna.md` for presenters.)*

---

## 11. Files in this share pack

| File | What Sir / participants get |
|---|---|
| `01_ALL_PROMPTS.md` | **Every workshop prompt in one document** |
| `02_PARTICIPANT_NOTES.md` | **This handout** — concepts, rules, checklists |
| `03_QUICK_CHEAT_SHEET.md` | One-page memory card |
| `04_NEVER_UPLOAD.md` | Privacy checklist |
| `05_VERIFICATION.md` | Publish / deepfake checklist |

Also available inside the live website:
- `/playground` — interactive prompt library  
- Resource pack scene — cheat sheet, Officer OS, verification  

---

## 12. How to share with Sir (recommended)

1. Zip the `share/` folder → WhatsApp / email / Drive.  
2. Or open each `.md` in Word / Google Docs → Export PDF if he prefers PDF.  
3. Tell him:  
   - **Prompts** = `01_ALL_PROMPTS.md`  
   - **Notes for officers** = `02_PARTICIPANT_NOTES.md` (+ quick sheets 03–05)

---

*The AI Masterclass — Participant Notes*
