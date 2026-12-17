import React, { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import {
  Package,
  CalendarDays,
  ShoppingBag,
  ArrowLeft,
  Search,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import "./OrdersPage.css";

const OrdersPage = () => {
  const { t, i18n } = useTranslation();
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    try {
      const savedOrders = JSON.parse(localStorage.getItem("orders") || "[]");
      if (!Array.isArray(savedOrders) || !user) {
        setOrders([]);
        return;
      }

      // Фильтруем заказы текущего пользователя и сортируем от новых к старым
      const userOrders = savedOrders
        .filter((order) => !order.userId || String(order.userId) === String(user.id))
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

      setOrders(userOrders);
    } catch {
      setOrders([]);
    }
  }, [user]);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Приводим старые и новые статусы к единому ключу для фильтрации и перевода
  const normalizeStatus = (status) => {
    const s = (status || "").toLowerCase();
    if (s === "delivered" || s === "доставлен") return "delivered";
    if (s === "cancelled" || s === "отменен") return "cancelled";
    return "processing";
  };

  const filteredOrders = orders.filter((order, index) => {
    const orderNumber = String(order.id || index + 1).toLowerCase();
    const matchesSearch =
      orderNumber.includes(searchTerm.toLowerCase()) ||
      order.items?.some((item) =>
        (item.title || item.name || "")
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      );

    const normalized = normalizeStatus(order.status);
    const matchesStatus = statusFilter === "all" || normalized === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const currentLocale = i18n.language?.startsWith("en") ? "en-US" : "ru-RU";

  return (
    <main className="orders-page">
      <div className="orders-container">
        {/* Шапка страницы */}
        <motion.div
          className="orders-header"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div>
            <Link to="/dashboard" className="orders-back-link">
              <ArrowLeft size={18} />
              {t("orders.backToDashboard")}
            </Link>
            <h1>{t("orders.title")}</h1>
            <p>{t("orders.subtitle")}</p>
          </div>

          <div className="orders-total-badge">
            <Package size={20} />
            <span>{t("orders.totalCount", { count: orders.length })}</span>
          </div>
        </motion.div>

        {/* Фильтры и поиск */}
        {orders.length > 0 && (
          <motion.div
            className="orders-controls"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <div className="orders-search">
              <Search size={18} />
              <input
                type="text"
                placeholder={t("orders.searchPlaceholder")}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <select
              className="orders-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">{t("orders.allStatuses")}</option>
              <option value="processing">{t("orders.statusProcessing")}</option>
              <option value="delivered">{t("orders.statusDelivered")}</option>
              <option value="cancelled">{t("orders.statusCancelled")}</option>
            </select>
          </motion.div>
        )}

        {/* Список заказов */}
        {orders.length === 0 ? (
          <motion.div
            className="orders-empty"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <ShoppingBag size={48} />
            <h2>{t("orders.emptyTitle")}</h2>
            <p>{t("orders.emptySubtitle")}</p>
            <Link to="/" className="orders-shop-btn">
              {t("orders.goToCatalog")}
            </Link>
          </motion.div>
        ) : filteredOrders.length === 0 ? (
          <motion.div
            className="orders-empty"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <h3>{t("orders.notFoundTitle")}</h3>
            <p>{t("orders.notFoundSubtitle")}</p>
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              className="orders-reset-btn"
              onClick={() => {
                setSearchTerm("");
                setStatusFilter("all");
              }}
            >
              {t("orders.resetFilters")}
            </motion.button>
          </motion.div>
        ) : (
          <div className="orders-list">
            <AnimatePresence>
              {filteredOrders.map((order, index) => {
                const statusKey = normalizeStatus(order.status);

                return (
                  <motion.div
                    className="order-card"
                    key={order.id || index}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25, delay: index * 0.04 }}
                  >
                    <div className="order-card-header">
                      <div>
                        <h3>
                          {t("orders.orderNumber", {
                            id: order.id || index + 1,
                          })}
                        </h3>
                        <span className="order-date">
                          <CalendarDays size={15} />
                          {order.date
                            ? new Date(order.date).toLocaleDateString(
                                currentLocale
                              )
                            : t("orders.dateNotSpecified")}
                        </span>
                      </div>

                      <span className="order-status">
                        {t(
                          `orders.status${
                            statusKey.charAt(0).toUpperCase() +
                            statusKey.slice(1)
                          }`
                        )}
                      </span>
                    </div>

                    <div className="order-items">
                      {order.items?.map((item, i) => (
                        <div className="order-item" key={item.id || i}>
                          <div className="order-item-info">
                            {item.thumbnail && (
                              <img
                                src={item.thumbnail}
                                alt={item.title || item.name}
                                className="order-item-img"
                              />
                            )}
                            <span>
                              {item.title || item.name || t("orders.product")}
                            </span>
                          </div>

                          <div className="order-item-price">
                            <span>
                              {item.quantity || 1} × $
                              {Number(item.price || 0).toFixed(2)}
                            </span>
                            <strong>
                              $
                              {(
                                (item.quantity || 1) * Number(item.price || 0)
                              ).toFixed(2)}
                            </strong>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="order-card-footer">
                      <span>{t("orders.totalAmount")}</span>
                      <strong>
                        $
                        {Number(
                          order.total || order.cartTotal || 0
                        ).toFixed(2)}
                      </strong>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </main>
  );
};

export default OrdersPage;
