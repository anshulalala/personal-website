import CelestialBackdrop from "./CelestialBackdrop";
import Constellation, { CONSTELLATIONS } from "./Constellation";
import Moon from "./Moon";
import Prelude from "./Prelude";
import TopBar from "./TopBar";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden px-3.5 pt-4 pb-10 md:px-6 md:pt-7">
      <CelestialBackdrop />

      <div className="prelude-type relative z-10 flex flex-col items-center">
        <TopBar />

        {/* Open strip of sky between the two boxes. Constellations are desktop-only. */}
        <div
          aria-hidden="true"
          className="pointer-events-none flex h-33 w-full max-w-[1320px] items-center justify-center text-[var(--color-moon)] md:h-51 md:justify-between"
        >
          <Constellation data={CONSTELLATIONS.pink} className="hidden w-[clamp(180px,17vw,240px)] md:block" />
          <div className="animate-drift">
            <Moon className="size-22 md:size-30" />
          </div>
          <Constellation data={CONSTELLATIONS.gold} className="hidden w-[clamp(180px,17vw,240px)] md:block" />
        </div>

        <Prelude />
      </div>
    </section>
  );
}
