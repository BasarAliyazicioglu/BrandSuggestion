import { Star, StarHalf } from 'lucide-react';

interface StarRatingProps {
  rating: number;         // 0-5, supports decimals
  maxStars?: number;
  size?: number;
  interactive?: boolean;
  onRate?: (rating: number) => void;
  className?: string;
}

export default function StarRating({
  rating,
  maxStars = 5,
  size = 18,
  interactive = false,
  onRate,
  className = '',
}: StarRatingProps) {
  const stars = [];

  for (let i = 1; i <= maxStars; i++) {
    const filled = rating >= i;
    const halfFilled = !filled && rating >= i - 0.5;

    stars.push(
      <span
        key={i}
        onClick={() => interactive && onRate?.(i)}
        title={interactive ? `${i} yıldız ver` : undefined}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: interactive ? 'pointer' : 'default',
          color: filled || halfFilled ? '#FFB800' : 'rgba(0,0,0,0.15)',
          transition: 'transform 0.15s, color 0.15s',
          userSelect: 'none',
        }}
        onMouseEnter={e => {
          if (interactive) {
            (e.currentTarget as HTMLElement).style.transform = 'scale(1.2)';
          }
        }}
        onMouseLeave={e => {
          if (interactive) {
            (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
          }
        }}
      >
        {halfFilled ? (
          <StarHalf size={size} fill="#FFB800" strokeWidth={1.5} />
        ) : filled ? (
          <Star size={size} fill="#FFB800" strokeWidth={1.5} />
        ) : (
          <Star size={size} fill="none" strokeWidth={1.5} />
        )}
      </span>
    );
  }

  return (
    <span className={className} style={{ display: 'inline-flex', gap: 2, alignItems: 'center' }}>
      {stars}
    </span>
  );
}
