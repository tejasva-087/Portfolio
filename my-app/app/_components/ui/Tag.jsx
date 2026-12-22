function Tag({ children }) {
  return (
    <div className="inline-block rounded-md border-2 border-neutral-900 px-3 py-1 text-xs font-black uppercase tracking-widest shadow-[3px_3px_0px_var(--color-neutral-900)]">
      {children}
    </div>
  );
}

export default Tag;
