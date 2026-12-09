import { getAllLocations } from "@/entities/locations";
import { createClient } from "@/utils/supabase/ser";
import { LocationsWorkspace } from "@/widgets/locations-workspace/ui/LocationsWorkspace";
import { io } from "next/cache";

export default async function LocationsPage() {
  await io();
  const supabaseClient = await createClient();

  const locations = await getAllLocations(supabaseClient);

  return (
    <section className="space-y-4 p-6">
      <h1 className="text-xl font-semibold">Локації</h1>
      <LocationsWorkspace initialLocations={locations} />
    </section>
  );
}
