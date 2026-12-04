import { ArrowLeftIcon, HashIcon, LayersIcon } from 'lucide-react';
import Link from 'next/link';

import { ContentList } from '@/components/cards/content-row';
import { PostRow } from '@/components/cards/post-row';
import { Icon } from '@/components/icon';
import { getPostsByTag } from '@/lib/blog/posts';
import { getAllTags } from '@/lib/blog/tags';
import { OG_LOCALE, SITE_NAME, TWITTER_HANDLE } from '@/lib/constants';

import type { Metadata } from 'next';

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<'/tags/[slug]'>): Promise<Metadata> {
  const { slug } = await params;

  const meta = {
    title: `#${slug}`,
    description: `Posts sobre ${slug}.`,
  };

  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: `/tags/${slug}` },
    openGraph: {
      type: 'website',
      url: `/tags/${slug}`,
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
}

export function generateStaticParams() {
  return getAllTags().map((tag) => ({ slug: tag }));
}

export default async function TagPage({ params }: PageProps<'/tags/[slug]'>) {
  const { slug } = await params;

  const posts = getPostsByTag(slug);
  const postCount = posts.length;

  return (
    <div className='space-y-6'>
      {/* Back link */}
      <Link
        href='/tags'
        className='inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground'
      >
        <Icon iconNode={ArrowLeftIcon} />
        Todas as tags
      </Link>

      {/* Header */}
      <header className='space-y-2'>
        <h1 className='flex items-start gap-2 text-xl font-bold text-foreground'>
          <Icon iconNode={HashIcon} className='mt-1 size-5 shrink-0 text-muted-foreground' />
          <span className='min-w-0 wrap-break-word'>{slug}</span>
        </h1>

        <p className='flex items-center gap-1.5 text-sm text-muted-foreground'>
          <Icon iconNode={LayersIcon} className='size-3.5' />
          {postCount} {postCount === 1 ? 'post' : 'posts'}
        </p>
      </header>

      {/* Posts list */}
      <ContentList>
        {posts.map((post) => (
          <PostRow key={post.slug} post={post} />
        ))}
      </ContentList>
    </div>
  );
}
