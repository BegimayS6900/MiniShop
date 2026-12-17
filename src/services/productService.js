import axios from "axios";
import api from "./api";
import i18n from "../i18n/i18n";

const translationCache = {};

// Переводим сразу пару "Название || Описание" одним запросом
const translateProductFields = async (product, targetLang) => {
  const lang = targetLang.split("-")[0];
  if (lang === "en" || !product) return product;

  const cacheKey = `${lang}:${product.id}`;
  if (translationCache[cacheKey]) {
    return { ...product, ...translationCache[cacheKey] };
  }

  try {
    const combinedText = `${product.title} || ${product.description}`;
    const res = await axios.get("https://translated.net", {
      params: {
        q: combinedText,
        langpair: `en|${lang}`,
      },
      timeout: 8000,
    });

    const translatedFull = res.data?.responseData?.translatedText;
    if (translatedFull && translatedFull.includes("||")) {
      const [translatedTitle, ...descParts] = translatedFull.split("||");
      const result = {
        title: translatedTitle.trim(),
        description: descParts.join("||").trim(),
      };
      translationCache[cacheKey] = result;
      return { ...product, ...result };
    }
    return product;
  } catch (error) {
    console.warn("Ошибка перевода товара:", error.message);
    return product;
  }
};

// Вспомогательная функция для массива товаров
const translateProductsList = async (products) => {
  const currentLang = i18n.language || "ru";
  if (currentLang.startsWith("en") || !Array.isArray(products)) return products;

  return Promise.all(
    products.map((product) => translateProductFields(product, currentLang))
  );
};

// 1. Получить товары с пагинацией
export const getProducts = async (limit = 12, skip = 0) => {
  const response = await api.get("/products", {
    params: { limit, skip },
  });

  const translatedProducts = await translateProductsList(response.data.products);
  return { ...response.data, products: translatedProducts };
};

// 2. Получить один товар
export const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  const currentLang = i18n.language || "ru";
  return translateProductFields(response.data, currentLang);
};

// 3. Поиск товаров
export const searchProducts = async (query, limit = 12, skip = 0) => {
  const response = await api.get("/products/search", {
    params: { q: query, limit, skip },
  });

  const translatedProducts = await translateProductsList(response.data.products);
  return { ...response.data, products: translatedProducts };
};

// 4. Получить категории
export const getCategories = async () => {
  const response = await api.get("/products/category-list");
  return response.data;
};

// 5. Получить товары по категории
export const getProductsByCategory = async (category, limit = 12, skip = 0) => {
  const response = await api.get(
    `/products/category/${encodeURIComponent(category)}`,
    {
      params: { limit, skip },
    }
  );

  const translatedProducts = await translateProductsList(response.data.products);
  return { ...response.data, products: translatedProducts };
};
