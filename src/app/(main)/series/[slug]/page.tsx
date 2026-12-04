import { ArrowLeftIcon, DotIcon, FolderXIcon } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { ContentList } from '@/components/cards/content-row';
import { PostRow } from '@/components/cards/post-row';
import { SeriesStatusBadge } from '@/components/cards/series-status-badge';
import { Icon } from '@/components/icon';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';
import { getSeriesPosts } from '@/lib/blog/posts';
import { getAllSeries, getSeriesBySlug } from '@/lib/blog/series';
import { OG_LOCALE, SITE_NAME, TWITTER_HANDLE } from '@/lib/constants';
import { formatDate, formatReadingTime } from '@/lib/format';

import type { Metadata } from 'next';

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<'/series/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const series = getSeriesBySlug(slug);

  if (!series) notFound();

  return {
    title: series.title,
    description: series.description,
    alternates: { canonical: `/series/${slug}` },
    openGraph: {
      type: 'website',
      url: `/series/${slug}`,
      locale: OG_LOCALE,
      siteName: SITE_NAME,
      title: series.title,
      description: series.description,
    },
    twitter: {
      card: 'summary_large_image',
      title: series.title,
      description: series.description,
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
    },
  };
}

export function generateStaticParams() {
  return getAllSeries().map(({ slug }) => ({ slug }));
}

export default async function SeriesDetailPage({ params }: PageProps<'/series/[slug]'>) {
  const { slug } = await params;
  const series = getSeriesBySlug(slug);

  if (!series) notFound();

  const posts = getSeriesPosts(slug);
  const postCount = posts.length;
  const hasPosts = postCount > 0;

  return (
    <div className='space-y-6'>
      {/* Back link */}
      <Link
        href='/series'
        className='inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground'
      >
        <Icon iconNode={ArrowLeftIcon} />
        Todas as séries
      </Link>

      {/* Series header */}
      <header className='@container'>
        <SeriesStatusBadge status={series.status} size='lg' className='mb-2' />

        {/* Title */}
        <h1 className='font-mono text-3xl/tight font-bold tracking-tight text-balance text-foreground sm:text-4xl'>
          {series.title}
        </h1>

        {/* Description */}
        <p className='mt-1 text-muted-foreground'>{series.description}</p>

        {/* Meta info */}
        <ul className='mt-2 flex flex-col gap-0.5 text-xs text-muted-foreground @xl:flex-row @xl:flex-wrap @xl:items-center'>
          <li>
            Publicada em{' '}
            <time dateTime={series.publishedAt}>
              {formatDate(series.publishedAt, { dateStyle: 'long' })}
            </time>
          </li>

          <li className='flex items-center'>
            <Icon iconNode={DotIcon} className='hidden @xl:block' />
            <span>
              {postCount} {postCount === 1 ? 'post' : 'posts'} nesta série
            </span>
          </li>

          {hasPosts && (
            <li className='flex items-center'>
              <Icon iconNode={DotIcon} className='hidden @xl:block' />
              <span>{formatReadingTime(series.readingTime)} de leitura</span>
            </li>
          )}
        </ul>
      </header>

      {/* Posts list */}
      {hasPosts && (
        <ContentList>
          {posts.map((post) => (
            <PostRow key={post.slug} post={post} order={post.order} />
          ))}
        </ContentList>
      )}

      {/* Empty state */}
      {!hasPosts && (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant='icon'>
              <FolderXIcon />
            </EmptyMedia>

            <EmptyTitle>Nenhum post nesta série</EmptyTitle>

            <EmptyDescription>
              Os posts desta série aparecerão aqui quando forem publicados.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </div>
  );
}
