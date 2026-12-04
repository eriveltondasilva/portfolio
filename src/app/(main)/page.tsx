import { ContentList } from '@/components/cards/content-row';
import { PostRow } from '@/components/cards/post-row';
import { SeriesRow } from '@/components/cards/series-row';
import { JsonLd } from '@/components/json-ld';
import { SectionHeader } from '@/components/layout/section-header';
import { getPrimaryAuthor } from '@/lib/blog/authors';
import { getAllPosts, getRecentPosts } from '@/lib/blog/posts';
import { getAllSeries, getInProgressSeries } from '@/lib/blog/series';
import { buildHomeJsonLd } from '@/lib/blog/structured-data';
import { SITE_NAME } from '@/lib/constants';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/', types: { 'application/rss+xml': '/feed.xml' } },
};

export default function HomePage() {
  const author = getPrimaryAuthor();
  const recentPosts = getRecentPosts();
  const inProgressSeries = getInProgressSeries();

  const totalPosts = getAllPosts().length;
  const totalSeries = getAllSeries().length;

  const hasRecentPosts = recentPosts.length > 0;

  return (
    <div className='space-y-14'>
      <JsonLd data={buildHomeJsonLd(author)} />

      <h1 className='sr-only'>{SITE_NAME}</h1>

      {/* Recent posts */}
      {hasRecentPosts && (
        <section>
          <SectionHeader
            index='01'
            title='Posts recentes'
            description='O que saiu nas últimas semanas'
          />

          <ContentList
            moreHref='/blog'
            moreLabel={totalPosts === 1 ? 'Ver todos os posts' : `Ver todos os ${totalPosts} posts`}
          >
            {recentPosts.map((post) => (
              <PostRow key={post.slug} post={post} headingLevel='h3' />
            ))}
          </ContentList>
        </section>
      )}

      {/* In progress series */}
      {inProgressSeries.length > 0 && (
        <section className={hasRecentPosts ? 'pt-4' : undefined}>
          <SectionHeader
            index={hasRecentPosts ? '02' : '01'}
            title='Séries em andamento'
            description='Para ler em sequência'
          />

          <ContentList
            moreHref='/series'
            moreLabel={
              totalSeries === 1 ? 'Ver todas as séries' : `Ver todas as ${totalSeries} séries`
            }
          >
            {inProgressSeries.map((series) => (
              <SeriesRow key={series.slug} series={series} headingLevel='h3' />
            ))}
          </ContentList>
        </section>
      )}
    </div>
  );
}
