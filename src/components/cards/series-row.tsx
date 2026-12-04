import { DotIcon } from 'lucide-react';
import Link from 'next/link';

import { Icon } from '@/components/icon';
import { SeriesStatus } from '@/lib/constants';
import { formatReadingTime } from '@/lib/format';

import { ContentRow, ContentRowFigure, ContentRowTitle } from './content-row';
import { SeriesStatusBadge } from './series-status-badge';

import type { HeadingLevel } from './content-row';
import type { SeriesIndex } from '@/types';
import type { ComponentProps } from 'react';

interface Props extends Omit<ComponentProps<'article'>, 'children'> {
  series: SeriesIndex;
  headingLevel?: HeadingLevel;
}

export function SeriesRow({ series, headingLevel, ...props }: Props) {
  const postCount = series.posts.length;
  const postsLabel = postCount === 1 ? 'post' : 'posts';
  const lastPost = series.posts.at(-1);
  const isOngoing = series.status !== SeriesStatus.COMPLETE;

  const aside = <ContentRowFigure value={String(postCount).padStart(2, '0')} label={postsLabel} />;

  return (
    <ContentRow aside={aside} {...props}>
      <ContentRowTitle href={`/series/${series.slug}`} headingLevel={headingLevel}>
        {series.title}
      </ContentRowTitle>

      <p className='mt-1 max-w-xl text-sm/relaxed text-muted-foreground'>{series.description}</p>

      {/* One segment per published post. The dashed one says the series is not over yet */}
      <div
        role='img'
        aria-label={`${postCount} ${postsLabel} publicados${isOngoing ? '; a série continua' : ''}`}
        className='mt-3.5 flex max-w-72 items-center gap-0.75'
      >
        {series.posts.map((post) => (
          <span key={post.slug} className='h-0.75 flex-1 rounded-full bg-orange-500' />
        ))}

        {isOngoing && <span className='h-0 flex-1 border-t-2 border-dashed border-border-strong' />}
      </div>

      <ul className='mt-2 flex flex-col gap-0.5 text-xs text-muted-foreground sm:flex-row sm:flex-wrap sm:items-center'>
        <li>
          <SeriesStatusBadge status={series.status} />
        </li>

        {postCount > 0 && (
          <li className='flex items-center'>
            <Icon iconNode={DotIcon} className='hidden sm:block' />
            <span>{formatReadingTime(series.readingTime)} de leitura</span>
          </li>
        )}

        {lastPost && (
          <li className='flex items-center'>
            <Icon iconNode={DotIcon} className='hidden sm:block' />
            <span>
              Último:{' '}
              <Link
                href={`/blog/${lastPost.slug}`}
                className='relative z-10 text-foreground underline decoration-border-strong decoration-dashed underline-offset-4 transition-colors hover:text-blue-600 dark:hover:text-blue-400'
              >
                {lastPost.title}
              </Link>
            </span>
          </li>
        )}
      </ul>
    </ContentRow>
  );
}
