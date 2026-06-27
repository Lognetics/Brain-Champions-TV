import Image from "next/image";

export default function SponsorMarquee({ logos }: { logos: string[] }) {
  const doubled = [...logos, ...logos];
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" />
      <div className="marquee-track items-center gap-14">
        {doubled.map((logo, i) => (
          <div key={i} className="flex h-12 w-32 shrink-0 items-center justify-center">
            <Image
              src={logo}
              alt="Partner logo"
              width={140}
              height={48}
              className="max-h-12 w-auto object-contain opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
