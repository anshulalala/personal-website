import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const LINKEDIN = "https://www.linkedin.com/in/anshula-singh/";
const SUBSTACK = "https://anshulalala.substack.com/";

const dotted =
  "border-b-[1.5px] border-dotted border-current hover:bg-[var(--color-prelude-bar)]";

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={dotted}>
      {children}
    </a>
  );
}

/** Portrait + about me. A native <details>, so folding needs no JavaScript. */
export default function Prelude() {
  return (
    <details open className="prelude-box group w-full max-w-5xl">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between bg-[var(--color-prelude-bar)] px-3.5 text-[var(--color-prelude-blue)] group-open:border-b-[1.5px] group-open:border-dotted group-open:border-[#111] md:px-5 [&::-webkit-details-marker]:hidden">
        Prelude
        <span
          aria-hidden="true"
          className="-rotate-90 border-x-12 border-t-12 border-x-transparent border-t-current transition-transform group-open:rotate-0 motion-reduce:transition-none"
        />
      </summary>

      <div className="grid gap-x-10 gap-y-6 px-3.5 pt-5 pb-8 md:grid-cols-[240px_minmax(0,1fr)] md:px-5 md:pt-6 md:pb-10">
        <div>
          <Image
            src="/portrait-pixel.webp"
            alt="Pixel art portrait of Anshula wearing headphones"
            width={400}
            height={400}
            loading="eager"
            decoding="sync"
            className="mb-3.5 size-32 md:size-42"
          />
          <h1 className="font-bold">
            <External href={LINKEDIN}>Anshula Singh</External>
          </h1>
          <p>Advisor and builder</p>
        </div>

        <div className="space-y-[1.1em]">
          <p>
            Hi! I&rsquo;m Anshula. I am an engineer and a dreamer. I build things and back
            founders, and I <External href={SUBSTACK}>write</External> in my spare time. I
            started out in internal ventures at some big B2B tech companies and that led me to{" "}
            <External href={LINKEDIN}>startups and venture</External>.
          </p>
          <p>
            In 2026 I walked across France and Spain on the{" "}
            <Link href="/holiday-zine/" className={dotted}>
              Camino de Santiago
            </Link>
            , then decided to call New York City my home. These days I&rsquo;m working as an AI
            Advisor to PE firms and corporations, creating videos, performing improv, and dancing.
          </p>
        </div>
      </div>
    </details>
  );
}
