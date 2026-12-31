import { Temporal } from 'temporal-polyfill';

import { LOCALE } from '@/lib/constants';

import type { Author } from '@/types';

// ─────────────────────────────────────

const INVALID_DATE_LABEL = 'Data inválida';

const DEFAULT_DATE_OPTIONS = {
  dateStyle: 'medium',
} satisfies Intl.DateTimeFormatOptions;

const dateFormatters = new Map<string, Intl.DateTimeFormat>();

function getDateFormatter(options?: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  const definedOptions: Intl.DateTimeFormatOptions = Object.fromEntries(
    Object.entries(options ?? {}).filter(([, value]) => value !== undefined),
  );
  const mergedOptions = { ...DEFAULT_DATE_OPTIONS, ...definedOptions };
  const key = JSON.stringify(Object.entries(mergedOptions).sort(([a], [b]) => (a < b ? -1 : 1)));

  const cachedFormatter = dateFormatters.get(key);

  if (cachedFormatter) return cachedFormatter;

  const formatter = new Intl.DateTimeFormat(LOCALE, mergedOptions);
  dateFormatters.set(key, formatter);

  return formatter;
}

function parsePlainDate(date: string): Temporal.PlainDate | null {
  try {
    return Temporal.PlainDate.from(date);
  } catch (error) {
    if (error instanceof RangeError) return null;
    throw error;
  }
}

export function formatDate(date: string, options?: Intl.DateTimeFormatOptions): string {
  const parsedDate = parsePlainDate(date);

  return parsedDate ? getDateFormatter(options).format(parsedDate) : INVALID_DATE_LABEL;
}

const shortDateFormatter = new Intl.DateTimeFormat(LOCALE, {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});

export function formatShortDate(date: string): string {
  const parsedDate = parsePlainDate(date);

  if (!parsedDate) return INVALID_DATE_LABEL;

  const parts = shortDateFormatter.formatToParts(parsedDate);
  const valueOf = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? '';

  return `${valueOf('day')} ${valueOf('month').replace('.', '')} ${valueOf('year')}`;
}

// ─────────────────────────────────────

const listFormatter = new Intl.ListFormat(LOCALE, {
  style: 'long',
  type: 'conjunction',
});

export function getListFormatter(): Intl.ListFormat {
  return listFormatter;
}

// ─────────────────────────────────────

const MINUTES_IN_AN_HOUR = 60;

export function formatReadingTime(totalMinutes: number): string {
  if (!Number.isFinite(totalMinutes) || totalMinutes < 0) {
    return '0 min';
  }

  const roundedMinutes = Math.round(totalMinutes);
  const hours = Math.floor(roundedMinutes / MINUTES_IN_AN_HOUR);
  const minutes = roundedMinutes % MINUTES_IN_AN_HOUR;

  if (hours === 0) return `${minutes} min`;
  if (minutes === 0) return `${hours} h`;

  return `${hours} h ${minutes} min`;
}

// ─────────────────────────────────────

const NAME_PARTICLES = new Set(['da', 'de', 'do', 'das', 'dos', 'e']);

export function getNameInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter((word) => word.length > 0 && !NAME_PARTICLES.has(word.toLowerCase()))
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase();
}

export function getUrlPathname(url: string): string {
  return new URL(url).pathname.replace(/^\/+|\/+$/g, '');
}

const DEFAULT_AVATAR_SIZE = 40;

export function getGitHubAvatarUrl(author: Author, size = DEFAULT_AVATAR_SIZE): string {
  const username = getUrlPathname(author.socials.github);
  const safeSize = Number.isInteger(size) && size > 0 ? size : DEFAULT_AVATAR_SIZE;

  return `https://github.com/${username}.png?size=${safeSize}`;
}
