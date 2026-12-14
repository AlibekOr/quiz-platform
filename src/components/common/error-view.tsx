"use client";

import Link from "next/link";
import { TriangleAlertIcon } from "lucide-react";
import { StatusMessage } from "@/components/common/status-message";
import { Button, buttonVariants } from "@/components/ui/button";
import { useT } from "@/lib/i18n/client";

/** Segment error.tsx fayllari uchun: xabar, qayta urinish va bosh sahifaga havola */
export function ErrorView({
  error,
  retry,
  homeHref,
}: {
  error: Error & { digest?: string };
  retry: () => void;
  homeHref: string;
}) {
  const t = useT();
  return (
    <StatusMessage
      icon={TriangleAlertIcon}
      title={t("Nimadir xato ketdi")}
      description={
        <>
          {t(
            "Sahifani yuklab bo'lmadi. Internet aloqasini tekshirib, qayta urinib ko'ring.",
          )}
          {error.digest && (
            <span className="mt-2 block font-mono text-xs">
              {t("Xato kodi: {code}", { code: error.digest })}
            </span>
          )}
        </>
      }
    >
      <Button onClick={() => retry()}>{t("Qayta urinish")}</Button>
      <Link
        prefetch={false}
        href={homeHref}
        className={buttonVariants({ variant: "outline" })}
      >
        {t("Bosh sahifa")}
      </Link>
    </StatusMessage>
  );
}
