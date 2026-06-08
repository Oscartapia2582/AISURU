const partners = ['ARTISAN', 'NORDIC', 'HEIRLOOM', 'TERRA', 'STUDIO'];

export default function LogoCloud() {
  const allLogos = [...partners, ...partners];

  return (
    <section className="bg-warm-white border-y border-black/[0.06] py-16 overflow-hidden">
      <div className="max-w-[1400px] mx-auto page-padding overflow-hidden">
        <div className="group overflow-hidden">
          <div
            className="flex items-center gap-20 animate-logo-scroll group-hover:[animation-play-state:paused]"
            style={{ width: 'max-content' }}
          >
            {allLogos.map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="label-style text-muted-sage/40 whitespace-nowrap hover:opacity-70 transition-opacity duration-300 text-lg"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
