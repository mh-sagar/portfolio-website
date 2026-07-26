// An ascending sparkline that embodies "growth" — the signature visual element of the hero.
// Built as pure inline SVG so it needs no external chart library.
const GrowthChart = () => {
  const points = [
    { x: 20, y: 210 },
    { x: 90, y: 195 },
    { x: 160, y: 170 },
    { x: 230, y: 175 },
    { x: 300, y: 120 },
    { x: 370, y: 95 },
    { x: 440, y: 40 },
  ];

  const path = points
    .map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`))
    .join(' ');

  const areaPath = `${path} L ${points[points.length - 1].x} 240 L ${points[0].x} 240 Z`;

  return (
    <div className="relative w-full max-w-[480px] mx-auto">
      <svg viewBox="0 0 480 260" className="w-full h-auto overflow-visible">
        <defs>
          <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2FE28F" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#2FE28F" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Horizontal gridlines */}
        {[40, 100, 160, 220].map((y) => (
          <line key={y} x1="0" y1={y} x2="480" y2={y} stroke="#232B36" strokeWidth="1" />
        ))}

        <path d={areaPath} fill="url(#growthFill)" />
        <path d={path} fill="none" stroke="#2FE28F" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="animate-draw" />

        {/* Endpoint glowing dot */}
        <circle cx={points[points.length - 1].x} cy={points[points.length - 1].y} r="14" fill="#2FE28F" opacity="0.2" className="animate-pulse-dot" />
        <circle cx={points[points.length - 1].x} cy={points[points.length - 1].y} r="5" fill="#2FE28F" />

        {/* Data annotation callouts */}
        <g className="font-mono">
          <text x="300" y="105" fill="#FFB84D" fontSize="11">28K leads / 6mo</text>
          <text x="150" y="160" fill="#7C8798" fontSize="11">14K community</text>
          <text x="330" y="30" fill="#2FE28F" fontSize="12" fontWeight="600">86.5M BDT</text>
        </g>
      </svg>
    </div>
  );
};

export default GrowthChart;
