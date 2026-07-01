import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { LogoWordmark } from "@/components/LogoWordmark";

const footerNav = [
  { label: "About", href: "/#about" },
  { label: "Individuals", href: "/individuals" },
  { label: "Corporate", href: "/corporate" },
  { label: "Work With Me", href: "/#work-with-me" },
  { label: "Proof", href: "/#proof" },
  { label: "Scorecard", href: "/scorecard" },
  { label: "Contact", href: "/contact" }
];

const workItems = [
  "Self-Paced Program",
  "Group Coaching",
  "1:1 Coaching",
  "Corporate Coaching",
  "Workshops / Training"
];

export function Footer() {
  return (
    <footer className="border-t border-taupe/35 bg-aubergine text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.2fr_0.75fr_0.85fr_0.75fr] lg:px-10">
        <div>
          <div className="[&_span]:!text-white [&_span+span]:!text-white/62">
            <LogoWordmark />
          </div>
          <p className="mt-6 max-w-sm text-base leading-7 text-white/72">
            Helping quiet women leaders be recognised as ready for promotion, bigger roles, and greater influence.
          </p>
          <div className="mt-7">
            <ButtonLink href="/contact" variant="light">
              Book a Conversation
            </ButtonLink>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-lavender-pale">Navigation</h2>
          <nav className="mt-5 grid gap-3" aria-label="Footer navigation">
            {footerNav.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-white/72 transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-lavender-pale">Work With Me</h2>
          <ul className="mt-5 grid gap-3 text-sm text-white/72">
            {workItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-lavender-pale">Connect</h2>
          <div className="mt-5 grid gap-3 text-sm text-white/72">
            <Link href="#" className="transition hover:text-white">
              LinkedIn
            </Link>
            <Link href="mailto:hello@quiettoquite.com" className="transition hover:text-white">
              hello@quiettoquite.com
            </Link>
            <Link href="/contact" className="transition hover:text-white">
              Book a Discovery Call
            </Link>
          </div>
          <div className="mt-8 grid gap-3 text-sm text-white/48">
            <Link href="#" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="#" className="transition hover:text-white">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/12 px-5 py-5 text-center text-sm text-white/52">
        © Quiet to Quite™. All rights reserved.
      </div>
    </footer>
  );
}
