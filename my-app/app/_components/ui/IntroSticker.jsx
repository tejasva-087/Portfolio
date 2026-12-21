export default function IntroSticker() {
  return (
    <div className="group w-56 -rotate-3 overflow-hidden rounded-xl border-[5px] border-red-500 bg-neutral-50 shadow-[6px_6px_0px_var(--color-neutral-900)] select-none transition-all duration-300 hover:rotate-0 hover:shadow-[8px_8px_0px_var(--color-neutral-900)] sm:w-64 lg:w-72">
      <div className="bg-red-500 py-2 text-center leading-none text-neutral-50 sm:py-2.5">
        <p className="text-2xl font-black uppercase tracking-wide sm:text-3xl">
          Hello
        </p>
        <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.22em] sm:text-xs">
          my name is
        </p>
      </div>
      <div className="flex min-h-24 items-center justify-center bg-neutral-50 px-4 py-4 sm:min-h-28 sm:px-5 sm:py-5">
        <h3 className="-rotate-1 text-center font-gloria text-2xl leading-snug text-neutral-900 transition-transform duration-300 group-hover:rotate-0 sm:text-3xl">
          Tejasva Khandelwal
        </h3>
      </div>
      <div className="h-2.5 bg-red-500 sm:h-3" />
    </div>
  );
}
