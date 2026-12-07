const fs = require("fs")
const path = require("path")
const dir = path.join(__dirname, "../content/decks/trainees/scenes")

const copy = {
  "01-opening": {
    title: "Welcome",
    headline: "Beyond ChatGPT - Work AI for Engineers",
    body: "You already use chatbots. Today: safe data rules, better prompts, and check every number before you sign.",
    bullets: ["Safe data first", "Clear work prompts", "Check numbers on drawings"],
  },
  "02-promise": {
    title: "What You Will Learn",
    headline: "What You Will Learn Today",
    body: "Skills for real office and site work - not a ChatGPT basics class.",
    bullets: ["Strong work prompts", "Check AI answers", "Copilot, Excel, and Fabric basics"],
  },
  "03-pillars": {
    title: "Three Habits",
    headline: "Three Simple Habits",
    body: "Remember these three words every time you open AI.",
    bullets: [
      "Classify - is this data safe to paste?",
      "Prompt - say role, task, and format",
      "Verify - check numbers before you send",
    ],
  },
  "04-ai-not-app": {
    title: "Pick the Right Tool",
    headline: "Pick the Right Tool",
    body: "One chat app cannot do every job. Match the tool to the work.",
    bullets: ["Writing - ChatGPT, Claude, Copilot", "Long PDFs - NotebookLM", "Charts - Excel / Power BI"],
  },
  "05-tools-wall": {
    title: "Tools Map",
    headline: "Quick Tools Map",
    body: "Tap a tool. See when to use it - and when to avoid it.",
    bullets: ["Use for drafts and research", "Avoid secret or live grid data", "Ask IT if you are unsure"],
  },
  "06-generative-ai": {
    title: "Optional: How GenAI Works",
    headline: "Optional: How GenAI Works",
    body: "AI guesses the next words. It is not your live grid system.",
    bullets: ["You ask - it drafts", "It can sound sure and still be wrong", "You must check the answer"],
  },
  "07-llm-vs-slm": {
    title: "Cloud vs Local AI",
    headline: "Cloud AI vs Local AI",
    body: "This is a data choice. Where does your text go?",
    bullets: [
      "Public text - cloud AI is often OK",
      "Internal drafts - use office AI if allowed",
      "Secret data - never paste in free tools",
    ],
  },
  "08-transformer-intuition": {
    title: "Optional: Why AI Sounds Sure",
    headline: "Optional: Why AI Sounds Sure",
    body: "Smooth writing does not mean correct engineering facts.",
    bullets: ["Good English is not proof", "Check dates, sizes, and names", "Trust drawings and official records"],
  },
  "09-token-lab": {
    title: "Token Lab",
    headline: "Why Long Pastes Fail",
    body: "AI reads small pieces of text. Long files get cut. Hindi and Marathi often use more space.",
    bullets: ["Try a short English line", "Try the same in Marathi", "Big PDF? Use NotebookLM, not full paste"],
  },
  "10-context-window": {
    title: "Chat Limit",
    headline: "One Chat Has a Limit",
    body: "When the chat gets too long, early details can drop.",
    bullets: ["Keep chats focused", "Start a new chat for a new job", "Use RAG for long manuals"],
  },
  "11-prompt-methods": {
    title: "Better Prompts",
    headline: "Five Ways to Write Better Prompts",
    body: "Add role, example, rules, and format. Quality goes up.",
    bullets: ["Say who you are", "Give a short example", "Set length and rules"],
  },
  "12-weak-vs-enterprise": {
    title: "Weak vs Strong",
    headline: "Weak Prompt vs Strong Prompt",
    body: "Same AI. Better structure. Better draft.",
    bullets: ["Weak: Write about the outage", "Strong: role + task + rules + format", "You edit - then you sign"],
  },
  "13-enterprise-builder": {
    title: "Prompt Builder",
    headline: "Build a Work Prompt",
    body: "Fill five boxes. Copy. Open your approved AI tool. Then check the facts.",
    bullets: ["Role - Context - Task", "Rules - Format", "Check against your source"],
  },
  "14-live-writing-demo": {
    title: "Live Writing",
    headline: "One Notice, Four Versions",
    body: "Start with one English notice. Make Marathi, Hindi, WhatsApp, and social versions fast.",
    bullets: ["Keep the same facts", "Change only the format", "You still approve the final text"],
  },
  "15-playground-embed": {
    title: "Prompt Kit",
    headline: "Ready Prompts for Your Desk",
    body: "Copy starter prompts for diaries, mails, and notes. Use only approved tools.",
    bullets: ["Site diary", "Mail follow-up", "Safety reminder"],
  },
  "16-temperature-dial": {
    title: "Temperature",
    headline: "How Creative Should AI Be?",
    body: "For official drafts, keep creativity low. Keep facts steady.",
    bullets: ["Low - notices and reports", "Medium - ideas and outlines", "High - not for numbers or safety"],
  },
  "17-persona-lab": {
    title: "AI Persona",
    headline: "Set Your Default AI Rules",
    body: "Save one set of rules: clear tone, mark unknowns, never invent sizes.",
    bullets: ["Paste rules once", "Keep temperature low", "Reuse every day"],
  },
  "18-image": {
    title: "AI Images",
    headline: "Is This Photo Real?",
    body: "AI can make a site photo look real in seconds. Fine for training. Not for as-built proof.",
    bullets: ["Ask: would you stamp this?", "No real faces in demos", "Always check the source"],
  },
  "18a-threat-bridge": {
    title: "Help or Hoax",
    headline: "Same Tools. Help or Hoax.",
    body: "The same apps that draft your report can also fake a forward.",
    bullets: ["Useful for training clips", "Dangerous on WhatsApp forwards", "Pause before you share"],
  },
  "18b-fake-image-how": {
    title: "Fake Photo Steps",
    headline: "How a Fake Photo Is Made",
    body: "A short prompt can create a convincing field picture. Learn the red flags.",
    bullets: ["Looks real, no real proof", "Training watermark on demos", "Do not use as site evidence"],
  },
  "19-voice": {
    title: "AI Voice",
    headline: "AI Voice - Label It",
    body: "Fast local-language audio for training. Always say it is AI-made.",
    bullets: ["Short safety script", "Label before you play", "No fake supervisor voice"],
  },
  "20-video-shock": {
    title: "AI Video",
    headline: "Photo to Talking Video",
    body: "One photo plus a short script can make a face talk. Demo only. Then talk about WhatsApp risk.",
    bullets: ["Useful for training", "Easy to misuse", "Verify before you trust"],
  },
  "20a-threat-comms": {
    title: "Fake Messages",
    headline: "How Fake Messages Spread",
    body: "Pressure plus forward equals risk. Check the sender and the channel.",
    bullets: ["Urgent tone is a warning", "Match official contacts", "Training samples only"],
  },
  "21-rag-explainer": {
    title: "RAG",
    headline: "Search Your File, Then Answer",
    body: "Upload a public manual. Ask questions. Get answers with page numbers. Then open the page.",
    bullets: ["Public PDFs only", "Ask for page cites", "You still check the page"],
  },
  "22-hallucination-clinic": {
    title: "Wrong but Smooth",
    headline: "When AI Sounds Right but Is Wrong",
    body: "AI can write smooth text with wrong sizes, dates, or clause numbers. You check before you sign.",
    bullets: ["Check every number", "No source = higher risk", "You own the final draft"],
  },
  "23-dpdp-tiers": {
    title: "Data Levels",
    headline: "Check Data Level First",
    body: "Sort the data. Then pick the tool. Free AI is like an open street.",
    bullets: ["Public - usually OK", "Internal - office AI only", "Secret - do not paste"],
  },
  "24-it-rules": {
    title: "AI Media Rules",
    headline: "Rules for AI Photos and Video",
    body: "If you make AI media, label it. Do not spread unchecked clips.",
    bullets: ["Keep the AI label", "Do not forward unknowns", "Escalate if it looks harmful"],
  },
  "25-deepfake-drill": {
    title: "Deepfake Drill",
    headline: "Six Steps Before You Forward",
    body: "Use this when a clip or voice note feels wrong.",
    bullets: ["Pause - check source", "Inspect - search - verify", "Escalate if needed"],
  },
  "25a-ms-bridge": {
    title: "Work AI Bridge",
    headline: "From ChatGPT to Work Copilot",
    body: "Home chat is for practice on safe text. At work, Copilot and Fabric follow office rules.",
    bullets: ["Home chat - practice only", "Copilot - inside Office apps", "Same habits: classify, prompt, verify"],
  },
  "25b-meet-copilot": {
    title: "Meet Copilot",
    headline: "Meet Microsoft Copilot",
    body: "Copilot drafts inside Word, Outlook, Excel, and Teams when your licence allows it.",
    bullets: ["Works in Office apps", "Needs IT access", "You still check the draft"],
  },
  "25c-copilot-prompt": {
    title: "Copilot Prompt",
    headline: "Simple Copilot Prompt Pattern",
    body: "Use Role, Task, Source, Rules, and Format. Same idea as a strong ChatGPT prompt.",
    bullets: ["Who you are", "What you need", "What not to invent"],
  },
  "25d-copilot-refine": {
    title: "Refine and Check",
    headline: "Improve the Draft - Then Check",
    body: "Ask follow-up questions. Then check numbers on your source sheet or drawing.",
    bullets: ["Iterate in the same chat", "Check key numbers", "You stay responsible"],
  },
  "25e-copilot-lab": {
    title: "Copilot Lab",
    headline: "Lab: Improve a Work Prompt",
    body: "Copy the sample. Open Copilot or ChatGPT. Use training text only.",
    bullets: ["Copy sample prompt", "Open the tool", "Safe sample data only"],
  },
  "25f-copilot-office-map": {
    title: "Copilot Map",
    headline: "Copilot Across Office Apps",
    body: "Click each app. See what helps - and what to avoid.",
    bullets: ["Word and Outlook drafts", "Excel questions", "Teams meeting notes"],
  },
  "25g-data-analysis-intro": {
    title: "Data First",
    headline: "Tables First - Words Second",
    body: "Numbers drive engineering decisions. Clean the table. Then ask AI to help explain.",
    bullets: ["Clean the sheet", "Make a simple chart", "Check totals by hand"],
  },
  "25h-data-insight-pipeline": {
    title: "Data Pipeline",
    headline: "Ask - Clean - Chart - Verify",
    body: "A simple four-step habit for Excel today and dashboards later.",
    bullets: ["Ask a clear question", "Clean bad rows", "Chart - then verify"],
  },
  "25i-excel-analytics-lab": {
    title: "Excel Lab",
    headline: "Excel Lab: Sample Outage Table",
    body: "Pick a question. See the chart. Copy a prompt for Excel Copilot. Training data only.",
    bullets: ["Click a question", "Read the chart", "Copy the Excel prompt"],
  },
  "25j-findings-dashboard": {
    title: "Findings to KPI",
    headline: "From Finding to KPI",
    body: "Turn one insight into a number leaders can track on a dashboard.",
    bullets: ["State the finding", "Show the proof", "Name the next action"],
  },
  "25k-fabric-intro": {
    title: "What Is Fabric",
    headline: "What Is Microsoft Fabric?",
    body: "Excel is for desk samples. Fabric is for trusted shared company data.",
    bullets: ["Excel - quick samples", "Fabric - shared trusted data", "Power BI - leader charts"],
  },
  "25l-fabric-architecture": {
    title: "Fabric Map",
    headline: "How Fabric Fits Together",
    body: "Trusted data in. Clean tables. Dashboards out. Then ask in plain words.",
    bullets: ["OneLake stores data", "Pipelines refresh it", "Power BI + Copilot show it"],
  },
  "25m-copilot-security": {
    title: "Copilot Security",
    headline: "Copilot and Security",
    body: "Office Copilot still follows permissions. Do not paste secret data into free chat.",
    bullets: ["Permissions still apply", "Never-upload list stays", "Ask IT when unsure"],
  },
  "26-officer-playbook": {
    title: "Engineer Playbook",
    headline: "Engineer Desk Playbook",
    body: "Your daily loop in six short steps.",
    bullets: [
      "1. Pick the right tool",
      "2. Check data level before paste",
      "3. Use a clear prompt pattern",
      "4. Ask - Clean - Chart - Verify",
      "5. Check facts and label AI media",
      "6. Save good prompts - escalate doubts",
    ],
  },
  "27-resource-pack": {
    title: "Toolkit",
    headline: "Your Take-Home Toolkit",
    body: "Scan the QR. Open the handout. Keep the never-upload list handy.",
    bullets: ["Trainee handout", "Prompt playground", "Safety checklists"],
  },
  "28-closing": {
    title: "Closing",
    headline: "Check Fast. Sign Slow.",
    body: "AI helps you draft. Your judgment keeps people and the grid safe.",
    quote: "Draft fast. Check the drawing. Then sign.",
  },
}

function stripEm(s) {
  return String(s)
    .replace(/[\u2014\u2013]/g, "-")
    .replace(/\s+/g, " ")
    .trim()
}

let n = 0
for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".json"))) {
  const fp = path.join(dir, file)
  const j = JSON.parse(fs.readFileSync(fp, "utf8"))
  const c = copy[j.id]
  if (!c) {
    console.log("MISSING", j.id)
    continue
  }
  j.title = c.title
  j.content.headline = stripEm(c.headline)
  j.content.body = stripEm(c.body)
  if (c.bullets) j.content.bullets = c.bullets.map(stripEm)
  else delete j.content.bullets
  if (c.quote) j.content.quote = stripEm(c.quote)
  else if (j.id !== "28-closing") delete j.content.quote
  fs.writeFileSync(fp, JSON.stringify(j, null, 2) + "\n")
  n++
}
console.log("rewrote", n, "scenes")
