import { getAllLocations } from "@/entities/locations/api/queries";
import { createClient } from "@/utils/supabase/ser";
import { io } from "next/cache";

export default async function LocationsPage() {
  await io();
  const supabaseClient = await createClient();

  const locations = await getAllLocations(supabaseClient);

  console.log(locations);

  return (
    <>
      <p>locations</p>
    </>
  );
}
