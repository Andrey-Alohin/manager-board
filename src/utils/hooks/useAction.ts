"use client";
import { ActionResult } from "@/types/app";
import { useState, useTransition } from "react";

export function useAction() {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function run(task: () => Promise<ActionResult>, onSuccess?: () => void) {
    setError(null);
    startTransition(async () => {
      const result = await task();
      if (result.error) setError(result.error);
      else onSuccess?.();
    });
  }

  return { isPending, run, error };
}
