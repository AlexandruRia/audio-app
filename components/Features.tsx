import Image from "next/image";

const listeningModes = [
  {
    label: "Cinematic",
    icon: "movie",
    active: true,
  },
  { label: "Calm", icon: "spa", active: false },
  { label: "Fast", icon: "speed", active: false },
];

const ambientSounds = [
  { icon: "rainy", label: "Summer Rain" },
  { icon: "menu_book", label: "Ancient Library" },
  { icon: "local_cafe", label: "Parisian Cafe" },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-8">
        <div className="mb-16">
          <h2 className="text-4xl font-serif text-on-surface mb-4">
            Crafted for the Discerning Listener
          </h2>
          <div className="h-1 w-24 bg-primary" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Feature 1: Character-aware Narration */}
          <div className="md:col-span-8 bg-surface-container p-10 rounded-2xl flex flex-col justify-between group">
            <div className="max-w-md">
              <span
                className="material-symbols-outlined text-4xl text-primary mb-6 block"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                theater_comedy
              </span>
              <h3 className="text-3xl font-serif mb-4">
                Character-aware Narration
              </h3>
              <p className="text-on-surface-variant leading-relaxed">
                Our AI identifies dialogue and assigns distinct vocal profiles to
                every character. Hear the grit in the detective&apos;s voice and
                the softness in the narrator&apos;s prose.
              </p>
            </div>

            <div className="mt-12 flex gap-4">
              <div className="bg-surface-container-highest p-4 rounded-xl border border-outline-variant/10 flex-1">
                <p className="text-xs font-label uppercase tracking-widest text-zinc-500 mb-2">
                  Voice profile: Alistair
                </p>
                <p className="italic font-serif">
                  &ldquo;I suspect there&apos;s more to this than meets the
                  eye...&rdquo;
                </p>
              </div>
              <div className="bg-surface-container-highest p-4 rounded-xl border border-outline-variant/10 flex-1">
                <p className="text-xs font-label uppercase tracking-widest text-zinc-500 mb-2">
                  Voice profile: Elara
                </p>
                <p className="italic font-serif">
                  &ldquo;The evidence was right in front of us, Alistair.&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* Feature 2: Listening Modes */}
          <div className="md:col-span-4 bg-surface-container p-10 rounded-2xl flex flex-col group">
            <span className="material-symbols-outlined text-4xl text-secondary mb-6">
              equalizer
            </span>
            <h3 className="text-3xl font-serif mb-4">Listening Modes</h3>

            <div className="space-y-4 mt-6">
              {listeningModes.map((mode) => (
                <div
                  key={mode.label}
                  className={`flex items-center justify-between p-4 rounded-xl border ${
                    mode.active
                      ? "bg-secondary-container/20 border-secondary/20"
                      : "bg-surface-container-highest border-outline-variant/5"
                  }`}
                >
                  <span
                    className={
                      mode.active ? "font-semibold" : "text-on-surface-variant"
                    }
                  >
                    {mode.label}
                  </span>
                  <span
                    className={`material-symbols-outlined ${
                      mode.active ? "text-secondary" : "text-on-surface-variant"
                    }`}
                  >
                    {mode.icon}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Feature 3: Ambient Texture */}
          <div className="md:col-span-4 bg-surface-container-high p-10 rounded-2xl relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-3xl font-serif mb-4">Ambient Texture</h3>
              <p className="text-on-surface-variant">
                Layer your reading with procedural soundscapes that react to the
                narrative context.
              </p>

              <div className="mt-8 space-y-3">
                {ambientSounds.map((sound) => (
                  <div key={sound.label} className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-sm text-primary">
                      {sound.icon}
                    </span>
                    <span className="text-sm">{sound.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUmgzpSm9Q5da31jH6_Aovb1uKTCMjCOxZDlrMFExX8H-zKtAY4OPkTjsuI-sPTQZon0arOoSSCfP8wVCIaRo5rZmy9W84yfhtlhsktv2iYmzsFx9uIVVNaMG3v8BVLL4XyeNX-cPj5BctEhRsPTUddhDX1BFoG49YakkMZJOFGIvEAuWoOFOg3UfKTnZ-8bgOpUKIzzQ6QVyOhZOHkUzz0GwWQBCMEH15lvFcftkJ_xRQ-qGyA8edz4XMORfYt14t3CrDTerrmJ_J"
              alt="Abstract artistic shot of water droplets on a window pane with blurred warm city lights"
              fill
              className="object-cover opacity-20 pointer-events-none"
            />
          </div>

          {/* Feature 4: Intelligent Pacing */}
          <div className="md:col-span-8 bg-surface p-10 rounded-2xl border border-outline-variant/10 flex items-center gap-12">
            <div className="flex-1">
              <span className="material-symbols-outlined text-4xl text-primary mb-6 block">
                waves
              </span>
              <h3 className="text-3xl font-serif mb-4">Intelligent Pacing</h3>
              <p className="text-on-surface-variant leading-relaxed">
                Our neural engine understands subtext. It breathes when the
                character hesitates and accelerates during high-stakes action,
                creating a natural, human delivery that never feels robotic.
              </p>
            </div>

            <div className="hidden lg:block w-1/3 bg-surface-container-highest rounded-full h-64 relative overflow-hidden">
              <div className="absolute bottom-0 left-0 right-0 bg-primary/20 h-1/2" />
              <div className="absolute inset-0 flex flex-col justify-around py-8 items-center">
                <div className="w-1/2 h-1 bg-primary/40 rounded-full" />
                <div className="w-3/4 h-1 bg-primary rounded-full" />
                <div className="w-2/3 h-1 bg-primary/60 rounded-full" />
                <div className="w-1/2 h-1 bg-primary/40 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
