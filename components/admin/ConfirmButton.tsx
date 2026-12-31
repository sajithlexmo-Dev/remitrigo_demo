"use client";

import { useTransition } from "react";

/** Runs a Server Action, optionally after a confirm() prompt. */
export function ActionButton({
  action,
  confirmText,
  className,
  children,
}: {
  action: () => Promise<void>;
  confirmText?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        if (confirmText && !window.confirm(confirmText)) return;
        start(() => action());
      }}
      className={`${className ?? ""} disabled:opacity-50`}
    >
      {pending ? "…" : children}
    </button>
  );
}
