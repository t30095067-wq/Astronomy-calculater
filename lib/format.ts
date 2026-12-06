// Number formatting helpers.

/** Format a number with up to 6 significant digits, in a student-friendly way. */
export function fmtNum(x: number): string {
  if (!isFinite(x)) return String(x);
  if (x === 0) return '0';
  const ax = Math.abs(x);
  if (ax >= 1e7 || ax < 1e-5) {
    return x
      .toExponential(5)
      .replace(/\.?0+e/, 'e')
      .replace('e+', 'e');
  }
  const s = x.toPrecision(6);
  if (s.includes('e')) return x.toExponential(5).replace(/\.?0+e/, 'e');
  return String(parseFloat(s));
}

/** Parse a user-entered number. Accepts "3", "3.5", "-2", "1e3", "1,000", "½"? no. */
export function parseNumber(text: string): number | null {
  const t = text.trim().replace(/,/g, '');
  if (t === '') return null;
  const n = Number(t);
  if (!isFinite(n)) return null;
  return n;
}
