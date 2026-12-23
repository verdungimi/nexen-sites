import type { Benefit } from "@/lib/content";
import { cn } from "@/lib/utils";
import BenefitArt from "./BenefitArt";
import { SectionHeading } from "./Words";

interface StatementsProps {
  id: string;
  title: string;
  lead?: string;
  items: Benefit[];
  /** Small print under the heading */
  children?: React.ReactNode;
}

/**
 * What the visitor gets, on dark blue. The heading stays in view on the left while the rows pass on the right. Each row
 * has its own line, picture, title and text, so the list reads at a glance; the title and the line light up as the row
 * passes the reader's eye (see site.css).
 */
export default function Statements({ id, title, lead, items, children }: StatementsProps) {
  return (
    <div className="grid gap-x-8 gap-y-10 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-32">
          <SectionHeading id={id} title={title} lead={lead} onNavy />
          {children}
        </div>
      </div>
      <ul className="lg:col-span-7 lg:col-start-6">
        {items.map((item) => (
          <li
            key={item.title}
            data-reveal-group
            className={cn(
              "statement grid gap-x-7 py-8 sm:py-10",
              item.art && "grid-cols-[4.5rem_1fr] items-start sm:grid-cols-[7rem_1fr] sm:gap-x-9"
            )}
          >
            {item.art && <BenefitArt art={item.art} />}
            <div>
              <h3 className="statement-title">{item.title}</h3>
              <p className="mt-3 max-w-[34rem] text-cloud">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
