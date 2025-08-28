import axios from 'axios';

const API_BASE_URL = 'https://api.example.com';

export const fetchProducts = async (filters) => {
    const { category, minPrice, maxPrice } = filters;
    const params = new URLSearchParams();

    if (category) params.append('category', category);
    if (minPrice) params.append('minPrice', minPrice);
    if (maxPrice) params.append('maxPrice', maxPrice);

    const response = await axios.get(`${API_BASE_URL}/products`, { params: params.toString() });
    return response.data;
};

export const fetchProductDetails = async (id) => {
    const response = await axios.get(`${API_BASE_URL}/products/${id}`);
    return response.data;
};

export const loginUser = async (credentials) => {
    const response = await axios.post(`${API_BASE_URL}/auth/login`, credentials);
    return response.data;
};

export const registerUser = async (userInfo) => {
    const response = await axios.post(`${API_BASE_URL}/auth/register`, userInfo);
    return response.data;
};