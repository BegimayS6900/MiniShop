
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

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

  // Проверяем, есть ли товар в корзине
  const isProductInCart = (productId) => {
    return cart.some((item) => item.id === productId);
  };

  // Добавление или удаление товара
  const handleCartToggle = (product) => {
    if (isProductInCart(product.id)) {
      removeFromCart(product.id);

      showNotification(
        `${product.title} удалён из корзины`,
        "success"
      );
    } else {
      addToCart(product);

      showNotification(
        `${product.title} добавлен в корзину`,
        "success"
      );
    }
  };

  // Получение категорий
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

  // Сброс страницы при изменении поиска или категории
  useEffect(() => {
    setCurrentPage(1);
  }, [search, category]);

  // Получение товаров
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
        setError("Не удалось загрузить товары");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [search, category, currentPage, skip]);

  // Пагинация
  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Сброс фильтров
  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setSort("");
    setMinRating(0);
    setCurrentPage(1);
  };

  // Сортировка и фильтрация
  const filteredProducts = [...products]
    .filter((product) => product.rating >= minRating)
    .sort((a, b) => {
      if (sort === "price-low") {
        return a.price - b.price;
      }

      if (sort === "price-high") {
        return b.price - a.price;
      }

      if (sort === "rating") {
        return b.rating - a.rating;
      }

      return 0;
    });

  return (
    <div className="products-page">
      <div className="products-container">

        {/* Заголовок */}
        <div className="products-header">
          <h1>Наши товары</h1>
          <p>Выбирай лучшие товары для себя</p>
        </div>

        {/* Фильтры */}
        <div className="products-controls">

          <div className="search-box">
            <input
              type="text"
              placeholder="Поиск товаров..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
              >
                ✕
              </button>
            )}
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Все категории</option>

            {categories.map((item) => {
              const slug =
                typeof item === "string" ? item : item.slug;

              const name =
                typeof item === "string" ? item : item.name;

              return (
                <option key={slug} value={slug}>
                  {name.replaceAll("-", " ")}
                </option>
              );
            })}
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="">Сортировка</option>
            <option value="price-low">Сначала дешёвые</option>
            <option value="price-high">Сначала дорогие</option>
            <option value="rating">По рейтингу</option>
          </select>

          <select
            value={minRating}
            onChange={(e) =>
              setMinRating(Number(e.target.value))
            }
          >
            <option value="0">Все рейтинги</option>
            <option value="3">От 3 ⭐</option>
            <option value="4">От 4 ⭐</option>
            <option value="4.5">От 4.5 ⭐</option>
          </select>

          <button
            type="button"
            className="clear-filters"
            onClick={clearFilters}
          >
            Сбросить
          </button>
        </div>

        {/* Загрузка */}
        {loading ? (
          <Skeleton />
        ) : error ? (
          <div className="error-state">
            <h2>Что-то пошло не так</h2>
            <p>{error}</p>

            <button
              type="button"
              onClick={() => window.location.reload()}
            >
              Попробовать снова
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <EmptyState onReset={clearFilters} />
        ) : (
          <>
            <p className="results-count">
              Найдено товаров: {total}
            </p>

            {/* Карточки товаров */}
            <div className="products-grid">
              {filteredProducts.map((product) => {
                const inCart = isProductInCart(product.id);

                return (
                  <article
                    className="product-card"
                    key={product.id}
                  >
                    {/* Ссылка на товар */}
                    <Link
                      to={`/products/${product.id}`}
                      className="product-card-link"
                      aria-label={`Подробнее о товаре ${product.title}`}
                    >
                      <div className="product-image">
                        <img
                          src={product.thumbnail}
                          alt={product.title}
                        />
                      </div>

                      <div className="product-info">
                        <span className="product-category">
                          {product.category}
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

                    {/* Кнопка корзины */}
                    <div className="product-card-actions">
                      <button
                        type="button"
                        className={`add-to-cart ${
                          inCart ? "remove-from-cart" : ""
                        }`}
                        onClick={() => handleCartToggle(product)}
                      >
                        {inCart
                          ? "✓ Убрать из корзины"
                          : "+ Добавить в корзину"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Пагинация */}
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
