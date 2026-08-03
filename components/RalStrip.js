// Decorative RAL swatch strip — powder coating offers any RAL color.
const swatches = [
  { code: "9005", hex: "#0e0e10" },
  { code: "7016", hex: "#383e42" },
  { code: "9006", hex: "#a5a8a6" },
  { code: "9016", hex: "#f1f0ea" },
  { code: "8017", hex: "#45322e" },
  { code: "3020", hex: "#c1121c" },
  { code: "2004", hex: "#e75b12" },
  { code: "1023", hex: "#f8c000" },
  { code: "6005", hex: "#114232" },
  { code: "5010", hex: "#0e294b" },
];

export default function RalStrip({ withLabels = false }) {
  return (
    <div className="w-full">
      <div className="grid grid-cols-5 sm:grid-cols-10">
        {swatches.map((s) => (
          <div key={s.code} className="group relative aspect-square" style={{ backgroundColor: s.hex }}>
            {withLabels && (
              <span className="absolute inset-x-0 bottom-1 text-center font-mono text-[0.55rem] text-white/70 mix-blend-difference">
                {s.code}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
