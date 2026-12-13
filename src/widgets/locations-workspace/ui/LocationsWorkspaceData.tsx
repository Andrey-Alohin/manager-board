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
        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-1">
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
