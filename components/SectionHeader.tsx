type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  text?: string;
  light?: boolean;
};

export function SectionHeader({ eyebrow, title, text, light = false }: SectionHeaderProps) {
  return (
    <div className="mb-8 max-w-3xl md:mb-10">
      {eyebrow ? <p className="eyebrow mb-4">{eyebrow}</p> : null}
      <h2
        className={`text-balance text-3xl font-black leading-tight md:text-4xl ${
          light ? "text-white" : "text-[#161616]"
        }`}
      >
        {title}
      </h2>
      {text ? (
        <p className={`mt-4 text-lg ${light ? "text-white/75" : "text-[#666b70]"}`}>
          {text}
        </p>
      ) : null}
    </div>
  );
}
