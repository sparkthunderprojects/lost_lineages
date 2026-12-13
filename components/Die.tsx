const PIPS: Record<number, number[]> = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
const FINAL: Record<number, string> = {
  1: "rotateX(0) rotateY(0)", 6: "rotateY(180deg)", 3: "rotateY(-90deg)", 4: "rotateY(90deg)", 2: "rotateX(-90deg)", 5: "rotateX(90deg)",
};
export function Die({ value }: { value: number }) {
  return (
    <div className="die" role="img" aria-label={`Rolled ${value}`}>
      <div className="cube" style={{ ["--fin" as string]: FINAL[value] }}>
        {[1, 2, 3, 4, 5, 6].map((f) => (
          <div key={f} className={`f f${f}`}>{Array.from({ length: 9 }, (_, i) => <i key={i} className={PIPS[f].includes(i) ? "p" : ""} />)}</div>
        ))}
      </div>
    </div>
  );
}
