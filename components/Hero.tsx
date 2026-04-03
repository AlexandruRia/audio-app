import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[921px] flex items-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left: Text Content */}
        <div className="space-y-8">
          <span className="inline-block font-label text-primary text-xs uppercase tracking-[0.3em] font-semibold">
            The Midnight Atelier
          </span>

          <h1 className="text-5xl lg:text-7xl leading-[1.1] font-bold text-on-surface">
            Turn every{" "}
            <span className="italic font-serif text-primary">ebook</span> into a
            cinematic masterpiece.
          </h1>

          <p className="text-xl text-on-surface-variant max-w-xl leading-relaxed font-light">
            Experience literature with AI-driven narration that captures the
            soul of every character and the atmosphere of every scene.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button className="hero-gradient text-on-primary-fixed px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-primary-container/20 transition-transform hover:scale-[1.02]">
              Try it Free
            </button>
            <button className="bg-surface-bright/10 backdrop-blur-md text-primary border border-outline-variant/30 px-8 py-4 rounded-xl font-bold text-lg transition-colors hover:bg-surface-bright/20">
              How it Works
            </button>
          </div>
        </div>

        {/* Right: Book Card */}
        <div className="relative group">
          <div className="absolute -inset-4 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-700" />

          <div className="relative rounded-2xl overflow-hidden shadow-2xl transform lg:rotate-2 hover:rotate-0 transition-transform duration-500">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4-bEtx2i1EWd5vSKsRFjRiS8fRalTL1U2_HcJ7720SQQe4cpzuVC_c1N3VAdOxNmVTtkpvDw01ApebQ1BWSq62ZNV3PFZzX9-ybNPdpWDXJcVVuUuaH2SJjboyObPMd_SZZX4k9JMYn5MiA3TEP9e4x3zMsbBSGTgIdgwK7aJP64k3Kxky0vuiBVrK40XUyKq7VHVmAdJMZelFeRYJR2ABkX-GPIdr27MgFR7dY_KFaWxLbxoHL5JDJylRPqQZpqlvFE2rdrEghnV"
              alt="Dramatic low-angle shot of a classic leather book on a mahogany table illuminated by a single warm candle flame in a dark library"
              width={600}
              height={600}
              className="w-full h-[600px] object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />

            {/* Now Playing Card */}
            <div className="absolute bottom-8 left-8 right-8 p-6 bg-surface-container/80 backdrop-blur-lg rounded-xl border border-outline-variant/15">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center">
                  <span
                    className="material-symbols-outlined text-secondary"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    play_arrow
                  </span>
                </div>
                <div>
                  <p className="text-xs font-label uppercase tracking-widest text-primary">
                    Currently Playing
                  </p>
                  <p className="font-serif italic text-lg text-on-surface">
                    The Great Gatsby
                  </p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-4 h-1 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full w-1/3 bg-secondary" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
