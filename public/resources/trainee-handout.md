# MahaTransco Graduate Engineers (Civil & Electrical)
## Field AI Operating System & Prompt Reference

**Audience:** Newly inducted Civil & Electrical Engineering Trainees joining MahaTransco projects  
**Stack:** Microsoft 365 Copilot · Excel + Power Query · Microsoft Fabric + Power BI · NotebookLM · Claude / ChatGPT

---

## 1. The 3-Gate Engineering Workflow

1. **Classify Data** — Separate **Public codes** (Indian Standards `IS`, International Electrotechnical Commission `IEC`, Central Electricity Authority `CEA`, published Notice Inviting Tender `NIT`) from **Internal drafts** (sanitised Daily Progress Reports `DPR` -> M365 Copilot), **Confidential data** (unpublished Bill of Quantities `BOQ` rates / worker personal data), and **Critical Information Infrastructure (`CII`)** (Single Line Diagrams `SLD`, protection relay settings, `SCADA` telemetry — never paste into public AI).
2. **Structure Context** — Lock Role, Asset/Voltage Scope, Source Document, SI Units (`kV`, `MPa`, `mm`, `MT`), and `[VERIFY]` gap tags.
3. **Verify Physics & Drawings** — Cross-check every rating, formula, and clause citation against the Single Line Diagram (`SLD`), structural drawing, or IS/IEC/OEM PDF before Assistant Engineer (`AE`) / Executive Engineer (`EE`) review.

> **Standard to carry forward:** *AI drafts at the speed of chat. Engineering credibility lives in what you verify before you sign.*

---

## 2. Engine Routing Matrix

| Engineering Task | Right Engine | Red Line |
|---|---|---|
| Daily Progress Reports (DPR), Cube Non-Conformance Reports (NCR), Requests for Information (RFI), Permit-to-Work (PTW) notes | **M365 Copilot (Word/Outlook)** or Claude/ChatGPT (sanitised) | Never paste live SCADA telemetry or unpublished L1/L2 Bill of Quantities (BOQ) unit prices |
| 200-page Indian Standards (IS), IEC, CEA, OEM, or public Tender (NIT) PDFs | **NotebookLM** (with page + clause citations) | Upload **public / approved** PDFs only; open the cited PDF page |
| Dirty contractor Excel cleanup & BOQ variance | **Excel Copilot** + `XLOOKUP`/`SUMIFS` + Power Query / Python | Never ask prose AI to sum 100 rows mentally; check 2 edge rows |
| Teams snag calls -> Category-A/B punch-list | **Copilot in Teams** | Tag vague commitments as `[OWNER / DATE VERIFY]` |
| Cross-circle package KPIs & ERP/asset scale | **Microsoft Fabric (OneLake) + Power BI** | Clean site sheets upstream; obey workspace Access Control Lists (ACL) |
| PPE / Lockout-Tagout (LOTO) safety visuals | **Gemini** | Never use image AI to generate SLDs, rebar schedules, or CAD |

---

## 3. Master Engineering System Rules (Paste Into Custom Instructions)

```text
Act as a senior technical assistant to a MahaTransco Project Engineer (Civil/Electrical).
- Enforce exact SI units (kV, MPa, mm, ohm, MT) only where present in source inputs.
- Never invent feeder IDs, relay settings, CT ratios, concrete grades, or IS/IEC clause numbers.
- Separate verified observations from gaps marked explicitly as [VERIFY].
- Keep outputs crisp, tabular where appropriate, and ready for Assistant Engineer (AE) / Executive Engineer (EE) review.
```

---

## 4. Dual-Track Starter Templates

### Civil Track — Foundation DPR & M25 Cube NCR Hold
```text
Act as a Civil Graduate Engineer preparing a Daily Progress Report (DPR) and Non-Conformance Report (NCR) quality hold note for the AE (Civil).
Input log: [paste sanitised tower locations, concrete volumes, delays, safety snags]
Output:
1. Table: Asset/Location | Work Done | Grade & Qty | Blocker | Action Owner
2. Short NCR hold note if slump or 7/14/28-day cube margin is below specification.
Rules: Do not invent Indian Standard (IS-456) clause numbers or MPa readings. Tag missing batch IDs as [VERIFY].
```

