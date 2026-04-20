import { Platform } from 'react-native';
import fallbackProducts from '../data/products.json';

// ─────────────────────────────────────────────────────────────────────────────
// ProductService.js
// Fetches product data from the ShopStack Express/MongoDB backend API.
// ─────────────────────────────────────────────────────────────────────────────

const BASE_URL = Platform.select({
  android: 'http://10.0.2.2:5000/api',
  ios: 'http://localhost:5000/api',
  default: 'http://localhost:5000/api',
});

/**
 * Helper to fetch with timeout for faster fallback
 */
const fetchWithTimeout = async (url, options = {}, timeout = 3000) => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(id);
    return response;
  } catch (error) {
    clearTimeout(id);
    throw error;
  }
};

/**
 * Helper to map MongoDB _id to id for frontend consistency
 */
const mapProduct = (product) => ({
  ...product,
  id: product._id || product.id,
});

/**
 * Fetch all products. Optionally filter by category or search term.
 * @param {string} [category] - Optional category filter ('Hoodie', 'Sneaker', 'Face Cap')
 * @param {string} [search]   - Optional search term for product title
 */
export const getProducts = async ({ category, search } = {}) => {
  try {
    const params = new URLSearchParams();
    if (category && category !== 'All') params.append('category', category);
    if (search) params.append('search', search);

    const url = `${BASE_URL}/products${params.toString() ? `?${params}` : ''}`;
    
    // Fast fetch with 2s timeout
    const response = await fetchWithTimeout(url, {}, 2000);
    if (!response.ok) {
      throw new Error(`Failed to fetch products: ${response.status}`);
    }

    const json = await response.json();
    return (json.data || []).map(mapProduct); 
  } catch (error) {
    console.log('API Fetch slow or failed, using fast fallback products.json');
    let data = [...fallbackProducts];
    if (category && category !== 'All') {
      data = data.filter(p => p.category === category);
    }
    if (search) {
      data = data.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
    }
    return data;
  }
};

/**
 * Fetch a single product by its MongoDB _id.
 * @param {string} id - MongoDB ObjectId string
 */
export const getProductById = async (id) => {
  try {
    const response = await fetchWithTimeout(`${BASE_URL}/products/${id}`, {}, 2000);
    if (!response.ok) {
      throw new Error(`Failed to fetch product ${id}: ${response.status}`);
    }

    const json = await response.json();
    return mapProduct(json.data);
  } catch (error) {
    console.log(`API Fetch slow/failed for product ${id}, using fallback`);
    const fallback = fallbackProducts.find(p => p.id === id);
    if (fallback) return fallback;
    throw error;
  }
};

/**
 * Toggle the favorite status of a product on the server.
 * @param {string} id - MongoDB ObjectId string
 */
export const toggleProductFavorite = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}/favorite`, {
      method: 'PATCH',
    });
    if (!response.ok) {
      throw new Error(`Failed to toggle favorite for product ${id}`);
    }

    const json = await response.json();
    return mapProduct(json.data);
  } catch (error) {
    console.error(`Error in toggleProductFavorite(${id}):`, error);
    throw error;
  }
};