// client/src/services/api.js
import axios from 'axios';

export const backendApi = axios.create({
  // Set VITE_API_URL in Vercel (for example, https://your-api.onrender.com/api).
  // Keep localhost as the development fallback only.
  baseURL: import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:5000/api' : '/api'),
  withCredentials: true,
});

// External Food API (DummyJSON Fallback for legacy items)
const FOOD_API_URL = 'https://dummyjson.com/recipes';

export const fetchFoodById = async (id) => {
  try {
    // 1. Try fetching from our custom MongoDB backend FIRST
    const response = await backendApi.get(`/foods/${id}`);
    
    // Ensure the response matches the expected { success: true, food: {} } format
    if (response.data && response.data.food) {
      return response.data;
    }
    
    // If backend succeeds but structure is different, format it safely
    return { success: true, food: response.data };
    
  } catch (error) {
    // 2. ONLY fallback to DummyJSON if the custom backend fails (e.g., legacy numeric IDs like '1' or '2')
    console.warn("Backend fetch failed, attempting legacy DummyJSON fallback for ID:", id);
    try {
      const fallbackResponse = await axios.get(`${FOOD_API_URL}/${id}`);
      const item = fallbackResponse.data;
      
      return {
        success: true,
        food: {
          ...item,
          _id: item.id.toString(), // Normalize ID
          price: Math.floor((item.rating || 4) * 50), // Consistent simulated price
        }
      };
    } catch (fallbackError) {
      console.error("Both backend and fallback failed to fetch food details.");
      return { success: false, message: 'Food item not found' };
    }
  }
};

// --- AUTHENTICATION APIS ---
export const loginUser = async (credentials) => {
  const response = await backendApi.post('/auth/login', credentials);
  return response.data;
};

export const registerUser = async (userData) => {
  const response = await backendApi.post('/auth/register', userData);
  return response.data;
};

export const logoutUser = async () => {
  const response = await backendApi.post('/auth/logout');
  return response.data;
};

export const checkAuthStatus = async () => {
  const response = await backendApi.get('/auth/me');
  return response.data;
};

export const updateProfile = async (data) => {
  const response = await backendApi.put('/auth/profile', data);
  return response.data;
};

// --- CUSTOM FOOD / MENU APIS (Admin & Catalog) ---
export const fetchCustomFoods = async (params) => {
  const response = await backendApi.get('/foods', { params });
  return response.data;
};

export const addCustomFood = async (foodData) => {
  const response = await backendApi.post('/foods', foodData);
  return response.data;
};

export const deleteCustomFood = async (id) => {
  const response = await backendApi.delete(`/foods/${id}`);
  return response.data;
};

// --- ORDER APIS ---
export const createOrder = async (orderData) => {
  const response = await backendApi.post('/orders', orderData);
  return response.data;
};

export const getMyOrders = async () => {
  const response = await backendApi.get('/orders/my-orders');
  return response.data;
};

export const cancelOrder = async (orderId) => {
  const response = await backendApi.patch(`/orders/${orderId}/cancel`);
  return response.data;
};

// Updated to match a standard backend admin route for fetching all orders
export const fetchAllOrders = async () => {
  const response = await backendApi.get('/orders');
  return response.data;
};

export const rateOrder = async (orderId, rating) => {
  const response = await backendApi.patch(`/orders/${orderId}/rate`, { rating });
  return response.data;
};
