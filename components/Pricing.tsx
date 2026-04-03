const freeTierFeatures = [
  "2 Books per month",
  "Standard AI Narration",
  "Ad-supported listening",
];

const premiumFeatures = [
  "Unlimited Book Conversion",
  "Character-aware Engine",
  "Premium Ambient Soundscapes",
  "Offline Listening",
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-surface-container-lowest">
      <div className="max-w-5xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-primary mb-4">
            Choose Your Membership
          </h2>
          <p className="text-on-surface-variant">
            Simple, transparent pricing for every kind of curator.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Free Tier */}
          <div className="bg-surface-container p-12 rounded-2xl border border-outline-variant/10 flex flex-col justify-between">
            <div>
              <span className="font-label text-zinc-500 uppercase tracking-widest text-xs font-bold">
                Standard
              </span>
              <h3 className="text-3xl font-serif mt-4 mb-6">Reader</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-bold">$0</span>
                <span className="text-zinc-500">/mo</span>
              </div>

              <ul className="space-y-4 mb-12">
                {freeTierFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-on-surface-variant"
                  >
                    <span className="material-symbols-outlined text-primary text-sm">
                      check_circle
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <button className="w-full py-4 border border-outline-variant text-on-surface font-bold rounded-xl hover:bg-surface-bright transition-colors">
              Start for Free
            </button>
          </div>

          {/* Premium Tier */}
          <div className="bg-surface-container-high p-12 rounded-2xl border-2 border-primary relative shadow-2xl shadow-primary/5 flex flex-col justify-between">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-on-primary-fixed px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest whitespace-nowrap">
              Recommended
            </div>

            <div>
              <span className="font-label text-primary uppercase tracking-widest text-xs font-bold">
                The Collector
              </span>
              <h3 className="text-3xl font-serif mt-4 mb-6">Cinematic</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-bold text-primary">$19</span>
                <span className="text-zinc-500">/mo</span>
              </div>

              <ul className="space-y-4 mb-12">
                {premiumFeatures.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-on-surface">
                    <span className="material-symbols-outlined text-primary text-sm">
                      stars
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <button className="w-full py-4 hero-gradient text-on-primary-fixed font-bold rounded-xl shadow-lg transition-transform hover:scale-[1.02]">
              Get Premium Access
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
