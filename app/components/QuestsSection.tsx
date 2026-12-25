import Window from "./Window";

const QUESTS = [
  "AI advisor at OPCO Advisory",
  "Writing on Substack",
  "Making little videos on Instagram and TikTok @dreamnotconsume",
  "Improv with Improvolution",
  "Completed RYT200 with Corepower (2024)",
  "Ex software engineer at Salesforce & ServiceNow",
  "Cal Poly SLO Computer Science",
  "UW Foster School of Business MBA",
];

/** "how i live my life": a hot-pink titled window holding one dashed list. */
export default function QuestsSection() {
  return (
    <section className="relative w-full px-6 pt-2 pb-12 sm:pt-3 sm:pb-16">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-12">
        <h2
          className="text-center font-bold lowercase"
          style={{
            fontSize: "clamp(1.25rem, 2.6vw, 1.875rem)",
            letterSpacing: "0.06em",
            color: "var(--color-paper)",
            textShadow: "3px 3px 0 var(--color-celestial-dusk)",
          }}
        >
          how i live my life
        </h2>

        <Window
          title="Quests"
          titleBarColor="var(--color-hot-pink)"
          titleColor="var(--color-paper)"
          className="w-full max-w-3xl"
          bodyClassName="p-4 sm:p-5"
        >
          <ul
            className="flex flex-col gap-2.5 px-4 py-4 sm:px-6 sm:py-5"
            style={{
              background: "var(--color-rose)",
              border: "2px solid var(--color-ink)",
              color: "var(--color-ink)",
              fontSize: "clamp(1rem, 1.35vw, 1.1rem)",
              lineHeight: 1.45,
            }}
          >
            {QUESTS.map((quest) => (
              <li key={quest} className="flex gap-3">
                <span aria-hidden="true">-</span>
                <span className="min-w-0 break-words">{quest}</span>
              </li>
            ))}
          </ul>
        </Window>
      </div>
    </section>
  );
}
