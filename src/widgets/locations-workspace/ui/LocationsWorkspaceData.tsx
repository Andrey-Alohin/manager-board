import { getAllLocations } from "@/entities/locations";
import { createClient } from "@/utils/supabase/server";
import { LocationsWorkspace } from "./LocationsWorkspace";

export async function LocationsWorkspaceData() {
  const supabase = await createClient();
  const locations = await getAllLocations(supabase);
  return <LocationsWorkspace initialLocations={locations} />;
}
