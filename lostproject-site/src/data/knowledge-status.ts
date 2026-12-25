export type KnowledgeFreshnessKind = 'new' | 'updated' | 'reference';

export interface KnowledgeFreshness {
  kind: KnowledgeFreshnessKind;
  label: string;
}

/**
 * Distinguishes a newly published article, a recently revised article,
 * and an established reference. Dates are compared at UTC-day precision so
 * build machines in different time zones do not produce different labels.
 */
export function getKnowledgeFreshness(
  pubDate: Date,
  updatedAt?: Date,
  now: Date = new Date(),
): KnowledgeFreshness {
  const day = 24 * 60 * 60 * 1000;
  const utcDay = (value: Date) =>
    Date.UTC(value.getUTCFullYear(), value.getUTCMonth(), value.getUTCDate());
  const ageInDays = (value: Date) =>
    Math.floor((utcDay(now) - utcDay(value)) / day);

  const hasLaterUpdate = Boolean(updatedAt && updatedAt.getTime() > pubDate.getTime());
  if (hasLaterUpdate && updatedAt && ageInDays(updatedAt) >= 0 && ageInDays(updatedAt) <= 30) {
    return { kind: 'updated', label: 'ĐÃ CẬP NHẬT' };
  }

  const publicationAge = ageInDays(pubDate);
  if (publicationAge >= 0 && publicationAge <= 14) {
    return { kind: 'new', label: 'MỚI' };
  }

  return { kind: 'reference', label: 'BÀI NỀN' };
}

export function formatKnowledgeDate(value: Date): string {
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(value);
}
