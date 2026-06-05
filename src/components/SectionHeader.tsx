export function SectionHeader({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="font-display text-5xl leading-none sm:text-6xl lg:text-7xl">{title}</h2>
      {copy && <p className="mt-4 max-w-2xl text-base leading-7 text-white/62">{copy}</p>}
    </div>
  );
}
