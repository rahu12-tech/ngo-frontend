const API_BASE_URL = 'http://localhost:8000/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Token ${token}` })
  };
};

export const api = {
  // Campaigns
  getCampaigns: async () => {
    const response = await fetch(`${API_BASE_URL}/campaigns/`, {
      headers: { 'Content-Type': 'application/json' }
    });
    if (response.ok) {
      return response.json();
    }
    return [];
  },

  getCampaign: async (id) => {
    const response = await fetch(`${API_BASE_URL}/campaigns/${id}/`, {
      headers: { 'Content-Type': 'application/json' }
    });
    if (response.ok) {
      return response.json();
    }
    return null;
  },

  // Events
  getEvents: async () => {
    const response = await fetch(`${API_BASE_URL}/events/`, {
      headers: { 'Content-Type': 'application/json' }
    });
    if (response.ok) {
      return response.json();
    }
    return [];
  },

  // News
  getNews: async () => {
    const response = await fetch(`${API_BASE_URL}/news/`, {
      headers: { 'Content-Type': 'application/json' }
    });
    if (response.ok) {
      return response.json();
    }
    return [];
  },

  // Comments
  getComments: async () => {
    const response = await fetch(`${API_BASE_URL}/comments/`, {
      headers: { 'Content-Type': 'application/json' }
    });
    if (response.ok) {
      return response.json();
    }
    return [];
  },

  // Auth
  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/auth/login/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    return response.json();
  },

  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/auth/register/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return response.json();
  },

  // Home Content
  getHomeContent: async () => {
    const response = await fetch(`${API_BASE_URL}/home-content/`, {
      headers: { 'Content-Type': 'application/json' }
    });
    if (response.ok) {
      return response.json();
    }
    return { video: '' };
  },

  // Learn More Content
  getLearnMoreContent: async () => {
    const response = await fetch(`${API_BASE_URL}/learn-more-content/`, {
      headers: { 'Content-Type': 'application/json' }
    });
    if (response.ok) {
      return response.json();
    }
    return null;
  },

  // Donation Categories
  getDonationCategories: async () => {
    const response = await fetch(`${API_BASE_URL}/donation-categories/`, {
      headers: { 'Content-Type': 'application/json' }
    });
    if (response.ok) {
      return response.json();
    }
    return [];
  },

  getDonationCategory: async (id) => {
    const response = await fetch(`${API_BASE_URL}/donation-categories/${id}/`, {
      headers: { 'Content-Type': 'application/json' }
    });
    if (response.ok) {
      return response.json();
    }
    return null;
  },

  // Stats
  getStats: async () => {
    const response = await fetch(`${API_BASE_URL}/stats/`, {
      headers: { 'Content-Type': 'application/json' }
    });
    if (response.ok) {
      return response.json();
    }
    return {
      totalCampaigns: 2348,
      satisfiedDonors: 1748,
      fundRaised: 4287,
      happyVolunteers: 1294
    };
  },

  // Admin endpoints (require authentication)
  updateHomeContent: async (formData) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/admin/home-content/`, {
      method: 'PUT',
      headers: {
        ...(token && { 'Authorization': `Token ${token}` })
      },
      body: formData
    });
    return response.json();
  },

  updateLearnMoreContent: async (data) => {
    const response = await fetch(`${API_BASE_URL}/admin/learn-more-content/`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return response.json();
  },

  // Admin donation categories
  createDonationCategory: async (formData) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/admin/donation-categories/`, {
      method: 'POST',
      headers: {
        ...(token && { 'Authorization': `Token ${token}` })
      },
      body: formData
    });
    return response.json();
  },

  updateDonationCategory: async (id, formData) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/admin/donation-categories/${id}/`, {
      method: 'PUT',
      headers: {
        ...(token && { 'Authorization': `Token ${token}` })
      },
      body: formData
    });
    return response.json();
  },

  deleteDonationCategory: async (id) => {
    const response = await fetch(`${API_BASE_URL}/admin/donation-categories/${id}/`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return response.ok;
  },

  // Admin stats
  updateStats: async (data) => {
    const response = await fetch(`${API_BASE_URL}/admin/stats/`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return response.json();
  }
};