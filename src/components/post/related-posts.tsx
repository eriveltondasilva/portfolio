import { ArrowRightIcon, FileTextIcon } from 'lucide-react';
import Link from 'next/link';

import { Icon } from '@/components/icon';
import { getRelatedPosts } from '@/lib/blog/posts';
import { formatShortDate } from '@/lib/format';

import { PostSection } from './post-section';

interface Props {
  slug: string;
}

export function RelatedPosts({ slug }: Props) {
  const posts = getRelatedPosts(slug);

  if (posts.length === 0) return null;

  return (
    <PostSection title='Posts relacionados' icon={FileTextIcon} iconClassName='text-blue-500'>
      <ul className='divide-y divide-border'>
        {posts.map((post) => (
          <li key={post.slug} className='group py-3 first:pt-0'>
            <Link href={`/blog/${post.slug}`} className='flex items-start justify-between gap-4'>
              <div className='min-w-0 space-y-1.5'>
                <p className='truncate text-sm font-medium text-foreground/80 transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400'>
                  {post.title}
                </p>

                <p className='font-mono text-xs text-muted-foreground'>
                  <time dateTime={post.publishedAt}>{formatShortDate(post.publishedAt)}</time> ·{' '}
                  {post.readingTime} min
                </p>
              </div>

              <Icon
                iconNode={ArrowRightIcon}
                className='mt-0.5 size-3.5 shrink-0 text-zinc-300 transition-colors group-hover:text-blue-500 dark:text-zinc-700 dark:group-hover:text-blue-400'
              />
            </Link>
          </li>
        ))}
      </ul>
    </PostSection>
  );
}
