import Image from "next/image";

interface Award {
  id: string;
  title: string;
  organization: string;
  image: string;
  surface: string;
}

const AWARDS: Award[] = [
  {
    id: "bloom-care-foundation",
    title: "Bloom Care Foundation",
    organization: "Bloom Care Foundation",
    image: "/images/awards-summit/bloom-care-foundation.svg",
    surface: "bg-[#082f68]",
  },
  {
    id: "executive-excellence-gala",
    title: "Executive Excellence Gala",
    organization: "Executive Excellence Gala",
    image: "/images/awards-summit/executive-excellence-gala.svg",
    surface: "bg-black",
  },
  {
    id: "elite-achievement",
    title: "Elite Achievement Awards",
    organization: "Elite Achievement Awards",
    image: "/images/awards-summit/elite-achievement.webp",
    surface: "bg-[#12121a]",
  },
  {
    id: "global-business-summit",
    title: "Global Business & Leadership Summit",
    organization: "Global Business & Leadership Summit",
    image: "/images/awards-summit/global-business-summit.webp",
    surface: "bg-white",
  },
  {
    id: "outstanding-eminence",
    title: "Outstanding Eminence Awards",
    organization: "Outstanding Eminence Awards",
    image: "/images/awards-summit/outstanding-eminence.webp",
    surface: "bg-[#f7f6f2]",
  },
  {
    id: "ghana-creatives-entrepreneurs",
    title: "Ghana Creatives & Entrepreneurs Awards",
    organization: "Ghana Creatives & Entrepreneurs Awards",
    image: "/images/awards-summit/ghana-creatives-entrepreneurs.svg",
    surface: "bg-white",
  },
  {
    id: "ghana-ace-awards",
    title: "Ghana Ace Awards",
    organization: "Ghana Ace Awards",
    image: "/images/awards-summit/ghana-ace-awards.svg",
    surface: "bg-[#1c1c1c]",
  },
];

export default function AwardsSection() {
  return (
    <section id="awards" className="border-t border-gray-100 py-16 sm:py-20">
      <header className="mb-8 sm:mb-10">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
          Recognition &amp; leadership
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Awards &amp; Recognition
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-gray-600">
          Celebrating excellence and bringing leaders together through our award programmes and summits.
        </p>
      </header>

      <ul className="grid grid-cols-2 items-stretch gap-4 sm:gap-5 md:grid-cols-3">
        {AWARDS.map((award) => (
          <li key={award.id} className="min-w-0">
            <div
              className={`group relative aspect-square overflow-hidden rounded-xl border border-black/[0.07] transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(17,24,39,0.10)] motion-reduce:transform-none motion-reduce:transition-none ${award.surface}`}
            >
              <Image
                src={award.image}
                alt={`${award.organization} logo`}
                fill
                unoptimized
                sizes="(max-width: 639px) 45vw, (max-width: 1279px) 30vw, 18vw"
                className="object-contain transition-transform duration-300 ease-out group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
              />
            </div>
            <h3 className="mt-3 text-center text-sm font-semibold leading-snug text-gray-800 sm:text-base">
              {award.title}
            </h3>
          </li>
        ))}
      </ul>
    </section>
  );
}
