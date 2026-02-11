/**
 * useApi Hook
 * Custom React hook for managing API calls, loading, and error states
 */

import { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export const useApi = (apiFunction, dependencies = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await apiFunction();
        setData(result.data);
      } catch (err) {
        setError(err.message);
        console.error('API Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  const refetch = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiFunction();
      setData(result.data);
    } catch (err) {
      setError(err.message);
      console.error('API Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, refetch };
};

/**
 * useProjects Hook
 * Fetch all projects with optional filters
 */
export const useProjects = (filters = {}) => {
  return useApi(() => apiService.getProjects(filters), [JSON.stringify(filters)]);
};

/**
 * useProject Hook
 * Fetch a specific project by ID
 */
export const useProject = (projectId) => {
  return useApi(() => apiService.getProject(projectId), [projectId]);
};

/**
 * useResources Hook
 * Fetch all resources with optional filters
 */
export const useResources = (filters = {}) => {
  return useApi(() => apiService.getResources(filters), [JSON.stringify(filters)]);
};

/**
 * useAllocations Hook
 * Fetch all allocations with optional filters
 */
export const useAllocations = (filters = {}) => {
  return useApi(() => apiService.getAllocations(filters), [JSON.stringify(filters)]);
};

/**
 * useCategories Hook
 * Fetch all work categories
 */
export const useCategories = () => {
  return useApi(() => apiService.getCategories(), []);
};

/**
 * useTeams Hook
 * Fetch all teams
 */
export const useTeams = (filters = {}) => {
  return useApi(() => apiService.getTeams(filters), [JSON.stringify(filters)]);
};

/**
 * useDashboardMetrics Hook
 * Fetch dashboard metrics
 */
export const useDashboardMetrics = () => {
  return useApi(() => apiService.getDashboardMetrics(), []);
};

/**
 * useResourceUtilization Hook
 * Fetch resource utilization metrics
 */
export const useResourceUtilization = (filters = {}) => {
  return useApi(() => apiService.getResourceUtilization(filters), [JSON.stringify(filters)]);
};
