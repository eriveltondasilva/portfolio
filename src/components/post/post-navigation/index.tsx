import { cn } from 'cn';

import { SectionSeparator } from '@/components/section-separator';

import { AdjacentPostLink } from './adjacent-post-link';

import type { PostIndex } from '@/types';

interface Props {
  prevPost: PostIndex | null;
  nextPost: PostIndex | null;
}

export function PostNavigation({ prevPost, nextPost }: Props) {
  if (!prevPost && !nextPost) return null;

  const hasBoth = Boolean(prevPost && nextPost);

  return (
    <>
      <SectionSeparator />

      <nav
        aria-label='Navegação entre posts'
        className={cn(
          'grid border-y',
          hasBoth && 'divide-y sm:grid-cols-2 sm:divide-x sm:divide-y-0',
        )}
      >
        {prevPost && <AdjacentPostLink post={prevPost} direction='prev' />}
        {nextPost && <AdjacentPostLink post={nextPost} direction='next' />}
      </nav>
    </>
  );
}
