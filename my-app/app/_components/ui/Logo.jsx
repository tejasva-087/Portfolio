import Link from "next/link";

export default function Logo({ href = "/", className = "" }) {
  return (
    <Link
      href={href}
      aria-label="tejuss.me home"
      className={`inline-flex items-center gap-2 cursor-pointer select-none rounded-lg border-2 border-neutral-900 bg-neutral-50 px-3 py-1.5 font-black text-lg tracking-tight text-neutral-900 shadow-[3px_3px_0px_var(--color-neutral-900)] transition-all hover:translate-y-0.5 hover:shadow-[1px_1px_0px_var(--color-neutral-900)] dark:border-neutral-50 dark:bg-neutral-900 dark:text-neutral-50 dark:shadow-[3px_3px_0px_var(--color-neutral-50)] dark:hover:shadow-[1px_1px_0px_var(--color-neutral-50)] ${className} w-fit`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 108.83 108.83"
        className="h-5 w-5 shrink-0 fill-neutral-900 dark:fill-neutral-50"
        aria-hidden="true"
      >
        <path d="M0,54.41h108.83v1.34c-.71,29.44-24.8,53.08-54.41,53.08S0,84.47,0,54.41Z" />
        <path d="M19.47,19.45h69.9v.86c-.46,18.91-15.93,34.09-34.94,34.09S19.47,38.76,19.47,19.45Z" />
        <path d="M34.97,0h38.9v.48c-.25,10.52-8.86,18.98-19.45,18.98S34.97,10.74,34.97,0Z" />
      </svg>

      <span className="inline-flex items-baseline leading-none">
        <span>tejuss</span>
        <span className="text-neutral-400 dark:text-neutral-500">.</span>
        <span className="font-bold text-base">me</span>
      </span>
    </Link>
  );
}
