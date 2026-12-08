import Link from "next/link";
import Image from "next/image";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "full" | "horizontal" | "mark";
}

export default function BrandLogo({
  className = "",
  size = "md",
  variant = "full",
}: BrandLogoProps) {
  // Height classes depending on size
  const fullSizeClasses = {
    sm: "h-11",
    md: "h-14 sm:h-16",
    lg: "h-20 sm:h-24",
  }[size];

  const iconSizeClasses = {
    sm: "h-8",
    md: "h-9 sm:h-10",
    lg: "h-12 sm:h-14",
  }[size];

  return (
    <Link
      href="/"
      className={`inline-flex items-center group transition-opacity hover:opacity-90 ${className}`}
      aria-label="The Late Bloomers Network - Home"
    >
      {variant === "mark" ? (
        <Image
          src="/images/late-bloomers-icon.png"
          alt="The Late Bloomers Network Mark"
          width={120}
          height={80}
          priority
          className={`${iconSizeClasses} w-auto object-contain transition-transform group-hover:scale-105 duration-200`}
        />
      ) : variant === "horizontal" ? (
        <div className="flex items-center gap-3">
          <Image
            src="/images/late-bloomers-icon.png"
            alt="The Late Bloomers Network"
            width={120}
            height={80}
            priority
            className={`${iconSizeClasses} w-auto object-contain transition-transform group-hover:scale-105 duration-200`}
          />
          <div className="flex flex-col">
            <span className="text-[15px] sm:text-[17px] font-black tracking-tight text-gray-900 group-hover:text-[#094d4d] transition-colors leading-tight">
              THE LATE BLOOMERS
            </span>
            <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.22em] text-[#094d4d]">
              NETWORK
            </span>
          </div>
        </div>
      ) : (
        /* Full official lockup from uploaded logo */
        <Image
          src="/images/late-bloomers-logo-transparent.png"
          alt="The Late Bloomers Network"
          width={220}
          height={140}
          priority
          className={`${fullSizeClasses} w-auto object-contain transition-transform group-hover:scale-105 duration-200`}
        />
      )}
    </Link>
  );
}

