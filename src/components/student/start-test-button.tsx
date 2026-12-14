"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { startAttempt } from "@/app/(student)/test/actions";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { TAB_LEAVE_LIMIT } from "@/lib/tests/integrity";
import { enterFullscreen, exitFullscreen } from "./use-fullscreen";
import { useT } from "@/lib/i18n/client";

export function StartTestButton({
  test,
  label,
  isRetake,
}: {
  test: {
    id: string;
    title: string;
    durationMin: number;
    questionCount: number;
    /** Davomiylik tugashidan oldin yopiladigan test: yopilish vaqti ("11:00") */
    closesAt: string | null;
  };
  label: string;
  isRetake: boolean;
}) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  function start() {
    // Bosish paytida so'raladi (brauzer faqat shunda ruxsat beradi); test sahifasida ham saqlanadi
    void enterFullscreen();
    startTransition(async () => {
      // Muvaffaqiyatda action /test/[id] ga redirect qiladi
      const result = await startAttempt(test.id);
      if (!result.ok) {
        exitFullscreen();
        toast.error(t(result.error));
        setOpen(false);
      }
    });
  }

  return (
    <>
      <Button
        onClick={() => setOpen(true)}
        variant={isRetake ? "outline" : "default"}
      >
        {label}
      </Button>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{test.title}</AlertDialogTitle>
            <AlertDialogDescription render={<div />}>
              <ul className="flex list-disc flex-col gap-1 pl-4 text-left">
                <li>
                  {t("Vaqt:")} <b>{t("{n} daqiqa", { n: test.durationMin })}</b>
                  , {t("savollar:")}{" "}
                  <b>{t("{n} ta", { n: test.questionCount })}</b>
                </li>
                {test.closesAt && (
                  <li>
                    {t(
                      "Test {time} da yopiladi: vaqtingiz shu bilan cheklanadi.",
                      { time: test.closesAt },
                    )}
                  </li>
                )}
                <li>
                  {t(
                    "Boshlaganingizdan keyin vaqt to'xtamaydi, sahifani yopsangiz ham.",
                  )}
                </li>
                <li>
                  {t(
                    "Javoblar avtomatik saqlanadi. Vaqt tugasa, test o'zi topshiriladi.",
                  )}
                </li>
                <li>
                  {t(
                    "Test to'liq ekranda ishlanadi. Boshqa tab yoki ilovaga o'tmang:",
                  )}{" "}
                  <b>
                    {t("{n} marta chiqsangiz, test yopiladi", {
                      n: TAB_LEAVE_LIMIT,
                    })}
                  </b>{" "}
                  {t("va o'qituvchi buni ko'radi.")}
                </li>
                {isRetake && (
                  <li>
                    {t(
                      "Qayta urinish reytingga kirmaydi — faqat birinchi natija hisoblanadi.",
                    )}
                  </li>
                )}
              </ul>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={pending}>
              {t("Bekor qilish")}
            </AlertDialogCancel>
            <Button onClick={start} disabled={pending}>
              {pending ? t("Boshlanmoqda...") : t("Boshlash")}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
