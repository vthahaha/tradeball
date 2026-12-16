import type { Metadata } from "next";
import { Anybody, Archivo, Barlow_Condensed, Barlow_Semi_Condensed, Big_Shoulders, Bodoni_Moda, Bungee, Kaushan_Script, Mr_Dafoe, Permanent_Marker, Yuji_Boku } from "next/font/google";
import { Nav } from "@/components/Nav";
import { getCurrentUser } from "@/lib/session";
import { pendingIncomingCount } from "@/lib/trades";
import "./globals.css";

// Ticket print: a wide variable grotesk for display, a plain grotesk for everything else.
// Both are variable on width, so condensed labels are the same family at a narrower stretch.
const display = Anybody({ variable: "--font-display", subsets: ["latin", "latin-ext"], axes: ["wdth"] });
const body = Archivo({ variable: "--font-body", subsets: ["latin", "latin-ext"], axes: ["wdth"] });
// Marker-style script, for the name on Thanksgiving cards.
const sign = Mr_Dafoe({ variable: "--font-sign", subsets: ["latin", "latin-ext"], weight: "400" });
// Engraved-plate numerals, for the Finals year on Best of the Best cards.
const engrave = Bodoni_Moda({ variable: "--font-engrave", subsets: ["latin"], style: "italic", weight: "700" });

// Card print (cards only; the app shell keeps the ticket faces above): a slanted condensed grotesk
// for names and set marks, as stamped on sports cards; a semi-condensed for the small print and
// card backs; varsity block numerals for ratings and card numbers, as on a jersey.
const cardName = Barlow_Condensed({
  variable: "--font-card-name",
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700", "800", "900"],
  style: ["normal", "italic"],
});
const cardSmall = Barlow_Semi_Condensed({ variable: "--font-card-small", subsets: ["latin", "latin-ext"], weight: ["500", "600", "700"] });
// ratings and card numbers: a tall, heavy athletic numeral, like the big rating on a player card.
// Only the 800 cut is loaded, so every rule that asks for a lighter weight still gets it.
const cardNum = Big_Shoulders({ variable: "--font-card-num", subsets: ["latin"], weight: "800" });
// Golden Boy: a fast brush script for the wordmark, sprayed in gold like a breakout headline, and a
// street-sign block for the U-22 badge. Cards only, latin only: each is used on one set.
const gbScript = Kaushan_Script({ variable: "--font-gb-script", subsets: ["latin"], weight: "400" });
const gbBlock = Bungee({ variable: "--font-gb-block", subsets: ["latin"], weight: "400" });
// Cult Classic: a thick felt-tip marker, for the name a fan wrote on their sign.
const ccMarker = Permanent_Marker({ variable: "--font-cc-marker", subsets: ["latin"], weight: "400" });
// Lunar New Year: a Japanese brush face, for the year's animal in calligraphy and the wordmark.
// Not preloaded: the browser fetches only the slices holding the characters the cards use.
const lnyBrush = Yuji_Boku({ variable: "--font-lny-brush", subsets: ["latin"], weight: "400", preload: false });

export const metadata: Metadata = {
  title: "Gate 7",
  description: "Open free NBA, Champions League, NFL, MLB, NHL and League of Legends Worlds card packs and trade with friends.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const user = await getCurrentUser();
  const pendingTrades = user ? await pendingIncomingCount(user.id) : 0;
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${sign.variable} ${engrave.variable} ${cardName.variable} ${cardSmall.variable} ${cardNum.variable} ${gbScript.variable} ${gbBlock.variable} ${ccMarker.variable} ${lnyBrush.variable} h-full antialiased`}>
      <head>
        {/* Only the twelve zodiac characters on Lunar New Year seals (text= subsets the font) */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- root layout: loads on every page */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@900&display=swap&text=%E9%BC%A0%E7%89%9B%E8%99%8E%E8%B2%93%E9%BE%8D%E8%9B%87%E9%A6%AC%E7%BE%8A%E7%8C%B4%E9%9B%9E%E7%8B%97%E8%B1%AC"
        />
      </head>
      <body className="flex min-h-full flex-col">
        <Nav username={user?.username ?? null} pendingTrades={pendingTrades} />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-28 pt-6 sm:pb-16">{children}</main>
      </body>
    </html>
  );
}
