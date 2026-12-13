export function normalizePhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  const local = digits.length >= 10 ? digits.slice(-10) : digits;
  return local.length === 10 ? local : null;
}
