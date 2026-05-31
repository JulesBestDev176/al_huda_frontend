import { cn } from '@/lib/utils';

interface Props {
  children: React.ReactNode;
  className?: string;
}

export function ArabicText({ children, className }: Props) {
  return (
    <p dir="rtl" lang="ar" className={cn('text-right font-arabic leading-loose text-[var(--green-deep)]', className)}>
      {children}
    </p>
  );
}
