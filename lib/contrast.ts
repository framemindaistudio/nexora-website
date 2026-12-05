/** WCAG 2.2 contrast ratio between two hex colours. */
const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) =>
    c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export function contrast(fg: string, bg: string) {
  const [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
}

/** AA verdicts: body text 4.5, large text (≥24px, or ≥18.66px bold) 3.0, UI parts/graphics 3.0. */
export function verdict(ratio: number) {
  return {
    body: ratio >= 4.5,
    large: ratio >= 3,
    ui: ratio >= 3,
    aaa: ratio >= 7,
  };
}
