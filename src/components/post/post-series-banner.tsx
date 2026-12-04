import { cn } from 'cn';
import { LayersIcon } from 'lucide-react';
import Link from 'next/link';

import { getSeriesBySlug } from '@/lib/blog/series';
import { SeriesStatus } from '@/lib/constants';

import { PostSection } from './post-section';

interface Props {
  slug?: string;
  order?: number;
}

export function PostSeriesBanner({ slug, order }: Props) {
  if (!slug || !order) return null;

  const series = getSeriesBySlug(slug);

  if (!series) return null;

  const total = series.posts.length;
  const postsLabel = total === 1 ? 'post' : 'posts';
  const isOngoing = series.status !== SeriesStatus.COMPLETE;

  return (
    <PostSection title='Nesta série' icon={LayersIcon} iconClassName='text-orange-500'>
      {/* Series label + position */}
      <div className='flex items-center justify-between gap-3'>
        <Link
          href={`/series/${series.slug}`}
          className='text-sm font-semibold text-foreground hover:text-orange-700 hover:underline dark:hover:text-orange-400'
        >
          {series.title}
        </Link>

        <span className='shrink-0 font-mono text-xs text-muted-foreground'>
          {order} de {total} {postsLabel}
        </span>
      </div>

      {/* Same bar as the series rows, with the current post highlighted */}
      <div
        role='img'
        aria-label={`Post ${order} de ${total}`}
        className='mt-3 flex max-w-72 items-center gap-0.75'
      >
        {series.posts.map((post) => (
          <span
            key={post.slug}
            className={cn(
              'h-0.75 flex-1 rounded-full',
              post.order === order ? 'bg-orange-500' : 'bg-border-strong',
            )}
          />
        ))}

        {isOngoing && <span className='h-0 flex-1 border-t-2 border-dashed border-border-strong' />}
      </div>

      {/* Posts list */}
      <ol className='mt-4 divide-y border-y'>
        {series.posts.map((post) => {
          const isCurrent = post.order === order;

          return (
            <li
              key={post.slug}
              aria-current={isCurrent ? 'page' : undefined}
              className='flex items-baseline gap-3 py-2'
            >
              <span
                className={cn(
                  'min-w-5 font-mono text-xs tabular-nums',
                  isCurrent ? 'text-orange-700 dark:text-orange-400' : 'text-muted-foreground',
                )}
              >
                {String(post.order).padStart(2, '0')}
              </span>

              {isCurrent && (
                <span className='text-sm font-medium text-foreground'>{post.title}</span>
              )}

              {!isCurrent && (
                <Link
                  href={`/blog/${post.slug}`}
                  className='text-sm text-muted-foreground transition-colors hover:text-foreground'
                >
                  {post.title}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </PostSection>
  );
}
