import { CATEGORY_COLOR_CLASSES, type CategoryColor } from '@/lib/constants';
import { clsx } from 'clsx';

interface CategoryBadgeProps {
  name: string;
  color: string;
  className?: string;
}

export function CategoryBadge({ name, color, className }: CategoryBadgeProps) {
  const colors = CATEGORY_COLOR_CLASSES[color as CategoryColor] ?? CATEGORY_COLOR_CLASSES.gray;
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border',
        colors.bg, colors.text, colors.border,
        className
      )}
    >
      <span className={clsx('w-1.5 h-1.5 rounded-full', colors.dot)} />
      {name}
    </span>
  );
}
