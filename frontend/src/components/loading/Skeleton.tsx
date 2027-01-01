'use client';

import React from 'react';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular' | 'rounded';
  width?: string | number;
  height?: string | number;
  animation?: 'pulse' | 'wave' | 'none';
}

/**
 * Base Skeleton component for loading placeholders
 */
function Skeleton({
  className = '',
  variant = 'rectangular',
  width,
  height,
  animation = 'pulse',
}: SkeletonProps) {
  const baseClasses = 'bg-slate-200 dark:bg-slate-700';

  const variantClasses = {
    text: 'rounded',
    circular: 'rounded-full',
    rectangular: '',
    rounded: 'rounded-lg',
  };

  const animationClasses = {
    pulse: 'animate-pulse',
    wave: 'animate-shimmer',
    none: '',
  };

  const style: React.CSSProperties = {
    width: width || '100%',
    height: height || (variant === 'text' ? '1em' : '100%'),
  };

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${animationClasses[animation]} ${className}`}
      style={style}
      aria-hidden="true"
    />
  );
}

/**
 * Program Card Skeleton - specific to program list cards
 */
export function ProgramCardSkeleton() {
  return (
    <div className="luminous-card cursor-pointer">
      {/* Header with type badge and status */}
      <div className="flex justify-between items-start mb-2">
        <Skeleton variant="rounded" width={80} height={22} />
        <Skeleton variant="rounded" width={70} height={22} />
      </div>

      {/* Title */}
      <Skeleton variant="text" width="85%" height={20} className="mb-1" />

      {/* Department */}
      <Skeleton variant="text" width="60%" height={14} className="mb-4" />

      {/* Footer with units and date */}
      <div className="flex justify-between items-center pt-4 border-t border-slate-200 dark:border-slate-700">
        <Skeleton variant="text" width={80} height={14} />
        <Skeleton variant="text" width={120} height={12} />
      </div>
    </div>
  );
}
