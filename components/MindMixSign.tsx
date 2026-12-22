const BRAIN =
  "M29 13c-4-3-10-2-12 2-5 0-8 4-7 9-4 2-4 9 0 11-2 5 1 10 6 11 1 4 7 6 13 3zM35 13c4-3 10-2 12 2 5 0 8 4 7 9 4 2 4 9 0 11 2 5-1 10-6 11-1 4-7 6-13 3zM29 30c-4 0-7 2-7 5M35 30c4 0 7 2 7 5";

/** Подпись разработчика, вариант для тёмного фона. */
export function MindMixSign() {
  return (
    <a
      href="https://mindmix.site/ru/"
      target="_blank"
      rel="noopener"
      className="inline-flex max-w-full items-center gap-[0.6em] whitespace-nowrap rounded-full border border-white/[0.18] bg-white/[0.04] px-[1em] py-[0.55em] font-display text-[clamp(12px,3.4vw,14px)] font-medium leading-tight text-[#d1d5db] transition-colors hover:border-[#a5b4fc] hover:bg-[#a5b4fc]/[0.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a5b4fc]"
    >
      <svg className="h-[1.5em] w-[1.5em] flex-none" viewBox="0 0 64 64" aria-hidden="true">
        <linearGradient id="mm-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2563eb" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
        <rect width="64" height="64" rx="15" fill="url(#mm-g)" />
        <path
          d={BRAIN}
          fill="none"
          stroke="#fff"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>
        Разработано в <b className="font-bold text-[#a5b4fc]">MindMix.site</b>
      </span>
    </a>
  );
}
