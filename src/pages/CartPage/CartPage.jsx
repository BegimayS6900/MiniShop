import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../../context/CartContext";
import "./CartPage.css";

const CartPage = () => {
  const { t } = useTranslation();

  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    cartTotal,
  } = useCart();

  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (cart.length === 0) {
    return (
      <main className="cart-page">
        <motion.div
          className="cart-empty"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <h1>{t("cart.emptyTitle")}</h1>
          <p>{t("cart.emptyDescription")}</p>

          <Link to="/" className="cart-continue">
            {t("cart.goToProducts")}
          </Link>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <div className="cart-container">
        <motion.h1
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {t("cart.title")}
        </motion.h1>

        <div className="cart-content">
          <div className="cart-items">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div
                  className="cart-item"
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                >
                  <img src={item.thumbnail} alt={item.title} />

                  <div className="cart-item-info">
                    <h3>{item.title}</h3>
                    <p>${item.price}</p>

                    <div className="quantity-controls">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.85 }}
                        onClick={() => decreaseQuantity(item.id)}
                      >
                        −
                      </motion.button>

                      <span>{item.quantity}</span>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.85 }}
                        onClick={() => increaseQuantity(item.id)}
                      >
                        +
                      </motion.button>
                    </div>
                  </div>

                  <div className="cart-item-actions">
                    <strong>
                      ${(item.price * item.quantity).toFixed(2)}
                    </strong>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      className="remove-button"
                      onClick={() => removeFromCart(item.id)}
                    >
                      {t("cart.remove")}
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <motion.aside
            className="cart-summary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1 }}
          >
            <h2>{t("cart.summaryTitle")}</h2>

            <p>{t("cart.itemsCount", { count: totalItemsCount })}</p>

            <h3>${cartTotal.toFixed(2)}</h3>

            <Link to="/checkout" className="checkout-button">
              {t("cart.checkout")}
            </Link>

            <Link to="/" className="continue-link">
              {t("cart.continueShopping")}
            </Link>
          </motion.aside>
        </div>
      </div>
    </main>
  );
};

export default CartPage;
