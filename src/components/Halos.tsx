/** Slow-drifting colour halos. `fixed` = behind the whole page; otherwise fills its (relative, isolated) section. */
export default function Halos({ colors, opacity = 0.3, fixed = false }: { colors: string[]; opacity?: number; fixed?: boolean }) {
  const spots = [
    { top: "-10%", left: "-15%", size: "70vmax", anim: "drift-a 26s" },
    { top: "35%", left: "55%", size: "60vmax", anim: "drift-b 32s" },
    { top: "70%", left: "-5%", size: "55vmax", anim: "drift-c 38s" },
    { top: "5%", left: "60%", size: "45vmax", anim: "drift-b 44s reverse" },
  ];
  return (
    <div aria-hidden className={`${fixed ? "fixed" : "absolute"} pointer-events-none inset-0 -z-10 overflow-hidden`} style={{ opacity }}>
      {colors.map((c, i) => {
        const s = spots[i % spots.length];
        return (
          <span
            key={i}
            className="halo absolute rounded-full"
            style={{
              top: s.top, left: s.left, width: s.size, height: s.size,
              background: `radial-gradient(circle at center, ${c} 0%, ${c}00 65%)`,
              animation: `${s.anim} ease-in-out infinite alternate`,
            }}
          />
        );
      })}
    </div>
  );
}
