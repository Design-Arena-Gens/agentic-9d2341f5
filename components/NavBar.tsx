import Link from "next/link";
import { Flame, Sparkles, Waves } from "lucide-react";

const navItems = [
  { href: "#experiments", label: "Experiments", icon: Sparkles },
  { href: "#vibes", label: "Atmosphere", icon: Waves },
  { href: "#contact", label: "Connect", icon: Flame }
];

export function NavBar() {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur border-b border-white/10 bg-night/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 text-sm uppercase tracking-[0.24em] text-white/80">
        <Link href="/" className="flex items-center gap-2">
          <span className="rounded-full bg-white/10 p-2 shadow-inner">
            <Sparkles className="h-4 w-4 text-aurora" />
          </span>
          <span className="font-semibold">Cool Lab</span>
        </Link>
        <nav className="flex items-center gap-6">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-medium text-white/70 transition hover:border-aurora/70 hover:text-white"
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
