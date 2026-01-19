import { Github, Instagram, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

const socials = [
  {
    href: "mailto:hello@coollab.design",
    label: "Email",
    icon: Mail
  },
  {
    href: "https://github.com/coollab",
    label: "GitHub",
    icon: Github
  },
  {
    href: "https://www.instagram.com",
    label: "Instagram",
    icon: Instagram
  },
  {
    href: "https://www.linkedin.com",
    label: "LinkedIn",
    icon: Linkedin
  }
];

export function ContactFooter() {
  return (
    <footer
      id="contact"
      className="border-t border-white/10 bg-night/80 py-16 backdrop-blur"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-4 max-w-xl">
          <h3 className="text-3xl font-semibold text-white">
            Collaborate on something beautifully strange.
          </h3>
          <p className="text-sm text-white/60">
            We co-create with brands, musicians, and future-forward organizations.
            Share your impossible brief—we’ll craft an immersive story that feels like
            tomorrow.
          </p>
        </div>
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap gap-4">
            {socials.map(({ href, label, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm uppercase tracking-[0.24em] text-white/60 transition hover:border-aurora/70 hover:text-aurora"
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            ))}
          </div>
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Cool Lab Collective · Crafted on Next.js +
            Vercel
          </p>
        </div>
      </div>
    </footer>
  );
}
