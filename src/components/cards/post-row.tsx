import { TagLink } from '@/components/tag-link';
import { formatShortDate } from '@/lib/format';

import { ContentRow, ContentRowFigure, ContentRowTitle } from './content-row';

import type { HeadingLevel } from './content-row';
import type { PostIndex } from '@/types';
import type { ComponentProps } from 'react';

interface Props extends Omit<ComponentProps<'article'>, 'children'> {
  post: PostIndex;
  headingLevel?: HeadingLevel;
  /** Position inside a series. Takes the date's place in the left column. */
  order?: number;
}

export function PostRow({ post, headingLevel, order, ...props }: Props) {
  const publishedDate = formatShortDate(post.publishedAt);
  const hasOrder = order !== undefined;

  const aside =
    hasOrder ?
      <ContentRowFigure value={String(order).padStart(2, '0')} label='parte' />
    : <>
        <time dateTime={post.publishedAt}>{publishedDate}</time>
        <span>{post.readingTime} min</span>
      </>;

  return (
    <ContentRow aside={aside} {...props}>
      <ContentRowTitle href={`/blog/${post.slug}`} headingLevel={headingLevel}>
        {post.title}
      </ContentRowTitle>

      <p className='mt-1 max-w-xl text-sm/relaxed text-muted-foreground'>{post.description}</p>

      {hasOrder && (
        <p className='mt-2 font-mono text-xs text-muted-foreground'>
          <time dateTime={post.publishedAt}>{publishedDate}</time> · {post.readingTime} min
        </p>
      )}

      {/* Above the stretched title link, so the tags stay clickable */}
      <ul aria-label='Tags' className='relative z-10 mt-2.5 flex flex-wrap gap-x-3.5 gap-y-1'>
        {post.tags.map((tag) => (
          <li key={tag}>
            <TagLink tag={tag} />
          </li>
        ))}
      </ul>
    </ContentRow>
  );
}
