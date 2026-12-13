import { getAllLocations } from "@/entities/locations";
import { createClient } from "@/utils/supabase/server";
import { CreateLocationForm } from "@/features/location-create";
import { LocationItem } from "../LocationItem";

export async function LocationsWorkspaceData() {
  const supabase = await createClient();
  const locations = await getAllLocations(supabase);
  return (
    <div className="space-y-6">
      <CreateLocationForm />

      {locations.length === 0 ? (
        <p className="text-sm text-neutral-400">Локацій поки що немає.</p>
      ) : (
        <ul className="grid gap-2 grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3">
          {locations.map((location) => (
            <li key={location.id}>
              <LocationItem location={location} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
