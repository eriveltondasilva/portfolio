import Link from 'next/link';
import { cn } from 'cn';

import { hasTagPage } from '@/lib/blog/tags';
import { tw } from '@/lib/tw';

const TAG_CLASSES = tw`font-mono text-xs text-muted-foreground`;

interface TagLinkProps {
  tag: string;
}

export function TagLink({ tag }: TagLinkProps) {
  if (!hasTagPage(tag)) {
    return <span className={TAG_CLASSES}>#{tag}</span>;
  }

  return (
    <Link
      href={`/tags/${tag}`}
      className={cn(TAG_CLASSES, 'transition-colors hover:text-blue-600 dark:hover:text-blue-400')}
    >
      #{tag}
    </Link>
  );
}
