import { ExternalLinkIcon, StarIcon } from 'lucide-react';
import Image from 'next/image';

import GithubIcon from '@/assets/github.svg';
import { ExternalLink } from '@/components/external-link';
import { Icon } from '@/components/icon';
import { tw } from '@/lib/tw';

import { ContentRow, ContentRowTitle } from './content-row';
import { ProjectStatusBadge } from './project-status-badge';

import type { HeadingLevel } from './content-row';
import type { ComponentProps } from 'react';
import type { Project } from '@/types';

const LINK_CLASSES = tw`flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground`;

interface Props extends Omit<ComponentProps<'article'>, 'children'> {
  project: Project;
  headingLevel?: HeadingLevel;
}

export function ProjectRow({ project, headingLevel, ...props }: Props) {
  const aside = (
    <div>
      <ProjectStatusBadge status={project.status} />
    </div>
  );

  return (
    <ContentRow aside={aside} {...props}>
      <ContentRowTitle headingLevel={headingLevel}>
        {project.name}

        {project.featured && (
          <Icon
            iconNode={StarIcon}
            label='Em destaque'
            className='ml-1.5 inline size-3.5 fill-amber-400 align-middle text-amber-400'
          />
        )}
      </ContentRowTitle>

      <p className='mt-1 max-w-xl text-sm/relaxed text-muted-foreground'>{project.description}</p>

      {project.tags.length > 0 && (
        <ul
          aria-label='Tags'
          className='mt-2.5 flex flex-wrap gap-x-3.5 gap-y-1 font-mono text-xs text-muted-foreground'
        >
          {project.tags.map((tag) => (
            <li key={tag}>#{tag}</li>
          ))}
        </ul>
      )}

      <div className='mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs'>
        <ExternalLink href={project.repository} className={LINK_CLASSES}>
          <Image src={GithubIcon} alt='' width={14} height={14} className='dark:invert' />
          Repositório<span className='sr-only'> de {project.name}</span>
        </ExternalLink>

        {project.url && (
          <ExternalLink href={project.url} className={LINK_CLASSES}>
            <Icon iconNode={ExternalLinkIcon} className='size-3.5' />
            Ver projeto<span className='sr-only'> {project.name}</span>
          </ExternalLink>
        )}
      </div>
    </ContentRow>
  );
}