### Electrical Track — 220 kV Tripping & Pre-Charging Checks
```text
Act as an Electrical Graduate Trainee preparing a preliminary tripping brief for the Shift Engineer / AE (Testing).
Input log: [paste sanitised sequence of events, relay flags, patrol notes]
Output:
1. Timeline table: Timestamp (IST) | Equipment/Bay | Observation | Source
2. Five immediate relay & field verification checks before re-charging clearance.
Rules: Do NOT paste live SCADA IPs or restricted relay setting files. Mark missing values as [VERIFY].
```

### Data & Excel Track — Deterministic Formula Prompt
```text
I have 'BOQ_Master' (Item_Code, Description, Sanctioned_Qty, Unit) and 'DPR_Log' (Date, Package, Item_Code, Executed_Qty).
Write exact SUMIFS and XLOOKUP formulas to calculate Executed_Qty, % Completion, and Variance wrapped in IFERROR.
Highlight unit mismatches or >100% over-execution, and name 2 edge rows I must manually audit.
```

---

## 5. Operational Fraud & PTW Defense (6-Step SOP)

**PAUSE → SOURCE → INSPECT → SEARCH → VERIFY → ESCALATE**

- **Never** execute switching, bay isolation, or Permit-to-Work (PTW) overrides based on a WhatsApp voice note or video.
- **Never** certify Joint Measurement Record (JMR) billing from a forwarded site photo without EXIF timestamp, GPS metadata, and witness proof.
- **Verify out-of-band** by calling the Control Room, State Load Despatch Centre (SLDC), Assistant Engineer (AE), or official ERP — never reply on the suspicious thread.

---

## 6. Engineering & Utility Full-Form Glossary

| Short Form | Full Form | Meaning on MahaTransco Projects |
|---|---|---|
| **IS / IEC** | Indian Standards (BIS) / International Electrotechnical Commission | Public engineering design & testing codes (e.g., IS-456 concrete, IEC-61850 substation automation) |
| **CEA** | Central Electricity Authority | National technical & cyber-security standards regulator for the power grid |
| **CII** | Critical Information Infrastructure | Protected grid/substation systems (under NCIIPC / CEA rules) — strictly off public AI |
| **SCADA** | Supervisory Control and Data Acquisition | Live real-time substation & grid control telemetry |
| **SLDC** | State Load Despatch Centre | Real-time grid operations & switching coordination authority |
| **SLD** | Single Line Diagram | Electrical schematic of substation bays, buses, transformers & protection |
| **BOQ** | Bill of Quantities | Tender schedule listing work items, design quantities & unit rates |
| **NIT** | Notice Inviting Tender | Public tender invitation & technical/commercial bid conditions |
| **GTP** | Guaranteed Technical Particulars | Vendor's committed equipment specs checked against NIT requirements |
| **DPR / JMR** | Daily Progress Report / Joint Measurement Record | Daily site progress log & jointly verified contractor billing measurement |
| **NCR / RFI** | Non-Conformance Report / Request for Information | Quality defect hold notice / formal technical or contractual clarification |
| **PTW / LOTO** | Permit-to-Work / Lockout-Tagout | Mandatory isolation clearance & physical safety lock before bay maintenance |
| **BDV / DGA** | Breakdown Voltage / Dissolved Gas Analysis | Key transformer insulating oil dielectric & fault-gas diagnostic tests |
| **DPDP / SGI** | Digital Personal Data Protection (Act 2023) / Synthetically Generated Information | Privacy law for personal data / IT Rules labelling requirement for AI media |

---

## 7. Direct Links
- Interactive Engineering Deck: `/trainees`
- Civil & Electrical Prompt Library: `/playground?deck=trainees`
- CII Never-Upload Matrix: `/viewer?file=/resources/never-upload-engineers.md`
- Drawing & Spec Verification Gate: `/viewer?file=/resources/verification-engineers.md`
