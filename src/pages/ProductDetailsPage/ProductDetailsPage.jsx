import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { useCart } from "../../context/CartContext";
import { useNotification } from "../../context/NotificationContext";
import { getProductById } from "../../services/productService";
import "./ProductDetailsPage.css";

const ProductDetailsPage = () => {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const { cart, addToCart, removeFromCart } = useCart();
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
        setError(t("productDetails.loadError"));
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, i18n.language, t]);

  if (loading) {
    return (
      <div className="details-message">{t("productDetails.loading")}</div>
    );
  }

  if (error) {
    return <div className="details-message">{error}</div>;
  }

  if (!product) {
    return (
      <div className="details-message">{t("productDetails.notFound")}</div>
    );
  }

  // Проверяем, есть ли этот товар уже в корзине
  const isInCart = cart.some((item) => item.id === product.id);

  // Расчет цены со скидкой
  const discount = product.discountPercentage || 0;
  const discountedPrice = Number(
    (product.price * (1 - discount / 100)).toFixed(2)
  );

  const handleCartToggle = () => {
    if (isInCart) {
      removeFromCart(product.id);
      showNotification(
        t("notifications.removedFromCart", { title: product.title }),
        "error"
      );
    } else {
      addToCart({ ...product, price: discountedPrice });
      showNotification(
        t("notifications.addedToCart", { title: product.title }),
        "success"
      );
    }
  };

  return (
    <main className="details-page">
      <div className="details-container">
        <Link to="/" className="back-link">
          {t("productDetails.backToProducts")}
        </Link>

        <motion.div
          className="details-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <motion.div
            className="details-image"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <img src={product.thumbnail} alt={product.title} />
          </motion.div>

          <motion.div
            className="details-info"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
          >
            <span className="details-category">
              {t(`categories.${product.category}`, {
                defaultValue: product.category,
              })}
            </span>

            <h1>{product.title}</h1>

            <p className="details-description">{product.description}</p>

            <div className="details-rating">⭐ {product.rating} / 5</div>

            <div className="details-price">
              {discount > 0 ? (
                <>
                  <span>${discountedPrice}</span>
                  <span
                    style={{
                      textDecoration: "line-through",
                      color: "#999",
                      fontSize: "20px",
                      marginLeft: "12px",
                      fontWeight: "500",
                    }}
                  >
                    ${product.price}
                  </span>
                </>
              ) : (
                <span>${product.price}</span>
              )}
            </div>

            <div className="details-extra">
              <p>
                <strong>{t("productDetails.brand")}</strong>{" "}
                {product.brand || t("productDetails.notSpecified")}
              </p>

              <p>
                <strong>{t("productDetails.inStock")}</strong>{" "}
                {t("productDetails.pcs", { count: product.stock })}
              </p>

              <p>
                <strong>{t("productDetails.discount")}</strong> {discount}%
              </p>
            </div>

            <div
              style={{
                display: "flex",
                gap: "12px",
                flexWrap: "wrap",
                width: "100%",
              }}
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                className={`details-button ${
                  isInCart ? "remove-from-cart" : ""
                }`}
                onClick={handleCartToggle}
              >
                {isInCart
                  ? t("productDetails.removeFromCart")
                  : t("productDetails.addToCart")}
              </motion.button>

              <Link
                to="/"
                className="details-button"
                style={{ background: "#eff4ff", color: "#2563eb" }}
              >
                {t("productDetails.continueShopping")}
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
};

export default ProductDetailsPage;
