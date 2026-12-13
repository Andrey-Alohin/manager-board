export function normalizePhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  const local = digits.length >= 10 ? digits.slice(-10) : digits;
  return /^0\d{9}$/.test(local) ? local : null;
}
export function normalizeEdrpou(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  return /^\d{8,10}$/.test(digits) ? digits : null;
}
