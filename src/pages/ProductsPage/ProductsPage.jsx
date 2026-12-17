import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

import { useCart } from "../../context/CartContext";
import { useNotification } from "../../context/NotificationContext";

import {
  getProducts,
  searchProducts,
  getCategories,
  getProductsByCategory,
} from "../../services/productService";

import Pagination from "../../components/Pagination/Pagination";
import Skeleton from "../../components/Skeleton/Skeleton";
import EmptyState from "../../components/EmptyState/EmptyState";

import "./ProductsPage.css";

function ProductsPage() {
  const { t, i18n } = useTranslation();


  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
  const [minRating, setMinRating] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [total, setTotal] = useState(0);

  const { cart, addToCart, removeFromCart } = useCart();
  const { showNotification } = useNotification();

  const limit = 12;
  const totalPages = Math.ceil(total / limit);
  const skip = (currentPage - 1) * limit;

  const isProductInCart = (productId) => {
    return cart.some((item) => item.id === productId);
  };

  const handleCartToggle = (product) => {
    if (isProductInCart(product.id)) {
      removeFromCart(product.id);
      showNotification(
        t("notifications.removedFromCart", { title: product.title }),
        "success"
      );
    } else {
      addToCart(product);
      showNotification(
        t("notifications.addedToCart", { title: product.title }),
        "success"
      );
    }
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Ошибка загрузки категорий:", err);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, category]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        let data;

        if (search.trim()) {
          data = await searchProducts(search.trim(), limit, skip);
        } else if (category) {
          data = await getProductsByCategory(category, limit, skip);
        } else {
          data = await getProducts(limit, skip);
        }

        setProducts(data.products || []);
        setTotal(data.total || 0);
      } catch (err) {
        console.error("Ошибка загрузки товаров:", err);
        setError(t("products.loadError"));
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [search, category, currentPage, skip, i18n.language, t]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setSort("");
    setMinRating(0);
    setCurrentPage(1);
  };

  const filteredProducts = [...products]
    .filter((product) => product.rating >= minRating)
    .sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="products-page">
      <div className="products-container">

        {/* Заголовок */}
        <motion.div
          className="products-header"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1>{t("products.title")}</h1>
          <p>{t("products.subtitle")}</p>
        </motion.div>

        {/* Фильтры */}
        <div className="products-controls">
          <div className="search-box">
            <input
              type="text"
              placeholder={t("products.searchPlaceholder")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button type="button" onClick={() => setSearch("")}>
                ✕
              </button>
            )}
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">{t("products.allCategories")}</option>

            {categories.map((item) => {
              const slug = typeof item === "string" ? item : item.slug;
              const fallbackName =
                typeof item === "string"
                  ? item.replaceAll("-", " ")
                  : item.name;

              return (
                <option key={slug} value={slug}>
                  {t(`categories.${slug}`, { defaultValue: fallbackName })}
                </option>
              );
            })}
          </select>

          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="">{t("products.sortBy")}</option>
            <option value="price-low">{t("products.sortPriceLow")}</option>
            <option value="price-high">{t("products.sortPriceHigh")}</option>
            <option value="rating">{t("products.sortRating")}</option>
          </select>

          <select
            value={minRating}
            onChange={(e) => setMinRating(Number(e.target.value))}
          >
            <option value="0">{t("products.allRatings")}</option>
            <option value="3">{t("products.ratingFrom", { count: 3 })}</option>
            <option value="4">{t("products.ratingFrom", { count: 4 })}</option>
            <option value="4.5">
              {t("products.ratingFrom", { count: 4.5 })}
            </option>
          </select>

          <button
            type="button"
            className="clear-filters"
            onClick={clearFilters}
          >
            {t("products.reset")}
          </button>
        </div>

        {/* Загрузка / Ошибка / Пусто / Список */}
        {loading ? (
          <Skeleton />
        ) : error ? (
          <div className="error-state">
            <h2>{t("products.errorTitle")}</h2>
            <p>{error}</p>

            <button type="button" onClick={() => window.location.reload()}>
              {t("products.tryAgain")}
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <EmptyState onReset={clearFilters} />
        ) : (
          <>
            <p className="results-count">
              {t("products.foundCount", { count: total })}
            </p>

            {/* Карточки товаров с анимацией */}
            <div className="products-grid">
              {filteredProducts.map((product, index) => {
                const inCart = isProductInCart(product.id);

                return (
                  <motion.article
                    className="product-card"
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    whileHover={{ y: -5 }}
                  >
                    <Link
                      to={`/products/${product.id}`}
                      className="product-card-link"
                      aria-label={t("products.moreAbout", {
                        title: product.title,
                      })}
                    >
                      <div className="product-image">
                        <img src={product.thumbnail} alt={product.title} />
                      </div>

                      <div className="product-info">
                        <span className="product-category">
                          {t(`categories.${product.category}`, {
                            defaultValue: product.category,
                          })}
                        </span>

                        <h3>{product.title}</h3>

                        <p className="product-description">
                          {product.description}
                        </p>

                        <div className="product-bottom">
                          <span className="product-price">
                            ${product.price}
                          </span>

                          <span className="product-rating">
                            ⭐ {product.rating}
                          </span>
                        </div>
                      </div>
                    </Link>

                    <div className="product-card-actions">
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        type="button"
                        className={`add-to-cart ${
                          inCart ? "remove-from-cart" : ""
                        }`}
                        onClick={() => handleCartToggle(product)}
                      >
                        {inCart
                          ? t("products.removeFromCart")
                          : t("products.addToCart")}
                      </motion.button>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default ProductsPage;
