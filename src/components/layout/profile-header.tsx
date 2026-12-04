import { MapPinIcon } from 'lucide-react';
import Image from 'next/image';

import avatar from '@/assets/avatar.png';
import { ExternalLink } from '@/components/external-link';
import { Icon } from '@/components/icon';
import { getPrimaryAuthor } from '@/lib/blog/authors';
import { AUTHOR_LOCATION, AUTHOR_PRONOUNS } from '@/lib/constants';
import { getUrlPathname } from '@/lib/format';
import { getPlaceholder } from '@/lib/images';
import { getAuthorSocialLinks } from '@/lib/social-links';

export function ProfileHeader() {
  const author = getPrimaryAuthor();
  const githubUsername = getUrlPathname(author.socials.github);
  const socialLinks = getAuthorSocialLinks(author);

  return (
    <header className='mb-8 grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-4'>
      <Image
        src={avatar}
        alt={author.name}
        sizes='4.5rem'
        placeholder={getPlaceholder(avatar)}
        className='size-16 rounded-full object-cover ring-2 ring-orange-500 ring-offset-2 ring-offset-background grayscale sm:size-18'
        priority
      />
      <div>
        <p className='font-mono text-2xl/tight font-bold tracking-tight text-foreground sm:text-3xl/tight'>
          {author.name}
        </p>

        <p className='mt-1 font-light text-muted-foreground'>
          <span className='text-orange-700 dark:text-orange-400'>@</span>
          {githubUsername} · {AUTHOR_PRONOUNS}
        </p>
      </div>

      <p className='col-span-full max-w-xl text-sm/relaxed text-foreground/80 sm:text-base/relaxed'>
        {author.bio}
      </p>

      <div className='col-span-full flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground'>
        <span className='flex items-center gap-1.5'>
          <Icon iconNode={MapPinIcon} className='size-3.5 shrink-0' />
          {AUTHOR_LOCATION}
        </span>

        {socialLinks.map(({ key, label, icon, href }) => (
          <ExternalLink
            key={key}
            href={href}
            className='flex items-center gap-1.5 transition-colors hover:text-foreground'
          >
            <Image src={icon} alt='' width={14} height={14} className='dark:invert' />
            {label}
          </ExternalLink>
        ))}
      </div>
    </header>
  );
}
