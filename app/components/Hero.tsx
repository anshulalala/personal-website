import CelestialBackdrop from "./CelestialBackdrop";
import TiltCard from "./TiltCard";
import Constellation, { CONSTELLATIONS } from "./Constellation";

export default function Hero() {
  return (
    <section className="relative flex min-h-[34vh] w-full items-center justify-center overflow-hidden px-6 py-12 sm:min-h-[48vh] sm:py-16">
      <CelestialBackdrop />
      <Constellation
        data={CONSTELLATIONS.pink}
        className="pointer-events-none absolute left-[4%] top-1/2 hidden w-[clamp(260px,30vw,440px)] -translate-y-1/2 md:block"
      />
      <Constellation
        data={CONSTELLATIONS.gold}
        className="pointer-events-none absolute right-[5%] top-[36%] hidden w-[clamp(220px,25vw,380px)] md:block"
      />

      <div className="relative z-10 flex flex-col items-center text-center">
        <div
          className="animate-[float_8s_ease-in-out_infinite]"
          style={{ animationDelay: "-2.8s" }}
        >
          <TiltCard />
        </div>

        <h1
          className="mt-12 font-display leading-[0.92] tracking-tight text-[var(--color-paper)]"
          style={{
            fontSize: "clamp(1.96rem, 6.86vw, 5.88rem)",
            textShadow:
              "4px 4px 0 var(--color-rose-deep), 8px 8px 0 var(--color-peach-deep)",
          }}
        >
          <span className="block animate-[float_8s_ease-in-out_infinite]">ANSHULA</span>
          <span
            className="mt-2 block animate-[float_8s_ease-in-out_infinite]"
            style={{ animationDelay: "1.4s" }}
          >
            SINGH
          </span>
        </h1>

        {/* Tagline hidden for now — uncomment to bring it back
        <p
          className="mt-12 max-w-xl text-[var(--color-paper)]"
          style={{
            fontFamily: "var(--font-body), Helvetica, Arial, sans-serif",
            fontVariationSettings: '"wght" 500, "ELGR" 1, "ELSH" 4',
            fontSize: "clamp(1.75rem, 2.75vw, 2.75rem)",
            letterSpacing: "0.04em",
            textShadow: "2px 2px 0 var(--color-celestial-dusk)",
          }}
        >
          &quot;there&apos;s something interesting here.&quot;
        </p>
        */}
      </div>
    </section>
  );
}
