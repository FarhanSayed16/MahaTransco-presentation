# Drawing, Calculation & Field Verification Gate

Run this gate before submitting any AI-assisted Daily Progress Report (`DPR`), Non-Conformance Report (`NCR`), tripping brief, Excel tracker, or Guaranteed Technical Particulars (`GTP`) review to an Assistant Engineer (`AE`), Executive Engineer (`EE`), or Superintending Engineer (`SE`).

## 1. Engineering Parameters & Standards
- [ ] Every voltage (`kV`), current (`A`/`kA`), concrete grade (`MPa`), cover (`mm`), and weight (`MT`) exists in your physical source file or is tagged `[VERIFY]`
- [ ] Zero fabricated Indian Standards (`IS-456`, `IS-800`), International Electrotechnical Commission (`IEC-61850`), IEEE, or Central Electricity Authority (`CEA`) clause numbers — every cited clause was opened and read on the real PDF page
- [ ] Units are consistent across rows (no silent `kW` vs `kVA` or `MT` vs `kg` mix-ups)
- [ ] No AI-generated image was treated as a circuit diagram, Single Line Diagram (`SLD`), or rebar detail

## 2. Spreadsheets, Formulas & Code
- [ ] Totals, variances, and percentages were computed via Excel formulas (`XLOOKUP`/`SUMIFS`), Power Query, or Python — **never** prose arithmetic by an LLM
- [ ] At least **2–3 edge rows** (`#N/A`, blank cells, unit conversions, merged headers) were manually verified after applying an AI-generated formula

## 3. Site Evidence & Communications
- [ ] Contractor Daily Progress Report (`DPR`) / Joint Measurement Record (`JMR`) photos checked for EXIF timestamp, GPS metadata, and physical witness verification
- [ ] Zero switching, Permit-to-Work (`PTW`) isolation, or vendor bank/Bill of Quantities (`BOQ`) changes acted upon from WhatsApp audio/video or lookalike emails
- [ ] Any suspected spoofed certificate (`.pdf.xlsm`, external domain) or `PTW` impersonation escalated via **PAUSE -> SOURCE -> INSPECT -> SEARCH -> VERIFY -> ESCALATE**

## 4. Enterprise M365 & Fabric Hygiene
- [ ] Grounded inside MahaTransco M365 Copilot using `@file` rather than copy-pasting internal tables into consumer chat
- [ ] SharePoint/OneDrive Access Control Lists (`ACL`) verified so Copilot cannot surface restricted tender bids to unauthorized users
- [ ] Named engineer reviewed and owns the final sign-off

**Bottom line:** *Fluency is not engineering truth. Verify against the drawing, the standard, and the physical log.*
