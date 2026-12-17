// The fourth official's board: a 5x7 dot matrix drawn as round-capped zero-length strokes.
const FONT: Record<string, string[]> = {
  "0": ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00110", "01000", "10000", "11111"],
  "3": ["01110", "10001", "00001", "00110", "00001", "10001", "01110"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  "5": ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  "6": ["01110", "10000", "10000", "11110", "10001", "10001", "01110"],
  "7": ["11111", "00001", "00010", "00010", "00100", "00100", "00100"],
  "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  "9": ["01110", "10001", "10001", "01111", "00001", "00001", "01110"],
  "-": ["00000", "00000", "00000", "01110", "00000", "00000", "00000"],
  " ": ["00000", "00000", "00000", "00000", "00000", "00000", "00000"],
  ":": ["0", "0", "1", "0", "1", "0", "0"],
};

export function Led({ text, color, className }: { text: string; color: string; className?: string }) {
  let x = 0;
  let on = "";
  let off = "";
  for (const char of text) {
    const rows = FONT[char] ?? FONT["-"];
    rows.forEach((row, y) => {
      [...row].forEach((bit, i) => {
        const dot = `M${x + i + 0.5} ${y + 0.5}h0`;
        if (bit === "1") on += dot;
        else off += dot;
      });
    });
    x += rows[0].length + 1;
  }
  return (
    <svg viewBox={`0 0 ${x - 1} 7`} className={className} aria-hidden="true" focusable="false">
      <path d={off} stroke="#fff" strokeOpacity={0.07} strokeWidth={0.78} strokeLinecap="round" />
      <path d={on} stroke={color} strokeWidth={0.84} strokeLinecap="round" />
    </svg>
  );
}
