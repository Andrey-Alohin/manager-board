import { TurnoverBoardData } from "@/widgets/turnover-board";
import { Suspense } from "react";

type Props = {
  searchParams: Promise<{ q: string; status?: string }>;
};

export default async function TurnoverPage({ searchParams }: Props) {
  return (
    <section className="space-y-4 p-2 md:p-4">
      <h1 className="text-xl font-semibold">Пошук оберту</h1>
      <Suspense
        fallback={<p className="text-sm text-neutral-400">Завантаження...</p>}
      >
        <TurnoverBoardData searchParams={searchParams} />
      </Suspense>
    </section>
  );
}
