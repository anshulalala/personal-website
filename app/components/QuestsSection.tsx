import type { CSSProperties, ReactNode } from "react";
import Window from "./Window";

/**
 * "current quests" section.
 * Hot-pink titled window holding two celestial-blue sub-cards
 * (Main Quest, Side Quests).
 */
export default function QuestsSection() {
  return (
    <section className="relative w-full px-6 pt-2 pb-12 sm:pt-3 sm:pb-16">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-12">
        <h2
          className="text-center lowercase"
          style={{
            fontFamily: "var(--font-special-elite), Helvetica, Arial, sans-serif",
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
          bodyClassName="flex flex-col gap-5 p-5 sm:flex-row sm:gap-6 sm:p-6"
        >
          <QuestCard title="main quests">
            <QuestLine>
              investor, scout, builder, founder supporter, amateur writer
            </QuestLine>
            <QuestLine>
              UW MBA / Madrona Venture Group / Pioneer Square Labs 
            </QuestLine>
          </QuestCard>

          <QuestCard title="recent side quests i did">
            <QuestLine>
              Backpacked over 500 miles/800 kilometers across France and Spain
            </QuestLine>
            <QuestLine>
              Improv with Improvolutions
            </QuestLine>
            <QuestLine>
              Building @dreamnotconsume
            </QuestLine>
            <QuestLine>
              I completed RYT200 
            </QuestLine>
            <QuestLine>
              Ex engineer @ salesforce &amp; servicenow
            </QuestLine>
          </QuestCard>
        </Window>
      </div>
    </section>
  );
}

function QuestCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const cardStyle: CSSProperties = {
    background: "var(--color-rose)",
    border: "2px solid var(--color-ink)",
    boxShadow: "4px 4px 0 var(--color-ink)",
  };

  const titleStyle: CSSProperties = {
    fontFamily: "var(--font-special-elite), Helvetica, Arial, sans-serif",
    fontWeight: 700,
    fontSize: "clamp(1.05rem, 1.6vw, 1.25rem)",
    letterSpacing: "0.08em",
    color: "var(--color-ink)",
  };

  return (
    <div
      className="flex flex-1 flex-col gap-3 px-5 py-5 sm:px-6 sm:py-6"
      style={cardStyle}
    >
      <span className="lowercase" style={titleStyle}>
        {title}
      </span>
      <div className="flex flex-col gap-2.5">{children}</div>
    </div>
  );
}

function QuestLine({ children }: { children: ReactNode }) {
  return (
    <p
      className="lowercase"
      style={{
        fontFamily: "var(--font-open-sans), Helvetica, Arial, sans-serif",
        fontVariationSettings: '"wght" 500, "ELGR" 1, "ELSH" 4',
        fontSize: "clamp(0.95rem, 1.3vw, 1.05rem)",
        lineHeight: 1.45,
        letterSpacing: "0.04em",
        color: "var(--color-ink)",
      }}
    >
      {children}
    </p>
  );
}
