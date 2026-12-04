import { HashIcon, LayersIcon } from 'lucide-react';
import Link from 'next/link';

import { ContentList } from '@/components/cards/content-row';
import { Icon } from '@/components/icon';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';
import { getTagsWithCount } from '@/lib/blog/tags';
import { OG_LOCALE, SITE_NAME, TWITTER_HANDLE } from '@/lib/constants';

import type { Metadata } from 'next';

const meta = {
  title: 'Tags',
  description: 'Navegue pelos posts por tema.',
};

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: '/tags' },
  openGraph: {
    type: 'website',
    url: '/tags',
    locale: OG_LOCALE,
    siteName: SITE_NAME,
    title: meta.title,
    description: meta.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: meta.title,
    description: meta.description,
    site: TWITTER_HANDLE,
    creator: TWITTER_HANDLE,
  },
};

export default function TagsPage() {
  const tagsWithCount = getTagsWithCount();
  const tagCount = tagsWithCount.length;
  const hasTags = tagCount > 0;

  return (
    <div className='space-y-6'>
      {/* Page title */}
      <h1 className='sr-only'>Tags</h1>

      {/* Header */}
      {hasTags && (
        <div className='flex items-center gap-1.5 text-sm text-muted-foreground'>
          <Icon iconNode={LayersIcon} className='size-3.5' />
          {tagCount} {tagCount === 1 ? 'tag' : 'tags'}
        </div>
      )}

      {/* Tags list */}
      {hasTags && (
        <ContentList>
          {tagsWithCount.map(({ tag, count }) => (
            <li key={tag}>
              <Link
                href={`/tags/${tag}`}
                className='group flex items-center justify-between gap-4 py-3.5'
              >
                <span className='font-mono text-sm text-foreground transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400'>
                  #{tag}
                </span>

                <span className='font-mono text-xs text-muted-foreground tabular-nums'>
                  {count} {count === 1 ? 'post' : 'posts'}
                </span>
              </Link>
            </li>
          ))}
        </ContentList>
      )}

      {/* Empty state */}
      {!hasTags && (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant='icon'>
              <HashIcon />
            </EmptyMedia>

            <EmptyTitle>Nenhuma tag encontrada</EmptyTitle>

            <EmptyDescription>
              As tags são criadas automaticamente a partir dos posts publicados.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </div>
  );
}
