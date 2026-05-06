import { MainPlayground } from "@/components/design-workshop/main-playground";
import { WorkshopShell } from "@/components/design-workshop/workshop-shell";

/**
 * Single app surface — add routes only when you graduate past this workshop view.
 * Layout chrome + content are split so you can iterate on structure vs. marketing copy separately.
 */
export default function Home() {
  return (
    <WorkshopShell>
      <MainPlayground />
    </WorkshopShell>
  );
}
