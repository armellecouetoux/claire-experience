import { getArchive } from "@/lib/archive";
import Experience from "@/components/Experience";

export default function Page() {
  const items = getArchive();
  return <Experience archiveItems={items} />;
}
