'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import {
  ExclamationTriangleIcon,
  MagnifyingGlassIcon,
  ArrowPathIcon,
  HomeIcon,
  ArrowLeftIcon,
} from '@heroicons/react/24/outline';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  onGoBack?: () => void;
  onGoHome?: () => void;
  showRetry?: boolean;
  showGoBack?: boolean;
  showGoHome?: boolean;
}

/**
 * NotFoundError - 404 Not Found error state
 */
export function NotFoundError({
  title = 'Page Not Found',
  message = "The page you're looking for doesn't exist or has been moved.",
  onGoBack,
  onGoHome,
  showGoBack = true,
  showGoHome = true,
}: ErrorStateProps) {
  const router = useRouter();

  const handleGoBack = () => {
    if (onGoBack) {
      onGoBack();
    } else if (typeof window !== 'undefined') {
      window.history.back();
    }
  };

  const handleGoHome = () => {
    if (onGoHome) {
      onGoHome();
    } else {
      router.push('/dashboard');
    }
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center">
        {/* 404 Icon */}
        <div className="mx-auto w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
          <MagnifyingGlassIcon className="w-10 h-10 text-slate-400 dark:text-slate-500" />
        </div>

        {/* Large 404 Text */}
        <p className="text-6xl font-bold text-slate-200 dark:text-slate-700 mb-4">404</p>

        {/* Error Message */}
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">{title}</h2>
        <p className="text-slate-600 dark:text-slate-400 mb-8">{message}</p>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-3">
          {showGoBack && (
            <button
              onClick={handleGoBack}
              className="luminous-button-secondary inline-flex items-center gap-2"
            >
              <ArrowLeftIcon className="w-4 h-4" />
              Go Back
            </button>
          )}
          {showGoHome && (
            <button
              onClick={handleGoHome}
              className="luminous-button-primary inline-flex items-center gap-2"
            >
              <HomeIcon className="w-4 h-4" />
              Go to Dashboard
            </button>
          )}
        </div>
      </div>
    </div>
  );
}


/**
 * GenericError - Generic error state for unspecified errors
 */
export function GenericError({
  title = 'Something went wrong',
  message = 'An unexpected error occurred. Please try again.',
  onRetry,
  onGoHome,
  showRetry = true,
  showGoHome = true,
}: ErrorStateProps) {
  const router = useRouter();

  const handleRetry = () => {
    if (onRetry) {
      onRetry();
    } else if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  const handleGoHome = () => {
    if (onGoHome) {
      onGoHome();
    } else {
      router.push('/dashboard');
    }
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center">
        {/* Error Icon */}
        <div className="mx-auto w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mb-6">
          <ExclamationTriangleIcon className="w-10 h-10 text-red-600 dark:text-red-400" />
        </div>

        {/* Error Message */}
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">{title}</h2>
        <p className="text-slate-600 dark:text-slate-400 mb-8">{message}</p>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-3">
          {showRetry && (
            <button
              onClick={handleRetry}
              className="luminous-button-secondary inline-flex items-center gap-2"
            >
              <ArrowPathIcon className="w-4 h-4" />
              Try Again
            </button>
          )}
          {showGoHome && (
            <button
              onClick={handleGoHome}
              className="luminous-button-primary inline-flex items-center gap-2"
            >
              <HomeIcon className="w-4 h-4" />
              Go to Dashboard
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
