/**
 * API Service
 * Centralized API client for communicating with the backend
 */

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api/v1';

const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'API request failed');
  }
  return response.json();
};

export const apiService = {
  // Resources
  getResources: async (filters = {}) => {
    const params = new URLSearchParams(filters);
    const response = await fetch(`${API_BASE_URL}/resources?${params}`);
    return handleResponse(response);
  },

  getResource: async (id) => {
    const response = await fetch(`${API_BASE_URL}/resources/${id}`);
    return handleResponse(response);
  },

  createResource: async (data) => {
    const response = await fetch(`${API_BASE_URL}/resources`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return handleResponse(response);
  },

  // Projects
  getProjects: async (filters = {}) => {
    const params = new URLSearchParams(filters);
    const response = await fetch(`${API_BASE_URL}/projects?${params}`);
    return handleResponse(response);
  },

  getProject: async (id) => {
    const response = await fetch(`${API_BASE_URL}/projects/${id}`);
    return handleResponse(response);
  },

  createProject: async (data) => {
    const response = await fetch(`${API_BASE_URL}/projects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return handleResponse(response);
  },

  // Allocations
  getAllocations: async (filters = {}) => {
    const params = new URLSearchParams(filters);
    const response = await fetch(`${API_BASE_URL}/allocations?${params}`);
    return handleResponse(response);
  },

  getAllocation: async (id) => {
    const response = await fetch(`${API_BASE_URL}/allocations/${id}`);
    return handleResponse(response);
  },

  createAllocation: async (data) => {
    const response = await fetch(`${API_BASE_URL}/allocations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return handleResponse(response);
  },

  updateAllocation: async (id, data) => {
    const response = await fetch(`${API_BASE_URL}/allocations/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return handleResponse(response);
  },

  // Work Categories
  getCategories: async () => {
    const response = await fetch(`${API_BASE_URL}/categories`);
    return handleResponse(response);
  },

  // Teams
  getTeams: async (filters = {}) => {
    const params = new URLSearchParams(filters);
    const response = await fetch(`${API_BASE_URL}/teams?${params}`);
    return handleResponse(response);
  },

  getTeam: async (id) => {
    const response = await fetch(`${API_BASE_URL}/teams/${id}`);
    return handleResponse(response);
  },

  // Metrics
  getDashboardMetrics: async () => {
    const response = await fetch(`${API_BASE_URL}/metrics/dashboard`);
    return handleResponse(response);
  },

  getResourceUtilization: async (filters = {}) => {
    const params = new URLSearchParams(filters);
    const response = await fetch(`${API_BASE_URL}/metrics/resource-utilization?${params}`);
    return handleResponse(response);
  },

  // Health check
  healthCheck: async () => {
    const response = await fetch(`${API_BASE_URL}/health`);
    return handleResponse(response);
  }
};
