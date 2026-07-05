export default function HexPattern({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 bg-hex-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_70%)] ${className}`}
    />
  );
}
