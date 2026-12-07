import { WorkshopShell } from "@/components/shell/WorkshopShell"
import { getAllScenes, getWorkshopMeta, getDeckResources } from "@/lib/content/loaders"

export default function TraineesWorkshopPage() {
  const scenes = getAllScenes("trainees")
  const meta = getWorkshopMeta("trainees")
  const resources = getDeckResources("trainees")

  return <WorkshopShell deck="trainees" scenes={scenes} meta={meta} resources={resources} />
}
