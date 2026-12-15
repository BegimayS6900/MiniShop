import React, { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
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
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    try {
      const savedOrders = JSON.parse(localStorage.getItem("orders") || "[]");
      setOrders(Array.isArray(savedOrders) ? savedOrders : []);
    } catch {
      setOrders([]);
    }
  }, []);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const filteredOrders = orders.filter((order, index) => {
    const orderNumber = String(order.id || index + 1).toLowerCase();
    const matchesSearch =
      orderNumber.includes(searchTerm.toLowerCase()) ||
      order.items?.some((item) =>
        (item.title || item.name || "")
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      );

    const currentStatus = (order.status || "В обработке").toLowerCase();
    const matchesStatus =
      statusFilter === "all" || currentStatus === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  return (
    <main className="orders-page">
      <div className="orders-container">
        {/* Шапка страницы */}
        <div className="orders-header">
          <div>
            <Link to="/dashboard" className="orders-back-link">
              <ArrowLeft size={18} />
              Назад в кабинет
            </Link>
            <h1>Мои заказы</h1>
            <p>Полная история ваших покупок в MiniShop</p>
          </div>

          <div className="orders-total-badge">
            <Package size={20} />
            <span>Всего заказов: {orders.length}</span>
          </div>
        </div>

        {/* Фильтры и поиск */}
        {orders.length > 0 && (
          <div className="orders-controls">
            <div className="orders-search">
              <Search size={18} />
              <input
                type="text"
                placeholder="Поиск по номеру заказа или товару..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <select
              className="orders-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">Все статусы</option>
              <option value="В обработке">В обработке</option>
              <option value="Доставлен">Доставлен</option>
              <option value="Отменен">Отменен</option>
            </select>
          </div>
        )}

        {/* Список заказов */}
        {orders.length === 0 ? (
          <div className="orders-empty">
            <ShoppingBag size={48} />
            <h2>У вас пока нет заказов</h2>
            <p>Оформите первый заказ, чтобы увидеть его здесь.</p>
            <Link to="/" className="orders-shop-btn">
              Перейти в каталог
            </Link>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="orders-empty">
            <h3>Заказы не найдены</h3>
            <p>Попробуйте изменить параметры поиска или фильтр.</p>
            <button
              className="orders-reset-btn"
              onClick={() => {
                setSearchTerm("");
                setStatusFilter("all");
              }}
            >
              Сбросить фильтры
            </button>
          </div>
        ) : (
          <div className="orders-list">
            {filteredOrders.map((order, index) => (
              <div className="order-card" key={order.id || index}>
                <div className="order-card-header">
                  <div>
                    <h3>Заказ №{order.id || index + 1}</h3>
                    <span className="order-date">
                      <CalendarDays size={15} />
                      {order.date
                        ? new Date(order.date).toLocaleDateString("ru-RU")
                        : "Дата не указана"}
                    </span>
                  </div>

                  <span className="order-status">
                    {order.status || "В обработке"}
                  </span>
                </div>

                <div className="order-items">
                  {order.items?.map((item, i) => (
                    <div className="order-item" key={i}>
                      <div className="order-item-info">
                        {item.thumbnail && (
                          <img
                            src={item.thumbnail}
                            alt={item.title || item.name}
                            className="order-item-img"
                          />
                        )}
                        <span>{item.title || item.name || "Товар"}</span>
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
                  <span>Итоговая сумма:</span>
                  <strong>
                    $
                    {Number(order.total || order.cartTotal || 0).toFixed(2)}
                  </strong>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default OrdersPage;
