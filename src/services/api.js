const API_BASE_URL = 'http://localhost:5000/api';

export const supplierAPI = {
  getAll: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/suppliers`);
      if (!response.ok) throw new Error('Failed to fetch suppliers');
      return await response.json();
    } catch (error) {
      console.error('Error fetching suppliers:', error);
      return [];
    }
  },

  getById: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/suppliers/${id}`);
      if (!response.ok) throw new Error('Failed to fetch supplier');
      return await response.json();
    } catch (error) {
      console.error('Error fetching supplier:', error);
      return null;
    }
  },

  create: async (data) => {
    try {
      const response = await fetch(`${API_BASE_URL}/suppliers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const respBody = await response.json().catch(() => null);
      if (!response.ok) {
        const msg = respBody && respBody.error ? respBody.error : 'Failed to create supplier';
        throw new Error(msg);
      }
      return respBody;
    } catch (error) {
      console.error('Error creating supplier:', error);
      throw error;
    }
  },

  update: async (id, data) => {
    try {
      const response = await fetch(`${API_BASE_URL}/suppliers/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error('Failed to update supplier');
      return await response.json();
    } catch (error) {
      console.error('Error updating supplier:', error);
      throw error;
    }
  },

  delete: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/suppliers/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Failed to delete supplier');
      return await response.json();
    } catch (error) {
      console.error('Error deleting supplier:', error);
      throw error;
    }
  }
};

export const contractAPI = {
  getAll: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/contracts`);
      if (!response.ok) throw new Error('Failed to fetch contracts');
      return await response.json();
    } catch (error) {
      console.error('Error fetching contracts:', error);
      return [];
    }
  },

  getById: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/contracts/${id}`);
      if (!response.ok) throw new Error('Failed to fetch contract');
      return await response.json();
    } catch (error) {
      console.error('Error fetching contract:', error);
      return null;
    }
  },

  create: async (data) => {
    try {
      const response = await fetch(`${API_BASE_URL}/contracts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error('Failed to create contract');
      return await response.json();
    } catch (error) {
      console.error('Error creating contract:', error);
      throw error;
    }
  },

  update: async (id, data) => {
    try {
      const response = await fetch(`${API_BASE_URL}/contracts/${id}/edit`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error('Failed to update contract');
      return await response.json();
    } catch (error) {
      console.error('Error updating contract:', error);
      throw error;
    }
  },

  updateStatus: async (id, status) => {
    try {
      const response = await fetch(`${API_BASE_URL}/contracts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (!response.ok) throw new Error('Failed to update contract');
      return await response.json();
    } catch (error) {
      console.error('Error updating contract:', error);
      throw error;
    }
  },

  delete: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/contracts/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Failed to delete contract');
      return await response.json();
    } catch (error) {
      console.error('Error deleting contract:', error);
      throw error;
    }
  },

  getStats: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/contracts/stats/overview`);
      if (!response.ok) throw new Error('Failed to fetch stats');
      return await response.json();
    } catch (error) {
      console.error('Error fetching stats:', error);
      return null;
    }
  }
};

export const bankAPI = {
  getAll: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/banks`);
      if (!response.ok) throw new Error('Failed to fetch banks');
      return await response.json();
    } catch (error) {
      console.error('Error fetching banks:', error);
      return [];
    }
  },

  getById: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/banks/${id}`);
      if (!response.ok) throw new Error('Failed to fetch bank');
      return await response.json();
    } catch (error) {
      console.error('Error fetching bank:', error);
      return null;
    }
  },

  create: async (data) => {
    try {
      const response = await fetch(`${API_BASE_URL}/banks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error('Failed to create bank');
      return await response.json();
    } catch (error) {
      console.error('Error creating bank:', error);
      throw error;
    }
  }
  ,

  update: async (id, data) => {
    try {
      const response = await fetch(`${API_BASE_URL}/banks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error('Failed to update bank');
      return await response.json();
    } catch (error) {
      console.error('Error updating bank:', error);
      throw error;
    }
  },

  delete: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/banks/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Failed to delete bank');
      return await response.json();
    } catch (error) {
      console.error('Error deleting bank:', error);
      throw error;
    }
  }
};
