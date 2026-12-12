import { getActiveLocations } from "@/entities/locations/api/queries";
import { LocationCard } from "@/entities/locations/ui/LocationCard";
import { createClient } from "@/utils/supabase/server";
import { io } from "next/cache";

export default async function TurnoverPage() {
  await io();
  const supabase = await createClient();
  const data = await getActiveLocations(supabase);
  return (
    <section className="space-y-4 p-6">
      <h1 className="text-xl font-semibold">Пошук оберту</h1>
      <LocationCard location={data[0]} />
    </section>
  );
}
