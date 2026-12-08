import Image from "next/image"

export function LogoLockup({
  compact = false,
  align = "center",
  subtitle = "Administrative Leadership",
}: {
  compact?: boolean
  align?: "center" | "left"
  subtitle?: string
}) {
  const isLeft = align === "left"

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <div className="relative w-9 h-9 rounded-lg overflow-hidden border border-line bg-navy shadow-sm">
          <Image src="/brand/mahatransco.svg" alt="" width={36} height={36} className="object-cover" />
        </div>
        <span className="font-display font-bold text-navy text-sm leading-none">The AI Masterclass</span>
      </div>
    )
  }

  return (
    <div
      className={`mb-6 flex flex-col gap-3 md:mb-8 ${
        isLeft ? "items-start" : "items-center"
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="relative h-14 w-14 overflow-hidden rounded-xl border border-white/80 bg-navy shadow-md ring-4 ring-accent/10 md:h-16 md:w-16">
          <Image
            src="/brand/mahatransco.svg"
            alt="The AI Masterclass"
            width={64}
            height={64}
            className="object-cover"
            priority
          />
        </div>
        <div className="text-left">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-muted">
            Interactive AI Workshop
          </p>
          <p className="font-display text-xl font-bold leading-none text-navy md:text-2xl">
            The AI Masterclass
          </p>
        </div>
      </div>
      <p
        className={`text-xs font-semibold uppercase tracking-[0.18em] text-accent ${
          isLeft ? "text-left" : "text-center"
        }`}
      >
        {subtitle}
      </p>
    </div>
  )
}
