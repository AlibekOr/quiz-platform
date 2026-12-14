"use client";

import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { changeOwnPassword } from "@/app/(account)/profile/actions";
import { applyServerErrors } from "@/components/common/form-errors";
import { FormError, FormField } from "@/components/common/form-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  changePasswordSchema,
  type ChangePasswordInput,
} from "@/lib/validators/auth";
import { useT } from "@/lib/i18n/client";
import { msg } from "@/lib/i18n/locale";

const FIELDS = [
  {
    name: "currentPassword",
    label: msg("Joriy parol"),
    autoComplete: "current-password",
  },
  {
    name: "newPassword",
    label: msg("Yangi parol"),
    autoComplete: "new-password",
  },
  {
    name: "confirmPassword",
    label: msg("Yangi parolni takrorlang"),
    autoComplete: "new-password",
  },
] as const;

const EMPTY: ChangePasswordInput = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

export function ChangePasswordForm() {
  const t = useT();
  const [pending, startTransition] = useTransition();
  const form = useForm({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: EMPTY,
  });
  const { errors } = form.formState;

  const onSubmit = form.handleSubmit((values) =>
    startTransition(async () => {
      const result = await changeOwnPassword(values);
      if (result.ok) {
        if (result.message) toast.success(t(result.message));
        form.reset(EMPTY);
      } else {
        applyServerErrors(form, result);
      }
    }),
  );

  return (
    <form
      onSubmit={onSubmit}
      className="flex max-w-sm flex-col gap-4"
      noValidate
    >
      {FIELDS.map((f) => (
        <FormField
          key={f.name}
          id={f.name}
          label={t(f.label)}
          error={errors[f.name]?.message}
        >
          <Input
            id={f.name}
            type="password"
            autoComplete={f.autoComplete}
            aria-invalid={!!errors[f.name]}
            {...form.register(f.name)}
          />
        </FormField>
      ))}
      <FormError message={errors.root?.server?.message} />
      <Button type="submit" disabled={pending} className="self-start">
        {pending ? t("Saqlanmoqda...") : t("Parolni o'zgartirish")}
      </Button>
    </form>
  );
}
