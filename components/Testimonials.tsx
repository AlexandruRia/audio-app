import Image from "next/image";

const testimonials = [
  {
    quote:
      "I used to have dozens of unread ebooks on my Kindle. Now, I listen to my library while I commute, and the cinematic production values make it feel like I'm inside the story.",
    name: "James Arrington",
    title: "Architect & Bibliophile",
    borderColor: "border-primary",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCBp_TUoxB0sC5_kMyMU_e7le8SRU23p6SIzdP6V6scOhNvvmVQeG74zEdLlRh67W6hpy2xP3aEl_Kx-PfH2EWgGZcOgW2aSzfDaDt-28KW5dKXer3en54g1kA8jLfVUYArPiP61YiMweYS0Aj8n--iDtRsfWlUWAw86RAuztj2WrL-uWDh7UBP3f1KyoSZaeIsCBLPbcq6yFb1BoWW6So8OKMBQixxPVxj_YgbW9Ku_khCGkmyvd5bMoIRhXX47jEuxM0I0p4NL9oF",
  },
  {
    quote:
      "The Character-aware narration is a game changer. I've tried other AI narrators, but nothing comes close to the emotional depth and tonal variety of The Cinematic Library.",
    name: "Elena Rodriguez",
    title: "Fiction Editor",
    borderColor: "border-secondary",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA0aMhyW0_SUV9Qty82JEx8gdWxL7-ATXZIddeX6AI466Rgo7AnGO7ERAYaoX-TA14lbck9_riMIM4IdmnZCn2suZ2EEqCiCbxiz0_sSqu91IVAqQdzJPnooowEcB74VOsKcjenHjkXu61Rd7ZJkngSVC_q67NK1t-ossQWTRWShtkd2wF98WYBu3XzO3ivKRRNk7hVOInvVBq880eZUKn7pNKXF0LCP2viR1gHC5tFWt1UxwQDc9eLcLabM3VTMRVRwlnS0xezhclH",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-surface overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif mb-4">The Listener&apos;s Narrative</h2>
          <p className="font-label text-zinc-500 uppercase tracking-widest text-sm">
            Voices from our private library
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className={`flex-1 p-10 bg-surface-container-lowest rounded-2xl border-l-4 ${t.borderColor} italic font-serif text-lg leading-relaxed shadow-xl`}
            >
              &ldquo;{t.quote}&rdquo;

              <div className="mt-8 not-italic flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-zinc-800 overflow-hidden relative flex-shrink-0">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-bold text-sm text-on-surface">{t.name}</p>
                  <p className="text-xs text-zinc-500 uppercase tracking-widest">
                    {t.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
