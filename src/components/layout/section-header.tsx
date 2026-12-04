interface Props {
  title: string;
  description?: string;
  index?: string;
}

export function SectionHeader({ title, description, index }: Props) {
  return (
    <div className='mb-3 flex flex-wrap items-baseline gap-x-4 gap-y-1'>
      <h2 className='flex items-baseline gap-2.5 text-lg/tight font-semibold tracking-tight text-foreground'>
        {index && (
          <span className='font-mono text-xs font-medium text-orange-700 dark:text-orange-400'>
            {index}
          </span>
        )}
        {title}
      </h2>

      {description && <p className='text-sm text-muted-foreground'>{description}</p>}
    </div>
  );
}
