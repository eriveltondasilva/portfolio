import { describe, expect, it } from 'vitest';

import {
  formatDate,
  formatReadingTime,
  formatShortDate,
  getGitHubAvatarUrl,
  getListFormatter,
  getNameInitials,
  getUrlPathname,
} from './format';

import type { Author } from '@/types';

describe('formatDate', () => {
  it('should format an ISO date in Brazilian Portuguese', () => {
    expect(formatDate('2026-01-10', { dateStyle: 'long' })).toBe('10 de janeiro de 2026');
  });

  it('should not shift the day because of the local time zone', () => {
    expect(formatDate('2026-03-01', { dateStyle: 'long' })).toBe('1 de março de 2026');
  });

  it('should honor different options for the same date', () => {
    expect(formatDate('2026-01-10', { dateStyle: 'short' })).toBe('10/01/2026');
  });

  it('should use the medium style when no options are given', () => {
    expect(formatDate('2026-01-10')).toBe('10 de jan. de 2026');
  });

  it('should keep the default style when an option is explicitly undefined', () => {
    expect(formatDate('2026-01-10', { dateStyle: undefined })).toBe('10 de jan. de 2026');
  });

  it('should return a fallback message for an invalid date', () => {
    expect(formatDate('not-a-date')).toBe('Data inválida');
  });

  it('should return a fallback message for a date that does not exist', () => {
    expect(formatDate('2026-02-30')).toBe('Data inválida');
  });

  it('should return a fallback message for a timestamp with a UTC designator', () => {
    expect(formatDate('2026-01-10T00:00:00Z')).toBe('Data inválida');
  });

  it('should not hide conflicting options behind the invalid date message', () => {
    expect(() => formatDate('2026-01-10', { month: 'long' })).toThrow(TypeError);
  });
});

describe('formatShortDate', () => {
  it('should format as day, abbreviated month and year', () => {
    expect(formatShortDate('2026-01-10')).toBe('10 jan 2026');
  });

  it('should keep the leading zero of the day', () => {
    expect(formatShortDate('2026-03-01')).toBe('01 mar 2026');
  });

  it('should drop the dot of the abbreviated month', () => {
    expect(formatShortDate('2026-11-12')).not.toContain('.');
  });

  it('should return a fallback message for an invalid date', () => {
    expect(formatShortDate('not-a-date')).toBe('Data inválida');
  });
});

describe('getListFormatter', () => {
  it('should join two names with "e"', () => {
    expect(getListFormatter().format(['Ana', 'Bia'])).toBe('Ana e Bia');
  });

  it('should separate three names with commas and a final "e"', () => {
    expect(getListFormatter().format(['Ana', 'Bia', 'Caio'])).toBe('Ana, Bia e Caio');
  });

  it('should always return the same instance', () => {
    expect(getListFormatter()).toBe(getListFormatter());
  });
});

describe('formatReadingTime', () => {
  it('should show only minutes under one hour', () => {
    expect(formatReadingTime(45)).toBe('45 min');
  });

  it('should show only hours when minutes are zero', () => {
    expect(formatReadingTime(120)).toBe('2 h');
  });

  it('should show hours and minutes together', () => {
    expect(formatReadingTime(125)).toBe('2 h 5 min');
  });

  it('should handle zero minutes', () => {
    expect(formatReadingTime(0)).toBe('0 min');
  });

  it('should round fractional minutes', () => {
    expect(formatReadingTime(44.6)).toBe('45 min');
  });

  it('should carry a rounded-up minute into the next hour', () => {
    expect(formatReadingTime(59.6)).toBe('1 h');
  });

  it.each([-1, Number.NaN, Number.POSITIVE_INFINITY])(
    'should fall back to 0 min for the invalid value %s',
    (value) => {
      expect(formatReadingTime(value)).toBe('0 min');
    },
  );
});

describe('getNameInitials', () => {
  it('should return the initials of the first two words', () => {
    expect(getNameInitials('Erivelton Silva')).toBe('ES');
  });

  it('should ignore name particles', () => {
    expect(getNameInitials('João da Silva')).toBe('JS');
  });

  it('should ignore particles regardless of their case', () => {
    expect(getNameInitials('Maria DE Souza')).toBe('MS');
  });

  it('should keep short names that are not particles', () => {
    expect(getNameInitials('Li Wei')).toBe('LW');
  });

  it('should ignore words after the second one', () => {
    expect(getNameInitials('Ana Beatriz Costa')).toBe('AB');
  });

  it('should ignore extra whitespace and uppercase the result', () => {
    expect(getNameInitials('  ana   souza ')).toBe('AS');
  });

  it('should return one letter for a single name', () => {
    expect(getNameInitials('Ana')).toBe('A');
  });

  it('should return an empty string for an empty name', () => {
    expect(getNameInitials('')).toBe('');
  });

  it('should return an empty string when the name has only particles', () => {
    expect(getNameInitials('de da')).toBe('');
  });
});

describe('getUrlPathname', () => {
  it('should return the path without the leading slash', () => {
    expect(getUrlPathname('https://github.com/erivelton')).toBe('erivelton');
  });

  it('should drop the trailing slash', () => {
    expect(getUrlPathname('https://github.com/erivelton/')).toBe('erivelton');
  });

  it('should keep inner segments', () => {
    expect(getUrlPathname('https://linkedin.com/in/erivelton/')).toBe('in/erivelton');
  });

  it('should return an empty string for a URL without path', () => {
    expect(getUrlPathname('https://github.com/')).toBe('');
  });

  it('should throw for an invalid URL', () => {
    expect(() => getUrlPathname('not a url')).toThrow(TypeError);
  });
});

describe('getGitHubAvatarUrl', () => {
  it('should build the avatar URL with the default size', () => {
    const author = { socials: { github: 'https://github.com/erivelton/' } } as Author;

    expect(getGitHubAvatarUrl(author)).toBe('https://github.com/erivelton.png?size=40');
  });

  it('should use a custom size', () => {
    const author = { socials: { github: 'https://github.com/erivelton' } } as Author;

    expect(getGitHubAvatarUrl(author, 80)).toBe('https://github.com/erivelton.png?size=80');
  });

  it.each([0, -5, 12.5, Number.NaN])('should fall back to the default size for %s', (size) => {
    const author = { socials: { github: 'https://github.com/erivelton' } } as Author;

    expect(getGitHubAvatarUrl(author, size)).toBe('https://github.com/erivelton.png?size=40');
  });
});
