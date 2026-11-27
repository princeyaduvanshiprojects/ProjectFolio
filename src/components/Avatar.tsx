import { useState } from 'react';

interface AvatarProps {
  src?: string;
  name: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const SIZE_CLASSES = {
  sm: 'h-7 w-7 text-xs',
  md: 'h-9 w-9 text-xs',
  lg: 'h-14 w-14 text-base',
  xl: 'h-24 w-24 text-2xl',
};

export function Avatar({ src, name, size = 'md' }: AvatarProps) {
  const [errored, setErrored] = useState(false);

  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  if (src && !errored) {
    return (
      <img
        src={src}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setErrored(true)}
        className={`${SIZE_CLASSES[size]} shrink-0 rounded-full object-cover border border-slate-200 dark:border-[#263244]`}
      />
    );
  }

  return (
    <div
      aria-label={name}
      className={`${SIZE_CLASSES[size]} shrink-0 rounded-full flex items-center justify-center font-display font-semibold bg-[#6366F1]/15 text-[#6366F1] dark:bg-[#6366F1]/20 dark:text-[#38BDF8] border border-[#6366F1]/25`}
    >
      {initials || 'PF'}
    </div>
  );
}
