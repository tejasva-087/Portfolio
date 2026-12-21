import { Plus_Jakarta_Sans, Gloria_Hallelujah } from "next/font/google";

import "./_styles/globals.css";

import SplitCurtainIntro from "./_components/SplitCurtainIntro";
import Navbar from "./_components/NavigationBar";

const gloriaHallelujah = Gloria_Hallelujah({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-gloria",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata = {
  title: "Tejasva Khandelwal | Web Developer & Designer",
  description:
    "Portfolio website of Tejasva Khandelwal. A Fullstack web developer & designer with interest in AI engineering.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${gloriaHallelujah.variable}`}
    >
      <body className="bg-neutral-50 font-sans text-neutral-900 antialiased transition-colors">
        <SplitCurtainIntro duration={900} />
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-2 sm:gap-8 sm:px-6 lg:max-w-5xl">
          <Navbar />
          {children}
        </div>
      </body>
    </html>
  );
}
