import { WORKS } from "@/lib/works";
import { BrowserFrame, PhoneFrame } from "./DeviceFrame";

/** Finished client sites in device frames. Renders nothing while lib/works.ts is empty. */
export default function WorksGrid({ limit }: { limit?: number }) {
  const works = limit ? WORKS.slice(0, limit) : WORKS;

  if (works.length === 0) return null;

  return (
    <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
      {works.map((work, index) => (
        <li key={work.domain} data-reveal style={{ "--i": index % 2 } as React.CSSProperties}>
          <div className="relative pb-6 pl-8">
            <BrowserFrame image={work.desktopImage} alt={`${work.name} weboldala asztali nézetben`} domain={work.domain} />
            {work.mobileImage && (
              <PhoneFrame image={work.mobileImage} alt={`${work.name} weboldala mobilon`} className="absolute bottom-0 left-0 w-[26%]" />
            )}
          </div>
          <h3 className="type-h3 mt-5">{work.name}</h3>
          <p className="mt-1 font-semibold text-mid">{work.field}</p>
          <p className="mt-2 text-muted">{work.summary}</p>
        </li>
      ))}
    </ul>
  );
}
