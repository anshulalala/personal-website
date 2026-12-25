import Link from "next/link";

/** Decorative, so hidden from screen readers. */
const SPARKLE = "‧₊˚♪ 𝄞₊˚⊹";

const linkClass =
  "py-2.5 underline decoration-dotted underline-offset-[6px] hover:text-[var(--color-moon)]";

/** Greeting and links, set straight on the sky at the very top of the homepage. */
export default function TopBar() {
  return (
    <nav
      aria-label="Main"
      className="flex min-h-14 w-full max-w-5xl flex-wrap items-center gap-x-8 px-3.5 py-2 font-bold text-[var(--color-paper)] md:px-5 md:py-0"
    >
      {/* The line is about 22em wide: shrink it on phones so it always fits. */}
      <span className="w-full text-[length:min(1rem,calc((100vw-3.5rem)/22.5))] whitespace-nowrap md:mr-auto md:w-auto md:text-[length:inherit]">
        <span aria-hidden="true">{SPARKLE} </span>
        Glad you found me
        <span aria-hidden="true"> {SPARKLE}</span>
      </span>
      <Link href="/holiday-zine/" className={linkClass}>
        Holiday Card
      </Link>
      <a
        href="https://anshulalala.substack.com/"
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        Writing
      </a>
    </nav>
  );
}
