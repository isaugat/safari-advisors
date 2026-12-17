"use client";
import type { FormState } from "@/app/actions";
import { Status, useSubmit } from "./Forms";

// Small form wrapper for admin: shows the action's message and keeps fields on error.
export default function ActionForm({
  action,
  submit,
  className = "space-y-4",
  children,
}: {
  action: (s: FormState, fd: FormData) => Promise<FormState>;
  submit: string;
  className?: string;
  children: React.ReactNode;
}) {
  const { state, pending, onSubmit } = useSubmit(action);
  return (
    <form onSubmit={onSubmit} className={className}>
      {children}
      <div className="flex flex-wrap items-center gap-3">
        <button className="btn py-2" disabled={pending}>{pending ? "Working…" : submit}</button>
        <Status state={state} />
      </div>
    </form>
  );
}
