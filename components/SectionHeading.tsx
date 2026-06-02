type SectionHeadingProps = {
  label: string;
  title: string;
  description: string;
};

export function SectionHeading({ label, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-9 grid gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(280px,0.7fr)] md:items-end">
      <div>
        <p className="mb-3 text-xs font-black uppercase text-coral">{label}</p>
        <h2 className="text-3xl font-black leading-tight text-ink md:text-5xl">{title}</h2>
      </div>
      <p className="text-base leading-8 text-muted">{description}</p>
    </div>
  );
}
