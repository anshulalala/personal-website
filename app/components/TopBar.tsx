import Link from "next/link";

const linkClass =
  "py-2.5 underline decoration-dotted underline-offset-[6px] hover:text-[var(--color-ink)]";

/** Slim greeting bar at the very top of the homepage. */
export default function TopBar() {
  return (
    <nav
      aria-label="Main"
      className="prelude-box flex min-h-14 w-full max-w-5xl flex-wrap items-center gap-x-8 px-3.5 py-2 text-[var(--color-prelude-blue)] md:px-5 md:py-0"
    >
      <span className="w-full md:mr-auto md:w-auto">Glad you found me</span>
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
