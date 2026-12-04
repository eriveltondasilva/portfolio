import { FolderOpenIcon, LayersIcon } from 'lucide-react';

import { ContentList } from '@/components/cards/content-row';
import { ProjectRow } from '@/components/cards/project-row';
import { Icon } from '@/components/icon';
import { SectionHeader } from '@/components/layout/section-header';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';
import { getFeaturedProjects, getOtherProjects, projectCount } from '@/lib/projects';
import { OG_LOCALE, SITE_NAME, TWITTER_HANDLE } from '@/lib/constants';

import type { Metadata } from 'next';

const meta = {
  title: 'Projetos',
  description: 'Projetos open source e experimentos que desenvolvi.',
};

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: '/projects' },
  openGraph: {
    type: 'website',
    url: '/projects',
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

export default function ProjectsPage() {
  const featuredProjects = getFeaturedProjects();
  const otherProjects = getOtherProjects();

  const hasFeatured = featuredProjects.length > 0;

  return (
    <div className='space-y-8'>
      {/* Page title */}
      <h1 className='sr-only'>Projetos</h1>

      {/* Header */}
      <div className='flex items-center gap-1.5 text-sm text-muted-foreground'>
        <Icon iconNode={LayersIcon} className='size-3.5' />
        {projectCount} {projectCount === 1 ? 'projeto' : 'projetos'}
      </div>

      {/* Featured projects */}
      {hasFeatured && (
        <section>
          <SectionHeader title='Em destaque' />

          <ContentList>
            {featuredProjects.map((project) => (
              <ProjectRow key={project.slug} project={project} headingLevel='h3' />
            ))}
          </ContentList>
        </section>
      )}

      {/* Others */}
      {otherProjects.length > 0 && (
        <section>
          {hasFeatured && <SectionHeader title='Outros projetos' />}

          <ContentList>
            {otherProjects.map((project) => (
              <ProjectRow
                key={project.slug}
                project={project}
                headingLevel={hasFeatured ? 'h3' : 'h2'}
              />
            ))}
          </ContentList>
        </section>
      )}

      {/* Empty state */}
      {projectCount === 0 && (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant='icon'>
              <FolderOpenIcon />
            </EmptyMedia>

            <EmptyTitle>Nenhum projeto cadastrado</EmptyTitle>

            <EmptyDescription>Os projetos aparecerão aqui.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </div>
  );
}
