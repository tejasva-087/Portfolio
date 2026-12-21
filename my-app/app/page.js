import SocialLinks from "./_components/SocialLinks";
import IntroSticker from "./_components/ui/IntroSticker";

function page() {
  return (
    <main className="">
      <section className="flex flex-col items-center gap-6 text-center lg:flex-row lg:items-center lg:gap-12 lg:text-left px-4 py-8 sm:px-6">
        <div className="shrink-0">
          <IntroSticker />
        </div>
        <div className="flex flex-col items-center gap-3 lg:items-start">
          <h1 className="text-3xl font-black uppercase leading-[1.05] tracking-tight text-neutral-900 sm:text-5xl lg:text-5xl">
            Full-Stack AI Engineer
            <br />
            <span className="text-red-500">&amp; Designer</span>
          </h1>
          <p className="max-w-md text-sm font-medium leading-relaxed text-neutral-600 sm:text-base">
            I build cool stuff for the web from scratch. That usually means
            writing code, designing UIs, and playing with AI.
          </p>
          <SocialLinks className="justify-center lg:justify-start" />
        </div>
      </section>
    </main>
  );
}

export default page;
