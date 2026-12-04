import { cn } from 'cn';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import Link from 'next/link';

import { Icon } from '@/components/icon';

import type { PostIndex } from '@/types';

interface Props {
  post: PostIndex;
  direction: 'prev' | 'next';
}

export function AdjacentPostLink({ post, direction }: Props) {
  const isPrev = direction === 'prev';

  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cn(
        'group flex min-w-0 flex-col gap-1 py-5 sm:px-5 sm:first:pl-0 sm:last:pr-0',
        !isPrev && 'text-right',
      )}
    >
      <span
        className={cn(
          'flex items-center gap-1.5 text-xs text-muted-foreground uppercase',
          !isPrev && 'justify-end',
        )}
      >
        {isPrev && <Icon iconNode={ChevronLeftIcon} />}
        {isPrev ? 'Anterior' : 'Próximo'}
        {!isPrev && <Icon iconNode={ChevronRightIcon} />}
      </span>

      <span className='line-clamp-2 text-sm font-medium text-foreground/80 transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400'>
        {post.title}
      </span>
    </Link>
  );
}
