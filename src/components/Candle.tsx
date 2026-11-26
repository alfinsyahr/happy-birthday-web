export default function Candle({ lit }: { lit: boolean }) {
  return (
    <div
      aria-hidden
      className="relative flex h-44 w-24 flex-col items-center justify-end"
    >
      {/* cahaya hangat di sekitar api */}
      <div
        className={`pointer-events-none absolute -top-14 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full transition-opacity duration-[1600ms] ${
          lit ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(circle, rgba(242,201,139,0.35) 0%, rgba(242,201,139,0.08) 40%, transparent 70%)",
        }}
      />
      <div className={`flame ${lit ? "flame-on" : "flame-off"}`} />
      {!lit && <span className="smoke" />}
      <div className="h-3 w-[2px] bg-[#3b2f33]" />
      <div className="h-24 w-6 rounded-sm bg-gradient-to-b from-[#f3dcd6] to-[#d9a9ab]" />
    </div>
  );
}
