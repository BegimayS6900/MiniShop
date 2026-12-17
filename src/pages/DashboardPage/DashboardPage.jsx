import React, { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

import {
  User,
  Mail,
  Phone,
  MapPin,
  ShoppingBag,
  ShieldCheck,
  CalendarDays,
  Package,
  LogOut,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

import "./DashboardPage.css";

const DashboardPage = () => {
  const { t, i18n } = useTranslation();
  const { user, logout } = useAuth();
  const { cartCount, cartTotal } = useCart();

  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);

  // Загрузка заказов текущего пользователя
  useEffect(() => {
    try {
      const savedOrders = JSON.parse(
        localStorage.getItem("orders") || "[]"
      );

      if (!Array.isArray(savedOrders) || !user) {
        setOrders([]);
        return;
      }

      const userOrders = savedOrders
        .filter((order) => String(order.userId) === String(user.id))
        .sort(
          (a, b) =>
            new Date(b.date).getTime() - new Date(a.date).getTime()
        );

      setOrders(userOrders);
    } catch (error) {
      console.error("Ошибка загрузки заказов:", error);
      setOrders([]);
    }
  }, [user]);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Выход из аккаунта
  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  // Форматирование статуса заказа (поддерживает и старые записи на русском, и новый ключ "processing")
  const getOrderStatusLabel = (status) => {
    if (!status || status === "processing" || status === "В обработке") {
      return t("dashboard.statusProcessing");
    }
    return status;
  };

  const currentLocale = i18n.language?.startsWith("en") ? "en-US" : "ru-RU";

  return (
    <main className="dashboard-page">
      <div className="dashboard-container">

        {/* Приветствие */}
        <motion.div
          className="dashboard-heading"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div>
            <span className="dashboard-label">{t("dashboard.label")}</span>

            <h1>
              {t("dashboard.greeting", {
                name: user.firstName || user.username,
              })}
            </h1>

            <p>{t("dashboard.welcome")}</p>
          </div>

          <div className="dashboard-heading-right">
            <div className="dashboard-avatar">
              <User size={35} />
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              className="dashboard-logout"
              onClick={handleLogout}
            >
              <LogOut size={18} />
              {t("dashboard.logout")}
            </motion.button>
          </div>
        </motion.div>

        {/* Статистика */}
        <motion.div
          className="dashboard-stats"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
        >
          <div className="dashboard-stat">
            <ShoppingBag size={25} />
            <span>{t("dashboard.cartItemsStat")}</span>
            <strong>{cartCount}</strong>
          </div>

          <div className="dashboard-stat">
            <ShieldCheck size={25} />
            <span>{t("dashboard.accountStatusStat")}</span>
            <strong>{t("dashboard.statusActive")}</strong>
          </div>

          <div className="dashboard-stat">
            <Package size={25} />
            <span>{t("dashboard.myOrdersStat")}</span>
            <strong>{orders.length}</strong>
          </div>
        </motion.div>

        {/* Информация об аккаунте */}
        <motion.section
          className="dashboard-section"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.15 }}
        >
          <h2>{t("dashboard.accountInfo")}</h2>

          <div className="profile-card">
            <div className="profile-row">
              <User size={20} />
              <div>
                <span>{t("dashboard.fullName")}</span>
                <strong>
                  {[user.firstName, user.lastName]
                    .filter(Boolean)
                    .join(" ") || t("dashboard.notSpecified")}
                </strong>
              </div>
            </div>

            <div className="profile-row">
              <User size={20} />
              <div>
                <span>{t("dashboard.username")}</span>
                <strong>{user.username || t("dashboard.notSpecified")}</strong>
              </div>
            </div>

            <div className="profile-row">
              <Mail size={20} />
              <div>
                <span>{t("dashboard.email")}</span>
                <strong>{user.email || t("dashboard.notSpecified")}</strong>
              </div>
            </div>

            <div className="profile-row">
              <Phone size={20} />
              <div>
                <span>{t("dashboard.phone")}</span>
                <strong>{user.phone || t("dashboard.notSpecified")}</strong>
              </div>
            </div>

            <div className="profile-row">
              <MapPin size={20} />
              <div>
                <span>{t("dashboard.address")}</span>
                <strong>{user.address || t("dashboard.notSpecified")}</strong>
              </div>
            </div>
          </div>

          <Link to="/profile" className="dashboard-link">
            {t("dashboard.editProfile")}
          </Link>
        </motion.section>

        {/* Корзина */}
        <motion.section
          className="dashboard-section"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.2 }}
        >
          <h2>{t("dashboard.myCart")}</h2>

          <div className="dashboard-order">
            <div>
              <strong>{t("dashboard.currentCart")}</strong>
              <p>{t("dashboard.itemsCount", { count: cartCount })}</p>
              <p>
                {t("dashboard.sum", {
                  amount: Number(cartTotal || 0).toFixed(2),
                })}
              </p>
            </div>

            <Link to="/cart" className="dashboard-link">
              {t("dashboard.openCart")}
            </Link>
          </div>
        </motion.section>

        {/* История заказов */}
        <motion.section
          className="dashboard-section"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.25 }}
        >
          <h2>{t("dashboard.orderHistory")}</h2>

          {orders.length === 0 ? (
            <div className="dashboard-empty">
              <ShoppingBag size={40} />
              <h3>{t("dashboard.noOrdersTitle")}</h3>
              <p>{t("dashboard.noOrdersSubtitle")}</p>

              <Link to="/" className="dashboard-link">
                {t("dashboard.goToShopping")}
              </Link>
            </div>
          ) : (
            <div className="dashboard-orders-list">
              {orders.map((order, index) => (
                <motion.div
                  className="dashboard-order-card"
                  key={order.id || index}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  {/* Заголовок заказа */}
                  <div className="dashboard-order-header">
                    <div>
                      <h3>
                        {t("dashboard.orderNumber", {
                          id: order.id || index + 1,
                        })}
                      </h3>

                      <span className="dashboard-order-date">
                        <CalendarDays size={15} />
                        {order.date
                          ? new Date(order.date).toLocaleDateString(
                              currentLocale
                            )
                          : t("dashboard.dateNotSpecified")}
                      </span>
                    </div>

                    <span className="dashboard-order-status">
                      {getOrderStatusLabel(order.status)}
                    </span>
                  </div>

                  {/* Товары заказа */}
                  <div className="dashboard-order-products">
                    {order.items?.map((item, i) => (
                      <div
                        className="dashboard-order-product"
                        key={item.id || i}
                      >
                        <span>
                          {item.title || item.name || t("dashboard.product")}
                        </span>

                        <span>
                          {item.quantity || 1} × $
                          {Number(item.price || 0).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Данные покупателя */}
                                    {/* Данные покупателя */}
                  <div className="dashboard-order-customer">
                    <p>
                      <strong>{t("dashboard.recipient")}</strong>{" "}
                      {order.customer?.name || t("dashboard.notSpecified")}
                    </p>

                    <p>
                      <strong>{t("dashboard.recipientPhone")}</strong>{" "}
                      {order.customer?.phone || t("dashboard.notSpecified")}
                    </p>

                    <p>
                      <strong>{t("dashboard.recipientAddress")}</strong>{" "}
                      {order.customer?.address || t("dashboard.notSpecified")}
                    </p>

                    <p>
                      <strong>{t("dashboard.payment")}</strong>{" "}
                      {order.payment === "card"
                        ? t("checkout.paymentCard")
                        : t("checkout.paymentCash")}
                    </p>
                  </div>

                  {/* Итог заказа */}
                  <div className="dashboard-order-footer">
                    <strong>{t("dashboard.total")}</strong>

                    <strong>
                      $
                      {Number(
                        order.total || order.cartTotal || 0
                      ).toFixed(2)}
                    </strong>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {orders.length > 0 && (
            <Link to="/orders" className="dashboard-link">
              {t("dashboard.viewAllOrders")}
            </Link>
          )}
        </motion.section>

      </div>
    </main>
  );
};

export default DashboardPage;
