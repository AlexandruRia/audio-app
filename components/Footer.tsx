import Link from "next/link";

const productLinks = [
  { label: "Features", href: "#features" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
];

const companyLinks = [
  { label: "Privacy", href: "#" },
  { label: "Terms", href: "#" },
  { label: "Press Kit", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-zinc-950 py-12">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="space-y-4">
          <div className="text-xl font-serif text-amber-200">
            The Cinematic Library
          </div>
          <p className="text-zinc-500 text-sm leading-relaxed">
            © 2024 The Cinematic Library. Curating the world&apos;s narratives.
          </p>
        </div>

        {/* Product Links */}
        <div>
          <h4 className="font-label text-primary text-xs uppercase tracking-widest mb-6 font-bold">
            Product
          </h4>
          <ul className="space-y-3">
            {productLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-zinc-500 text-sm hover:text-amber-400 transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company Links */}
        <div>
          <h4 className="font-label text-primary text-xs uppercase tracking-widest mb-6 font-bold">
            Company
          </h4>
          <ul className="space-y-3">
            {companyLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-zinc-500 text-sm hover:text-amber-400 transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="font-label text-primary text-xs uppercase tracking-widest mb-6 font-bold">
            Follow Us
          </h4>
          <div className="flex gap-4">
            <Link
              href="#"
              className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center hover:bg-zinc-800 transition-colors text-zinc-400"
              aria-label="Website"
            >
              <span className="material-symbols-outlined text-lg">public</span>
            </Link>
            <Link
              href="#"
              className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center hover:bg-zinc-800 transition-colors text-zinc-400"
              aria-label="Podcasts"
            >
              <span className="material-symbols-outlined text-lg">
                podcasts
              </span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
