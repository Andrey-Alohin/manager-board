import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  classname?: string;
}

export function Input({ className, ...props }: InputProps) {
  return (
    <>
      <input
        {...props}
        className={`rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm outline-none focus:border-neutral-500 ${className && className}`}
      />
    </>
  );
}
