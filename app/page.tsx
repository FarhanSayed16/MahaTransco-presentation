import { WorkshopShell } from "@/components/shell/WorkshopShell"
import { getAllScenes, getWorkshopMeta, getDeckResources } from "@/lib/content/loaders"

export default function OfficersWorkshopPage() {
  const scenes = getAllScenes("officers")
  const meta = getWorkshopMeta("officers")
  const resources = getDeckResources("officers")

  return <WorkshopShell deck="officers" scenes={scenes} meta={meta} resources={resources} />
}
