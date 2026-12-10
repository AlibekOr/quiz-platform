// Test ishlash sahifasi yon panelsiz va menyusiz: to'liq ekranda faqat test ko'rinadi.
// Layout faqat ko'rinish uchun; sahifa o'zi requireStudent() chaqiradi
export default function ExamLayout({ children }: LayoutProps<"/">) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 p-4 md:p-6">
      {children}
    </main>
  );
}
