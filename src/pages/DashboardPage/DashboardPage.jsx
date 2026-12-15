
import React, { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";

import {
  User,
  Mail,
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
  const { user, logout } = useAuth();
  const { cartCount, cartTotal } = useCart();

  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    try {
      const savedOrders = JSON.parse(
        localStorage.getItem("orders") || "[]"
      );

      setOrders(Array.isArray(savedOrders) ? savedOrders : []);
    } catch {
      setOrders([]);
    }
  }, []);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <main className="dashboard-page">
      <div className="dashboard-container">

        {/* Приветствие */}
        <div className="dashboard-heading">
          <div>
            <span className="dashboard-label">
              ЛИЧНЫЙ КАБИНЕТ
            </span>

            <h1>
              Привет, {user.firstName || user.username}!
            </h1>

            <p>Добро пожаловать в MiniShop.</p>
          </div>

          <div className="dashboard-heading-right">
            <div className="dashboard-avatar">
              <User size={35} />
            </div>

            <button
              className="dashboard-logout"
              onClick={handleLogout}
            >
              <LogOut size={18} />
              Выйти
            </button>
          </div>
        </div>

        {/* Статистика */}
        <div className="dashboard-stats">

          <div className="dashboard-stat">
            <ShoppingBag size={25} />
            <span>Товаров в корзине</span>
            <strong>{cartCount}</strong>
          </div>

          <div className="dashboard-stat">
            <ShieldCheck size={25} />
            <span>Статус аккаунта</span>
            <strong>Активен</strong>
          </div>

          <div className="dashboard-stat">
            <Package size={25} />
            <span>Мои заказы</span>
            <strong>{orders.length}</strong>
          </div>

        </div>

        {/* Информация об аккаунте */}
        <section className="dashboard-section">
          <h2>Информация об аккаунте</h2>

          <div className="profile-card">

            <div className="profile-row">
              <User size={20} />
              <div>
                <span>Имя пользователя</span>
                <strong>
                  {user.firstName} {user.lastName}
                </strong>
              </div>
            </div>

            <div className="profile-row">
              <User size={20} />
              <div>
                <span>Username</span>
                <strong>{user.username}</strong>
              </div>
            </div>

            <div className="profile-row">
              <Mail size={20} />
              <div>
                <span>Email</span>
                <strong>{user.email || "Не указан"}</strong>
              </div>
            </div>

          </div>

          <Link to="/profile" className="dashboard-link">
            Редактировать профиль →
          </Link>
        </section>

        {/* Корзина */}
        <section className="dashboard-section">
          <h2>Моя корзина</h2>

          <div className="dashboard-order">
            <div>
              <strong>Текущая корзина</strong>

              <p>Товаров: {cartCount}</p>

              <p>
                Сумма: $
                {Number(cartTotal || 0).toFixed(2)}
              </p>
            </div>

            <Link to="/cart" className="dashboard-link">
              Открыть корзину →
            </Link>
          </div>
        </section>

        {/* История заказов */}
        <section className="dashboard-section">
          <h2>История заказов</h2>

          {orders.length === 0 ? (

            <div className="dashboard-empty">
              <ShoppingBag size={40} />

              <h3>Пока нет заказов</h3>

              <p>
                Здесь будут отображаться ваши оформленные заказы.
              </p>

              <Link to="/" className="dashboard-link">
                Перейти к покупкам →
              </Link>
            </div>

          ) : (

            <div className="dashboard-orders-list">

              {orders.map((order, index) => (

                <div
                  className="dashboard-order-card"
                  key={order.id || index}
                >

                  <div className="dashboard-order-header">
                    <div>
                      <h3>
                        Заказ №{order.id || index + 1}
                      </h3>

                      <span className="dashboard-order-date">
                        <CalendarDays size={15} />

                        {order.date
                          ? new Date(order.date).toLocaleDateString("ru-RU")
                          : "Дата не указана"}
                      </span>
                    </div>

                    <span className="dashboard-order-status">
                      {order.status || "В обработке"}
                    </span>
                  </div>

                  <div className="dashboard-order-products">
                    {order.items?.map((item, i) => (
                      <div
                        className="dashboard-order-product"
                        key={i}
                      >
                        <span>
                          {item.title || item.name || "Товар"}
                        </span>

                        <span>
                          {item.quantity || 1} × $
                          {Number(item.price || 0).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="dashboard-order-footer">
                    <strong>Итого:</strong>

                    <strong>
                      $
                      {Number(
                        order.total || order.cartTotal || 0
                      ).toFixed(2)}
                    </strong>
                  </div>

                </div>
              ))}

            </div>
          )}

          {orders.length > 0 && (
            <Link to="/orders" className="dashboard-link">
              Посмотреть все заказы →
            </Link>
          )}

        </section>

      </div>
    </main>
  );
};

export default DashboardPage;
