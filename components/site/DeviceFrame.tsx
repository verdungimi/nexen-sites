import Image from "next/image";
import { cn } from "@/lib/utils";

interface FrameProps {
  /** Screenshot in public/. There is no placeholder: a frame without a real picture is never rendered. */
  image: string;
  alt: string;
  className?: string;
}

/** Browser window frame for a desktop screenshot. */
export function BrowserFrame({ image, alt, domain, className }: FrameProps & { domain: string }) {
  return (
    <figure className={cn("overflow-hidden rounded-2xl border border-line-strong bg-white shadow-[0_24px_60px_-30px_rgba(11,30,63,0.35)]", className)}>
      <div className="flex h-10 items-center gap-3 border-b border-line bg-mist px-4">
        <span aria-hidden="true" className="flex gap-1.5">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          ))}
        </span>
        <span className="flex h-6 min-w-0 grow items-center truncate rounded-full bg-white px-3 text-sm text-muted">{domain}</span>
      </div>
      <div className="relative aspect-[16/10]">
        <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 560px, 92vw" className="object-cover object-top" />
      </div>
    </figure>
  );
}

/** Phone frame for a mobile screenshot. */
export function PhoneFrame({ image, alt, className }: FrameProps) {
  return (
    <div className={cn("relative aspect-[9/18.5] overflow-hidden rounded-[1.75rem] border-[6px] border-navy bg-white shadow-[0_24px_50px_-24px_rgba(11,30,63,0.5)]", className)}>
      <Image src={image} alt={alt} fill sizes="180px" className="object-cover object-top" />
    </div>
  );
}
