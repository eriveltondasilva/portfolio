import { CoffeeIcon, DotIcon } from 'lucide-react';
import NextLink from 'next/link';

import { Icon } from '@/components/icon';
import { ExternalLink } from '@/components/external-link';
import { tw } from '@/lib/tw';

const LINK_CLASSES = tw`transition-colors hover:text-foreground`;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className='mx-auto mt-16 w-full max-w-3xl px-4 pb-8 md:px-8'>
      <div className='flex flex-col items-center gap-1 border-t pt-5 text-center font-mono text-xs text-muted-foreground md:flex-row md:justify-between'>
        <div className='flex items-center'>
          <span>&copy; {year}</span>

          <Icon iconNode={DotIcon} />

          <nav aria-label='Rodapé' className='flex items-center'>
            <NextLink href='/privacy' className={LINK_CLASSES}>
              Privacidade
            </NextLink>

            <Icon iconNode={DotIcon} />

            <a href='/feed.xml' className={LINK_CLASSES}>
              RSS
            </a>
          </nav>
        </div>

        <p>
          Feito com{' '}
          <ExternalLink href='https://nextjs.org' className={LINK_CLASSES}>
            Next.js
          </ExternalLink>
          ,{' '}
          <ExternalLink href='https://vercel.com' className={LINK_CLASSES}>
            Vercel
          </ExternalLink>{' '}
          e muito café <Icon iconNode={CoffeeIcon} className='inline align-text-bottom' />
        </p>
      </div>
    </footer>
  );
}
