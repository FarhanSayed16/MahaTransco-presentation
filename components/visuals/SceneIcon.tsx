"use client"

import {
  Sparkles,
  Target,
  Columns3,
  LayoutGrid,
  Boxes,
  Brain,
  Cloud,
  Binary,
  Hash,
  Ruler,
  MessageSquare,
  GitCompare,
  PenLine,
  Star,
  Thermometer,
  UserCog,
  Image,
  Mic,
  Video,
  FileSearch,
  AlertTriangle,
  Shield,
  Scale,
  ScanSearch,
  Siren,
  Images,
  MailWarning,
  ListChecks,
  BookOpen,
  Quote,
  Bot,
  MessagesSquare,
  WandSparkles,
  RefreshCw,
  FlaskConical,
  AppWindow,
  LineChart,
  Route,
  Table2,
  LayoutDashboard,
  Layers,
  Network,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"

const SCENE_ICONS: Record<string, LucideIcon> = {
  "01-opening": Sparkles,
  "02-promise": Target,
  "03-pillars": Columns3,
  "04-ai-not-app": LayoutGrid,
  "05-tools-wall": Boxes,
  "06-generative-ai": Brain,
  "07-llm-vs-slm": Cloud,
  "08-transformer-intuition": Binary,
  "09-token-lab": Hash,
  "10-context-window": Ruler,
  "11-prompt-methods": MessageSquare,
  "12-weak-vs-enterprise": GitCompare,
  "13-enterprise-builder": PenLine,
  "14-live-writing-demo": PenLine,
  "15-playground-embed": Star,
  "16-temperature-dial": Thermometer,
  "17-persona-lab": UserCog,
  "18-image": Image,
  "18a-threat-bridge": Siren,
  "18b-fake-image-how": Images,
  "19-voice": Mic,
  "20-video-shock": Video,
  "20a-threat-comms": MailWarning,
  "21-rag-explainer": FileSearch,
  "22-hallucination-clinic": AlertTriangle,
  "23-dpdp-tiers": Shield,
  "24-it-rules": Scale,
  "25-deepfake-drill": ScanSearch,
  "25a-ms-bridge": Bot,
  "25b-meet-copilot": MessagesSquare,
  "25c-copilot-prompt": WandSparkles,
  "25d-copilot-refine": RefreshCw,
  "25e-copilot-lab": FlaskConical,
  "25f-copilot-office-map": AppWindow,
  "25g-data-analysis-intro": LineChart,
  "25h-data-insight-pipeline": Route,
  "25i-excel-analytics-lab": Table2,
  "25j-findings-dashboard": LayoutDashboard,
  "25k-fabric-intro": Layers,
  "25l-fabric-architecture": Network,
  "25m-copilot-security": ShieldCheck,
  "26-officer-playbook": ListChecks,
  "27-resource-pack": BookOpen,
  "28-closing": Quote,
}

export function getSceneIcon(sceneId: string): LucideIcon {
  return SCENE_ICONS[sceneId] ?? Sparkles
}

export function SceneIcon({
  sceneId,
  size = 20,
  className = "text-accent",
}: {
  sceneId: string
  size?: number
  className?: string
}) {
  const Icon = getSceneIcon(sceneId)
  return <Icon size={size} className={className} aria-hidden />
}

export function SceneIconBadge({
  sceneId,
  size = 18,
}: {
  sceneId: string
  size?: number
}) {
  const box = Math.max(32, size + 14)
  return (
    <div
      className="rounded-xl bg-accent-soft border border-accent/25 flex items-center justify-center shrink-0 shadow-sm ring-1 ring-white/80"
      style={{ width: box, height: box }}
    >
      <SceneIcon sceneId={sceneId} size={size} />
    </div>
  )
}
