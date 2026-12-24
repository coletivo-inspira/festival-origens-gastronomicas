interface Props { items: string[] }

const Marquee = ({ items }: Props) => (
  <div className="overflow-hidden bg-mustard py-2.5 text-ink" aria-label={items.join(', ')}>
    <div className="marquee flex w-max" aria-hidden>
      {[0, 1].map((k) => (
        <ul key={k} className="flex shrink-0 items-center">
          {items.map((t) => (
            <li key={t + k} className="flex items-center whitespace-nowrap font-display text-lg uppercase tracking-wide md:text-xl">
              <span className="px-5">{t}</span><span aria-hidden className="h-2 w-2 rounded-full bg-tomato" />
            </li>
          ))}
        </ul>
      ))}
    </div>
  </div>
);

export default Marquee;
