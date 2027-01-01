/**
 * SWR Configuration and Custom Hooks for Data Caching
 *
 * Provides stale-while-revalidate caching for API data.
 * Reference data (departments) is cached with longer revalidation intervals
 * since it changes infrequently.
 */

import useSWR, { SWRConfiguration, mutate } from 'swr';
import { useCallback } from 'react';
import { api, DepartmentListResponse } from './api';

// =============================================================================
// SWR Configuration
// =============================================================================

/**
 * Configuration for reference data (rarely changes).
 * - Longer cache time (5 minutes)
 * - Don't revalidate on focus for static data
 */
const referenceDataConfig: SWRConfiguration = {
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
  dedupingInterval: 300000, // 5 minutes
  refreshInterval: 0, // Don't auto-refresh
  shouldRetryOnError: true,
  errorRetryCount: 2,
};

// =============================================================================
// Cache Keys
// =============================================================================

const CACHE_KEYS = {
  DEPARTMENTS: '/api/departments',
  COURSES: (params?: string) => `/api/courses${params ? `?${params}` : ''}`,
  COURSE: (id: string) => `/api/courses/${id}`,
  PROGRAMS: (params?: string) => `/api/programs${params ? `?${params}` : ''}`,
  PROGRAM: (id: string) => `/api/programs/${id}`,
} as const;

// =============================================================================
// Custom Hooks for Reference Data
// =============================================================================

/**
 * Hook to fetch and cache departments list.
 * Departments rarely change, so we use longer cache times.
 *
 * @param token - Optional auth token. If not provided, uses a public endpoint.
 *                For authenticated endpoints, pass the token from useAuth().
 */
export function useDepartments(token?: string | null) {
  // Create fetcher that uses auth token
  const departmentFetcher = useCallback(async () => {
    if (token) {
      api.setToken(token);
    }
    return api.listDepartments();
  }, [token]);

  // Only fetch when we have a token (skip until authenticated)
  const { data, error, isLoading, isValidating, mutate: refresh } = useSWR<DepartmentListResponse>(
    token ? CACHE_KEYS.DEPARTMENTS : null, // Skip fetching if no token
    departmentFetcher,
    referenceDataConfig
  );

  return {
    departments: data?.items ?? [],
    total: data?.total ?? 0,
    isLoading: token ? isLoading : true, // Show loading if waiting for token
    isValidating,
    error,
    refresh,
  };
}

// =============================================================================
// Cache Invalidation Helpers
// =============================================================================

/**
 * Invalidate course-related caches.
 * Call this after creating, updating, or deleting a course.
 */
export async function invalidateCourseCache(courseId?: string) {
  // Invalidate course list (all variations)
  await mutate(
    (key) => typeof key === 'string' && key.startsWith('/api/courses'),
    undefined,
    { revalidate: true }
  );

  // Invalidate specific course if provided
  if (courseId) {
    await mutate(CACHE_KEYS.COURSE(courseId));
  }
}

/**
 * Invalidate program-related caches.
 * Call this after creating, updating, or deleting a program.
 */
export async function invalidateProgramCache(programId?: string) {
  // Invalidate program list (all variations)
  await mutate(
    (key) => typeof key === 'string' && key.startsWith('/api/programs'),
    undefined,
    { revalidate: true }
  );

  // Invalidate specific program if provided
  if (programId) {
    await mutate(CACHE_KEYS.PROGRAM(programId));
  }
}
