import { ArrowRightIcon } from 'lucide-react';
import Link from 'next/link';
import { cn } from 'cn';

import { Icon } from '@/components/icon';
import { tw } from '@/lib/tw';

import type { Route } from 'next';
import type { ComponentProps, ReactNode } from 'react';

export type HeadingLevel = 'h2' | 'h3';

// ─────────────────────────────────────

interface ContentListProps extends ComponentProps<'ul'> {
  moreHref?: Route;
  moreLabel?: string;
}

export function ContentList({
  moreHref,
  moreLabel,
  className,
  children,
  ...props
}: ContentListProps) {
  return (
    <ul className={cn('divide-y border-y', className)} {...props}>
      {children}

      {moreHref && moreLabel && (
        <li>
          <Link
            href={moreHref}
            className='group flex items-center justify-between py-3.5 text-sm text-muted-foreground transition-colors hover:text-blue-600 dark:hover:text-blue-400'
          >
            {moreLabel}
            <Icon
              iconNode={ArrowRightIcon}
              className='transition-transform group-hover:translate-x-1 motion-reduce:transition-none'
            />
          </Link>
        </li>
      )}
    </ul>
  );
}

// ─────────────────────────────────────

interface ContentRowProps extends Omit<ComponentProps<'article'>, 'children'> {
  aside: ReactNode;
  children: ReactNode;
}

export function ContentRow({ aside, className, children, ...props }: ContentRowProps) {
  return (
    <li className='group relative'>
      <article
        className={cn('grid gap-x-6 gap-y-2 py-5 sm:grid-cols-[7.5rem_1fr]', className)}
        {...props}
      >
        <div className='flex flex-wrap items-baseline gap-x-3 font-mono text-xs/relaxed text-muted-foreground sm:block sm:*:block'>
          {aside}
        </div>

        <div className='min-w-0 sm:pr-6'>{children}</div>
      </article>
    </li>
  );
}

// ─────────────────────────────────────

export function ContentRowFigure({ value, label }: { value: string; label: string }) {
  return (
    <>
      <span className='text-2xl/none font-semibold tracking-tight text-foreground'>{value}</span>
      <span className='sm:mt-1'>{label}</span>
    </>
  );
}

// ─────────────────────────────────────

// ! The ::after stretches the link over the whole row, so the row is clickable while
// ! other links inside it (tags, "Último") stay clickable with `relative z-10`.
const TITLE_LINK_CLASSES = tw`underline decoration-transparent decoration-1 underline-offset-4 transition-colors group-hover:text-blue-600 group-hover:decoration-current after:absolute after:inset-0 motion-reduce:transition-none dark:group-hover:text-blue-400`;

interface ContentRowTitleProps<RouteType extends string> {
  headingLevel?: HeadingLevel;
  href?: Route<RouteType>;
  children: ReactNode;
}

// ! Generic like Link: `Route` alone only accepts static routes, not `/blog/${string}`.
export function ContentRowTitle<RouteType extends string>({
  headingLevel: Heading = 'h2',
  href,
  children,
}: ContentRowTitleProps<RouteType>) {
  return (
    <Heading className='font-semibold text-balance wrap-break-word'>
      {href ?
        <Link href={href} className={TITLE_LINK_CLASSES}>
          {children}

          <Icon
            iconNode={ArrowRightIcon}
            aria-hidden='true'
            className='absolute top-6 right-0 -translate-x-1.5 text-blue-600 opacity-0 transition-[opacity,translate] group-hover:translate-x-0 group-hover:opacity-100 motion-reduce:transition-none dark:text-blue-400'
          />
        </Link>
      : children}
    </Heading>
  );
}
