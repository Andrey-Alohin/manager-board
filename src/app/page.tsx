import { createClient } from "@/utils/supabase/server";
import { Suspense } from "react";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main className="p-6">
      <Suspense fallback={<p>Loading ...</p>}>
        <p>Ви увійшли як: {user?.email}</p>
      </Suspense>
    </main>
  );
}
