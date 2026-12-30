type Props = {
  title: string;
  description?: string;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
  id?: string;
};

// Judul section: judul besar + keterangan
export function SectionHeading({ title, description, align = 'left', as: Tag = 'h2', id }: Props) {
  const center = align === 'center' ? 'mx-auto text-center' : '';
  return (
    // Judul dan deskripsi muncul bergiliran saat di-scroll
    <div data-stagger className={`max-w-2xl ${center}`}>
      <Tag
        id={id}
        className="reveal font-serif text-[clamp(1.9rem,1.3rem+2.6vw,3.4rem)] leading-tight font-medium text-balance [overflow-wrap:anywhere]"
      >
        {title}
      </Tag>
      {description && <p className="reveal mt-4 leading-relaxed text-muted">{description}</p>}
    </div>
  );
}
