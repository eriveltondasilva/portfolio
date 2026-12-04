import { cn } from 'cn';

import { tw } from '@/lib/tw';

const toneStyle = {
  neutral: {
    text: tw`text-muted-foreground`,
    dot: tw`bg-zinc-400`,
  },
  warning: {
    text: tw`text-amber-700 dark:text-amber-400`,
    dot: tw`bg-amber-500`,
  },
  success: {
    text: tw`text-green-700 dark:text-green-400`,
    dot: tw`bg-green-500`,
  },
} as const;

const sizeStyle = {
  sm: { text: tw`gap-1.5 text-xs`, dot: tw`size-1.5` },
  lg: { text: tw`gap-2 text-sm`, dot: tw`size-2` },
} as const;

export type StatusTone = keyof typeof toneStyle;

interface Props {
  label: string;
  tone: StatusTone;
  size?: keyof typeof sizeStyle;
  className?: string;
}

export function StatusBadge({ label, tone, size = 'sm', className }: Props) {
  const color = toneStyle[tone];
  const dimension = sizeStyle[size];

  return (
    <span
      className={cn(
        'inline-flex items-center font-medium whitespace-nowrap',
        color.text,
        dimension.text,
        className,
      )}
    >
      <span className={cn('rounded-full', color.dot, dimension.dot)} aria-hidden='true' />
      {label}
    </span>
  );
}
