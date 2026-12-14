import type { Metadata } from "next";
import Link from "next/link";
import { SearchXIcon } from "lucide-react";
import { StatusMessage } from "@/components/common/status-message";
import { buttonVariants } from "@/components/ui/button";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("Sahifa topilmadi") };
}

export default async function NotFound() {
  const t = await getT();
  return (
    <main className="flex flex-1 flex-col p-4">
      <StatusMessage
        icon={SearchXIcon}
        title={t("Sahifa topilmadi")}
        description={t(
          "Siz izlagan sahifa mavjud emas yoki uni ko'rishga ruxsatingiz yo'q.",
        )}
      >
        <Link prefetch={false} href="/" className={buttonVariants()}>
          {t("Bosh sahifaga qaytish")}
        </Link>
      </StatusMessage>
    </main>
  );
}
