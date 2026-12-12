import { LocationsWorkspaceData } from "@/widgets/locations-workspace/ui/LocationsWorkspaceData";
import { Suspense } from "react";

export default function LocationsPage() {
  return (
    <section className="space-y-4 p-6">
      <h1 className="text-xl font-semibold">Локації</h1>
      <Suspense fallback={<p>Завантажуємо дані...</p>}>
        <LocationsWorkspaceData />
      </Suspense>
    </section>
  );
}
