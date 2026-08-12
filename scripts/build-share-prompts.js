const fs = require("fs")
const path = require("path")

const root = path.join(__dirname, "..", "content", "prompts")
const labs = path.join(__dirname, "..", "content", "labs")
const demos = path.join(__dirname, "..", "content", "demos")
const shareDir = path.join(__dirname, "..", "share")
const publicRes = path.join(__dirname, "..", "public", "resources")

function walk(dir, acc = []) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f)
    if (fs.statSync(p).isDirectory()) walk(p, acc)
    else if (f.endsWith(".json")) acc.push(p)
  }
  return acc
}

const prompts = walk(root)
  .map((p) => JSON.parse(fs.readFileSync(p, "utf8")))
  .sort((a, b) => (a.category || "").localeCompare(b.category || "") || a.id.localeCompare(b.id))

const byCat = {}
for (const p of prompts) {
  const c = p.category || "Other"
  ;(byCat[c] = byCat[c] || []).push(p)
}

const md = []
md.push("# The AI Masterclass — Complete Prompt Pack")
md.push("")
md.push("**For:** Officers attending The AI Masterclass  ")
md.push(
  "**How to use:** Copy any prompt → paste into ChatGPT / Claude / Gemini / NotebookLM → replace placeholders in [brackets] → verify before you sign or publish."
)
md.push("")
md.push("**Golden rule:** Never paste confidential / citizen personal data into free public AI tools.")
md.push("")
md.push("---")
md.push("")
md.push("## Quick reusable template")
md.push("")
md.push("```")
md.push("[ROLE]")
md.push("You are [role].")
md.push("")
md.push("[CONTEXT]")
md.push("[Only non-confidential background]")
md.push("")
md.push("[TASK]")
md.push("[What you need]")
md.push("")
md.push("[AUDIENCE]")
md.push("[Citizens / field officers / seniors / press]")
md.push("")
md.push("[TONE / LENGTH / FORMAT]")
md.push("[e.g. formal · max 150 words · bullets]")
md.push("")
md.push("[AVOID]")
md.push("- Invented numbers, legal sections, phone numbers")
md.push("- Mark unknowns as [VERIFY]")
md.push("```")
md.push("")
md.push("---")
md.push("")
md.push("## Table of contents")
md.push("")
for (const cat of Object.keys(byCat).sort()) {
  md.push(`- **${cat}** (${byCat[cat].length})`)
  for (const p of byCat[cat]) md.push(`  - [${p.id}] ${p.title}`)
}
md.push("")
md.push("---")
md.push("")

for (const cat of Object.keys(byCat).sort()) {
  md.push(`## ${cat}`)
  md.push("")
  for (const p of byCat[cat]) {
    md.push(`### ${p.id} — ${p.title}`)
    md.push("")
    md.push(`- **Tool suggestion:** ${p.toolId || "chatgpt"}`)
    md.push(`- **Type:** ${p.type || "lab"}`)
    md.push("")
    md.push("```")
    md.push(p.promptText)
    md.push("```")
    md.push("")
  }
}

const cascade = JSON.parse(fs.readFileSync(path.join(demos, "writing", "cascade.json"), "utf8"))
md.push("## Live demo — Multi-channel writing cascade")
md.push("")
md.push("Use in one ChatGPT/Claude conversation, step by step.")
md.push("")
for (const s of cascade.steps) {
  md.push(`### ${s.label}`)
  md.push("")
  md.push("```")
  md.push(s.prompt)
  md.push("```")
  md.push("")
}

const nb = JSON.parse(fs.readFileSync(path.join(labs, "notebooklm-prompts.json"), "utf8"))
md.push("## NotebookLM / document intelligence pack")
md.push("")
md.push("Upload a **public** PDF only. Then run:")
md.push("")
for (const s of nb) {
  md.push(`### ${s.label}`)
  md.push("")
  md.push("```")
  md.push(s.prompt)
  md.push("```")
  md.push("")
}

const methods = JSON.parse(fs.readFileSync(path.join(labs, "prompt-methods.json"), "utf8"))
md.push("## Prompt methods ladder (workshop lab)")
md.push("")
for (const m of methods) {
  md.push(`### ${m.step}`)
  md.push("")
  md.push("```")
  md.push(m.prompt)
  md.push("```")
  md.push("")
}

md.push("---")
md.push("")
md.push("*End of prompt pack — The AI Masterclass*")
md.push("")

fs.mkdirSync(shareDir, { recursive: true })
fs.mkdirSync(publicRes, { recursive: true })
const body = md.join("\n")
fs.writeFileSync(path.join(shareDir, "01_ALL_PROMPTS.md"), body, "utf8")
fs.writeFileSync(path.join(publicRes, "all-prompts.md"), body, "utf8")
console.log(`Wrote ${prompts.length} prompts, ${body.length} chars`)
