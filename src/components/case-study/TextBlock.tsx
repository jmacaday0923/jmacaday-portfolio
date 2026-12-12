type TextBlockProps = { id: string; title: string; text: string };

export function TextBlock({ id, title, text }: TextBlockProps) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="text-[28px] leading-tight font-semibold">
        {title}
      </h2>
      <p className="mt-4 text-[17px] text-secondary">{text}</p>
    </section>
  );
}
