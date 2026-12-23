import type { Benefit } from "@/lib/content";

/** Benefits as large lines of type on dark blue. Each line lights up as it passes the reader's eye (see site.css). */
export default function Statements({ items }: { items: Benefit[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.title} className="statement grid gap-x-10 gap-y-2 py-7 sm:py-9 lg:grid-cols-12 lg:items-baseline">
          <h3 className="statement-title text-white lg:col-span-7">{item.title}</h3>
          <p className="max-w-[34rem] text-cloud lg:col-span-5">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}
