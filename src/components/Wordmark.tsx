export function Wordmark({ square = "bg-orange" }: { square?: string }) {
  return (
    <span className="font-display text-[clamp(0.9375rem,4.7vw,1.375rem)] leading-none font-extrabold tracking-[-0.03em] whitespace-nowrap">
      Muhammad Usman Khan
      <span aria-hidden className={`ml-[0.12em] inline-block size-[0.3em] ${square}`} />
    </span>
  );
}
