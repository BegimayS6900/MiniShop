
import api from "./api";

// Получить товары с пагинацией
export const getProducts = async (limit = 12, skip = 0) => {
  const response = await api.get("/products", {
    params: {
      limit,
      skip,
    },
  });

  return response.data;
};

// Получить один товар
export const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

// Поиск товаров
export const searchProducts = async (query, limit = 12, skip = 0) => {
  const response = await api.get("/products/search", {
    params: {
      q: query,
      limit,
      skip,
    },
  });

  return response.data;
};

// Получить категории
export const getCategories = async () => {
  const response = await api.get("/products/category-list");
  return response.data;
};

// Получить товары по категории
export const getProductsByCategory = async (
  category,
  limit = 12,
  skip = 0
) => {
  const response = await api.get(
    `/products/category/${encodeURIComponent(category)}`,
    {
      params: {
        limit,
        skip,
      },
    }
  );

  return response.data;
};
