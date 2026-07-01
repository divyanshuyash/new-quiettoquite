import Link from "next/link";

export function LogoWordmark() {
  return (
    <Link href="/" className="group inline-flex items-center gap-3 leading-none" aria-label="Quiet to Quite by Jayita Roy home">
      <span className="flex h-11 w-11 items-center justify-center rounded-[6px] bg-plum font-serif text-[1.05rem] font-semibold text-white shadow-[0_12px_28px_rgba(138,78,255,0.24)] transition group-hover:-translate-y-0.5">
        Q/Q
      </span>
      <span className="flex flex-col">
        <span className="font-serif text-[1.25rem] font-semibold text-aubergine transition-colors group-hover:text-plum">
          Quiet to Quite™
        </span>
        <span className="mt-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-body">
          by Jayita Roy
        </span>
      </span>
    </Link>
  );
}
