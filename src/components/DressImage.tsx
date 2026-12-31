import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface DressImageProps {
  src: string;
  alt: string;
  className?: string;
  toneFilter?: string;
  objectPosition?: string;
  scale?: number;
  loading?: 'eager' | 'lazy';
}

export default function DressImage({
  src,
  alt,
  className = '',
  toneFilter,
  objectPosition = '50% 12%',
  scale = 1,
  loading = 'lazy',
}: DressImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#E3DDD1] text-[#1E4A3E] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="w-6 h-6 stroke-[1.5] mb-3 text-[#A88255]" aria-hidden="true" />
        <span className="font-serif text-base tracking-wide">Alora</span>
        <span className="text-xs text-[#1B2420]/60 mt-1 line-clamp-2 max-w-[180px]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`object-cover transition-transform duration-500 ease-out ${className}`}
      style={{
        objectPosition,
        filter: toneFilter || undefined,
        transform: scale !== 1 ? `scale(${scale})` : undefined,
      }}
    />
  );
}
