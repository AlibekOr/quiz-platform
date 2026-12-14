import type { Metadata } from "next";
import { SemesterCard } from "@/components/grades/semester-card";
import { ChangePasswordForm } from "@/components/profile/change-password-form";
import { ContactsForm } from "@/components/profile/contacts-form";
import { NameForm } from "@/components/profile/name-form";
import { requireUser } from "@/lib/auth/guards";
import type { Role } from "@/lib/auth/jwt";
import { getProfile, type Profile } from "@/lib/profile-data";
import { PARENT_RELATION_LABELS } from "@/lib/validators/contact";
import { msg } from "@/lib/i18n/locale";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("Profil") };
}

const ROLE_LABEL: Record<Role, string> = {
  ADMIN: msg("Administrator"),
  TEACHER: msg("O'qituvchi"),
  MANAGER: msg("Menejer"),
  STUDENT: msg("O'quvchi"),
};

function Section({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3 rounded-lg border p-4">
      <div>
        <h2 className="font-semibold">{title}</h2>
        {hint && <p className="text-muted-foreground text-sm">{hint}</p>}
      </div>
      {children}
    </section>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
      <dt className="text-muted-foreground w-40 shrink-0 text-sm">{label}</dt>
      <dd className="text-sm">{value ?? "—"}</dd>
    </div>
  );
}

async function StudentSections({
  profile,
}: {
  profile: Extract<Profile, { kind: "student" }>;
}) {
  const t = await getT();
  const c = profile.contacts;
  const att = profile.attendance;
  const me = profile.semester?.students[0];
  return (
    <>
      {profile.semester && me && (
        <SemesterCard data={profile.semester} student={me} />
      )}

      <Section
        title={t("Aloqa")}
        hint={t(
          "Telefon +998XXXXXXXXX ko'rinishida saqlanadi. Bu ma'lumotni faqat o'qituvchi va menejer ko'radi.",
        )}
      >
        <ContactsForm phone={c?.phone ?? null} telegram={c?.telegram ?? null} />
      </Section>

      <Section
        title={t("Ota-ona")}
        hint={t("O'zgartirish kerak bo'lsa, o'qituvchingizga ayting.")}
      >
        <dl className="flex flex-col gap-2">
          <Row label={t("Ismi")} value={c?.parentName} />
          <Row
            label={t("Kim")}
            value={
              c?.parentRelation && t(PARENT_RELATION_LABELS[c.parentRelation])
            }
          />
          <Row
            label={t("Telefon")}
            value={
              c?.parentPhone && (
                <a href={`tel:${c.parentPhone}`} className="hover:underline">
                  {c.parentPhone}
                </a>
              )
            }
          />
        </dl>
      </Section>

      <Section title={t("Davomat")}>
        {att.total === 0 ? (
          <p className="text-muted-foreground text-sm">
            {t("Hali davomat belgilanmagan.")}
          </p>
        ) : (
          <p className="text-sm">
            <b className="text-lg tabular-nums">{att.percent}%</b>{" "}
            <span className="text-muted-foreground">
              ·{" "}
              {t("{present} ta keldi, {absent} ta kelmadi", {
                present: att.present,
                absent: att.absent,
              })}
              {att.late > 0 && `, ${t("{n} marta kechikdi", { n: att.late })}`}
            </span>
          </p>
        )}
      </Section>
    </>
  );
}

async function ManagerSection({
  profile,
}: {
  profile: Extract<Profile, { kind: "manager" }>;
}) {
  const t = await getT();
  return (
    <Section
      title={t("Doira")}
      hint={t("Siz shu guruhlarning o'quvchilari bilan ishlaysiz.")}
    >
      <dl className="flex flex-col gap-2">
        <Row label={t("Region")} value={profile.region?.name} />
        <Row
          label={t("Region guruhlari")}
          value={profile.region?.groups.join(", ") || null}
        />
        <Row
          label={t("Qo'shimcha guruhlar")}
          value={profile.extraGroups.join(", ") || null}
        />
      </dl>
    </Section>
  );
}

// Har kim faqat o'z profilini ko'radi: foydalanuvchi sessiyadan olinadi
export default async function ProfilePage() {
  const user = await requireUser();
  const profile = await getProfile(user);
  const t = await getT();

  return (
    <>
      <div>
        <h1 className="text-2xl font-semibold">{t("Profil")}</h1>
        <p className="text-muted-foreground text-sm">
          {t(ROLE_LABEL[profile.role])} · {t("login")}: {profile.username}
        </p>
      </div>

      <Section title={t("Shaxsiy ma'lumotlar")}>
        {profile.kind === "teacher" ? (
          <NameForm fullName={profile.fullName} />
        ) : (
          <dl className="flex flex-col gap-2">
            <Row label={t("Ism familiya")} value={profile.fullName} />
            {profile.kind === "student" && (
              <Row label={t("Guruh")} value={profile.group} />
            )}
          </dl>
        )}
      </Section>

      {profile.kind === "student" && <StudentSections profile={profile} />}
      {profile.kind === "manager" && <ManagerSection profile={profile} />}

      <Section
        title={t("Parolni o'zgartirish")}
        hint={t(
          "Yangi parol kamida 8 belgi. O'zgartirgandan keyin boshqa qurilmalardan chiqib ketasiz, bu qurilmada esa qolasiz.",
        )}
      >
        <ChangePasswordForm />
      </Section>
    </>
  );
}
