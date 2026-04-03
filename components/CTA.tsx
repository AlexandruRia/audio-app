export default function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-surface to-surface-container-lowest" />

      <div className="max-w-7xl mx-auto px-8 relative z-10 text-center">
        <h2 className="text-5xl font-serif mb-8 max-w-2xl mx-auto">
          Your stories are waiting to be{" "}
          <span className="text-primary italic">heard</span>.
        </h2>
        <p className="text-xl text-on-surface-variant mb-12 max-w-xl mx-auto font-light">
          Join 50,000+ listeners who have transformed their digital library into
          a cinematic audio experience.
        </p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-6">
          <button className="hero-gradient text-on-primary-fixed px-12 py-5 rounded-xl font-bold text-xl shadow-2xl transition-all hover:-translate-y-1">
            Get Started Now
          </button>
          <p className="text-zinc-500 font-label text-xs uppercase tracking-widest">
            No credit card required for free tier
          </p>
        </div>
      </div>

      {/* Background Decorations */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-secondary/5 rounded-full blur-[100px]" />
    </section>
  );
}
