export type KnowledgeFreshnessKind = 'new' | 'updated' | 'reference';

export interface KnowledgeFreshness {
  kind: KnowledgeFreshnessKind;
  label: string;
}

const VIETNAM_TIME_ZONE = 'Asia/Ho_Chi_Minh';

/**
 * Distinguishes a newly published article, a recently substantively revised
 * article, and an established reference. Age windows follow the Vietnam
 * editorial timezone so static builds close to midnight remain consistent
 * with the date readers see on the site.
 */
export function getKnowledgeFreshness(
  pubDate: Date,
  updatedAt?: Date,
  now: Date = new Date(),
): KnowledgeFreshness {
  const day = 24 * 60 * 60 * 1000;
  const localDay = (value: Date) => {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: VIETNAM_TIME_ZONE,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(value);
    const part = (type: string) => Number(parts.find((item) => item.type === type)?.value);
    return Date.UTC(part('year'), part('month') - 1, part('day'));
  };
  const ageInDays = (value: Date) => Math.floor((localDay(now) - localDay(value)) / day);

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
  const hasTime = value.getUTCHours() !== 0 || value.getUTCMinutes() !== 0 || value.getUTCSeconds() !== 0;
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    ...(hasTime ? { hour: '2-digit', minute: '2-digit', hour12: false } : {}),
    timeZone: VIETNAM_TIME_ZONE,
  }).format(value);
}
