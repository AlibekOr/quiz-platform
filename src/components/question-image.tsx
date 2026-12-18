import Image from "next/image";

/**
 * Savol rasmi (blok-sxema va h.k.). Fayllar public/ ichida — SVG optimallashtirilmaydi.
 * Oq fon: qorong'i mavzuda ham chizma o'qiladi
 */
export function QuestionImage({ src }: { src: string | null | undefined }) {
  if (!src) return null;
  return (
    <Image
      src={src}
      alt=""
      width={640}
      height={400}
      unoptimized
      className="h-auto max-h-[60vh] w-full max-w-xl rounded-lg border bg-white object-contain"
    />
  );
}
