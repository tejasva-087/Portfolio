import SocialLinks from "./_components/SocialLinks";
import IntroSticker from "./_components/ui/IntroSticker";
import Tag from "./_components/ui/Tag";
import LanyardCard from "./_components/LanyardCard";

function page() {
  return (
    <main className="">
      <section className="flex flex-col items-center gap-6 text-center lg:flex-row lg:items-center lg:gap-12 lg:text-left px-8 py-14 sm:px-6 border-b-2 border-neutral-900">
        <div className="shrink-0">
          <IntroSticker />
        </div>
        <div className="flex flex-col items-center gap-3 lg:items-start">
          <h1 className="text-3xl font-black uppercase leading-[1.05] tracking-tight text-neutral-900 sm:text-5xl lg:text-5xl">
            Full-Stack <span className="text-red-500">AI Engineer</span>
            <br />
            &amp;
            <span className="text-red-500"> Designer</span>
          </h1>
          <p className="max-w-md text-sm font-medium leading-relaxed text-neutral-600 sm:text-base">
            I build cool stuff for the web from scratch. That usually means
            writing code, designing UIs, and playing with AI.
          </p>
          <SocialLinks className="justify-center lg:justify-start" />
        </div>
      </section>

      <section
        id="about"
        className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-12 sm:px-6 md:grid-cols-3 lg:py-16"
      >
        <div className="md:col-span-2">
          {/* Section Heading & Bio */}
          <div className="mb-8 flex items-center gap-3">
            <Tag>01</Tag>
            <h2 className="text-3xl font-black uppercase tracking-tight text-neutral-900 sm:text-4xl">
              About <span className="text-red-500">Me</span>
            </h2>
          </div>

          <div className="bg-neutral-50">
            <p className="mb-4 text-lg font-bold leading-snug text-neutral-900 sm:text-xl">
              I&apos;m Tejasva Khandelwal — a product builder, interface
              designer, and applied AI maker based in India.
            </p>
            <p className="mb-2 text-sm font-medium leading-relaxed text-neutral-600 sm:text-base">
              I like taking rough concepts from early wireframes to live,
              fast-feeling software with solid data foundations underneath.
            </p>
            <p className="mb-2 text-sm font-medium leading-relaxed text-neutral-600 sm:text-base">
              I aim to craft tools that feel intentional and genuinely useful,
              while growing into a sharp interactive-media creator and visual
              artist along the way.
            </p>
            <p className="text-sm font-medium leading-relaxed text-neutral-600 sm:text-base">
              My rule of thumb is simple: first make it exist, then make it
              better. Outside of work, I stay grounded through movement, quiet
              experiments, and a healthy dose of curiosity.
            </p>

            {/* Quick Highlight Tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {["Full-Stack Dev", "UI/UX Design", "Applied AI", "Game Dev"].map(
                (tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ),
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Lanyard Box */}
        <div className="relative h-[340px] overflow-hidden rounded-xl border-2 border-neutral-900 bg-red-500 shadow-[5px_5px_0px_var(--color-neutral-900)] md:h-auto md:min-h-full">
          <LanyardCard />
        </div>
      </section>
    </main>
  );
}

export default page;
