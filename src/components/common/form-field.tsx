"use client";

import { useT } from "@/lib/i18n/client";
import { Label } from "@/components/ui/label";

export function FormField({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  const t = useT();
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-destructive text-sm">
          {t(error)}
        </p>
      )}
    </div>
  );
}

/** Server yoki validator xabari: o'zbekcha matn kalit sifatida tarjima qilinadi */
export function FormError({ message }: { message?: string }) {
  const t = useT();
  if (!message) return null;
  return (
    <p role="alert" className="text-destructive text-sm">
      {t(message)}
    </p>
  );
}
