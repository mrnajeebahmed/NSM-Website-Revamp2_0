import { lockupViewBox, markBlue, markPaths, markViewBox, wordmarkPath } from "@/lib/brand";

export function Mark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox={markViewBox} className={className} aria-hidden="true">
      {markPaths.map((d, index) => (
        <path key={index} fill={markBlue} d={d} />
      ))}
    </svg>
  );
}

export function Lockup({
  className = "h-10 w-auto",
  tone = "onDark",
}: {
  className?: string;
  tone?: "onDark" | "onLight" | "white";
}) {
  const text = tone === "onLight" ? "#0A0A0A" : "#FFFFFF";
  return (
    <svg viewBox={lockupViewBox} className={className} role="img" aria-label="NSM Technologies">
      {markPaths.map((d, index) => (
        <path key={index} fill={tone === "white" ? text : markBlue} d={d} />
      ))}
      <path fill={text} fillRule="evenodd" d={wordmarkPath} />
    </svg>
  );
}
