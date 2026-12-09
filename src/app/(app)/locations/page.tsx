import { getAllLocations } from "@/entities/locations";
import { LocationCard } from "@/entities/locations/ui/LocationCard";
import { createClient } from "@/utils/supabase/ser";
import { io } from "next/cache";

export default async function LocationsPage() {
  await io();
  const supabaseClient = await createClient();

  const locations = await getAllLocations(supabaseClient);

  if (locations.length === 0) {
    return (
      <section className="space-y-2 p-6">
        <h1 className="text-xl font-semibold">Локації</h1>
        <p className="text-sm text-neutral-400">Локацій поки що немає.</p>
      </section>
    );
  }

  return (
    <section className="space-y-4 p-6">
      <h1 className="text-xl font-semibold">Локації</h1>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {locations.map((location) => (
          <li key={location.id}>
            <LocationCard location={location} />
          </li>
        ))}
      </ul>
    </section>
  );
}
