export function formatPrice(rub: number): string {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(rub);
}

export function pluralizeDays(n: number): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n} день`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} дня`;
  return `${n} дней`;
}

export function directionLabel(d: 'RU_TO_CN' | 'CN_TO_RU'): string {
  return d === 'RU_TO_CN' ? 'Россия → Китай' : 'Китай → Россия';
}

export function directionShort(d: 'RU_TO_CN' | 'CN_TO_RU'): string {
  return d === 'RU_TO_CN' ? 'РФ → КНР' : 'КНР → РФ';
}
