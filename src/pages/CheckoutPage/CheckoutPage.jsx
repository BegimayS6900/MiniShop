import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import "./CheckoutPage.css";

function CheckoutPage() {
  const { t } = useTranslation();
  const { cart, cartTotal, clearCart } = useCart();
  const { user, updateUser } = useAuth();

  const [form, setForm] = useState({
    name: [user?.firstName, user?.lastName].filter(Boolean).join(" "),
    phone: user?.phone || "",
    address: user?.address || "",
    payment: "cash",
  });

  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!cart || cart.length === 0) return;

    const newOrder = {
      id: Date.now(),
      userId: user?.id ?? null,
      date: new Date().toISOString(),

      customer: {
        name: form.name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
      },

      items: cart.map((item) => ({ ...item })),
      total: Number(cartTotal || 0),
      payment: form.payment,
      status: "processing",
    };

    try {
      const savedOrders = JSON.parse(
        localStorage.getItem("orders") || "[]"
      );

      const oldOrders = Array.isArray(savedOrders) ? savedOrders : [];

      localStorage.setItem(
        "orders",
        JSON.stringify([...oldOrders, newOrder])
      );

      // Обновляем телефон и адрес в профиле
      if (user) {
        updateUser({
          phone: form.phone.trim(),
          address: form.address.trim(),
        });
      }

      setOrderId(newOrder.id);
      clearCart();
      setOrderSuccess(true);
    } catch (error) {
      console.error("Ошибка сохранения заказа:", error);
      alert(t("checkout.saveError"));
    }
  };

  if (orderSuccess) {
    return (
      <motion.div
        className="checkout-success"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
      >
        <h1>{t("checkout.successTitle")}</h1>
        <p>{t("checkout.successSubtitle")}</p>
        <p>{t("checkout.orderNumber", { id: orderId })}</p>

        <div className="checkout-success-links">
          {user && (
            <Link to="/orders">{t("checkout.goToOrders")}</Link>
          )}

          <Link to="/">{t("checkout.backToStore")}</Link>
        </div>
      </motion.div>
    );
  }

  if (!cart || cart.length === 0) {
    return (
      <motion.div
        className="checkout-empty"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <h2>{t("checkout.emptyCart")}</h2>
        <Link to="/">{t("checkout.goToShopping")}</Link>
      </motion.div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <motion.h1
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {t("checkout.title")}
        </motion.h1>

        {user && (
          <motion.p
            className="checkout-profile-note"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            {t("checkout.profileNote")}{" "}
            <Link to="/profile">{t("checkout.editProfile")}</Link>
          </motion.p>
        )}

        <form onSubmit={handleSubmit}>
          <motion.div
            className="checkout-form"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35 }}
          >
            <h2>{t("checkout.customerDetails")}</h2>

            <input
              type="text"
              name="name"
              placeholder={t("checkout.namePlaceholder")}
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder={t("checkout.phonePlaceholder")}
              value={form.phone}
              onChange={handleChange}
              required
            />

            <textarea
              name="address"
              placeholder={t("checkout.addressPlaceholder")}
              value={form.address}
              onChange={handleChange}
              required
            />

            <h2>{t("checkout.paymentMethod")}</h2>

            <select
              name="payment"
              value={form.payment}
              onChange={handleChange}
            >
              <option value="cash">{t("checkout.paymentCash")}</option>
              <option value="card">{t("checkout.paymentCard")}</option>
            </select>
          </motion.div>

          <motion.div
            className="checkout-summary"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: 0.1 }}
          >
            <h2>{t("checkout.yourOrder")}</h2>

            {cart.map((item) => (
              <div className="checkout-item" key={item.id}>
                <span>
                  {item.title} × {item.quantity}
                </span>

                <strong>
                  $
                  {(
                    Number(item.price) * Number(item.quantity)
                  ).toFixed(2)}
                </strong>
              </div>
            ))}

            <div className="checkout-total">
              <span>{t("checkout.total")}</span>
              <strong>${Number(cartTotal || 0).toFixed(2)}</strong>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
            >
              {t("checkout.submitOrder")}
            </motion.button>
          </motion.div>
        </form>
      </div>
    </div>
  );
}

export default CheckoutPage;
