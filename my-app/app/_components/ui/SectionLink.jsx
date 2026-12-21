import Link from "next/link";

export default function SectionLink({
  href,
  children,
  className = "",
  bgHex,
  style,
  ...props
}) {
  const mergedStyle = {
    ...style,
    ...(bgHex ? { backgroundColor: bgHex } : {}),
  };

  return (
    <Link
      href={href}
      style={mergedStyle}
      className={`inline-flex items-center gap-2 cursor-pointer rounded-lg border-2 border-neutral-900 px-3 py-1.5 text-sm font-bold text-neutral-900 shadow-[3px_3px_0px_var(--color-neutral-900)] transition-all hover:translate-y-0.5 hover:shadow-[1px_1px_0px_var(--color-neutral-900)] ${
        bgHex ? "" : "bg-neutral-50"
      } ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}
