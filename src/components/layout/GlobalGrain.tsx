import grainAsset from "@/assets/grain.jpg";

/** Full-viewport film grain overlay with subtle blend. */
export function GlobalGrain() {
  const grainUrl = typeof grainAsset === "string" ? grainAsset : grainAsset.src;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[100] mix-blend-overlay opacity-[0.14]"
      style={{
        backgroundImage: `url(${grainUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}
