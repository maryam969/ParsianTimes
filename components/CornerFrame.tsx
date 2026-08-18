export default function CornerFrame({
  children,
}: {
  children: React.ReactNode;
}) {
  const corner = (rotate: number) => (
    <svg
      viewBox="0 0 40 40"
      className="absolute w-6 h-6 md:w-8 md:h-8 text-gold"
      style={{ transform: `rotate(${rotate}deg)` }}
      aria-hidden="true"
    >
      <path
        d="M2 2 L2 16 M2 2 L16 2 M2 2 L14 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <circle cx="2" cy="2" r="1.4" fill="currentColor" />
    </svg>
  );

  return (
    <div className="relative p-3">
      <div className="absolute top-0 left-0">{corner(0)}</div>
      <div className="absolute top-0 right-0">{corner(90)}</div>
      <div className="absolute bottom-0 right-0">{corner(180)}</div>
      <div className="absolute bottom-0 left-0">{corner(270)}</div>
      {children}
    </div>
  );
}
