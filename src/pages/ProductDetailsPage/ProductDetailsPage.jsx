import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useNotification } from "../../context/NotificationContext";
import { getProductById } from "../../services/productService";
import "./ProductDetailsPage.css";

const ProductDetailsPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { showNotification } = useNotification();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError("Не удалось загрузить товар. Попробуйте ещё раз.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <div className="details-message">Загрузка товара...</div>;
  }

  if (error) {
    return <div className="details-message">{error}</div>;
  }

  if (!product) {
    return <div className="details-message">Товар не найден.</div>;
  }

  return (
    <main className="details-page">
      <div className="details-container">
        <Link to="/" className="back-link">
          ← Вернуться к товарам
        </Link>

        <div className="details-card">
          <div className="details-image">
            <img src={product.thumbnail} alt={product.title} />
          </div>

          <div className="details-info">
            <span className="details-category">
              {product.category}
            </span>

            <h1>{product.title}</h1>

            <p className="details-description">
              {product.description}
            </p>

            <div className="details-rating">
              ⭐ {product.rating} / 5
            </div>

            <div className="details-price">
              ${product.price}
            </div>

            <div className="details-extra">
              <p>
                <strong>Бренд:</strong> {product.brand || "Не указан"}
              </p>

              <p>
                <strong>В наличии:</strong> {product.stock} шт.
              </p>

              <p>
                <strong>Скидка:</strong> {product.discountPercentage}%
              </p>
            </div>

            <Link to="/" className="details-button">
              Продолжить покупки
            </Link>
            <button
              type="button"
              className="details-button"
              onClick={() => {
                addToCart(product);
                showNotification(
                  "Товар добавлен в корзину!",
                  "success"
                );
              }}
            >
              Добавить в корзину
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetailsPage;
