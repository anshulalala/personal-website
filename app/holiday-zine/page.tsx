import type { Metadata, Viewport } from "next";
import PixelSnow from "./PixelSnow";
import ZineViewer from "./ZineViewer";

const title = "Holiday Zine 2026 | Anshula Singh";
const description = "Take a walk with me: my 2026 holiday zine.";

export const metadata: Metadata = {
  metadataBase: new URL("https://anshula.io"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/holiday-zine/",
    images: [{ url: "/holiday-zine-2026/cover.jpg", width: 800, height: 1144 }],
  },
};

export const viewport: Viewport = { themeColor: "#fffdf0" };

export default function HolidayZinePage() {
  return (
    <main className="fixed inset-0 overflow-hidden bg-[#fffdf0]">
      <h1 className="sr-only">Holiday Zine 2026 by Anshula Singh</h1>
      <PixelSnow />
      <ZineViewer />
    </main>
  );
}
