import axios from "axios";

const BASE = "https://fakestoreapi.com";

export const fetchProducts = () => axios.get(`${BASE}/products`);
export const fetchProductById = (id) => axios.get(`${BASE}/products/${id}`);
