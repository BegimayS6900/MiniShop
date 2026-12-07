import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Store, LogOut, User } from "lucide-react";

import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

import "./Header.css";

const Header = () => {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <Store size={25} />
          <span>MiniShop</span>
        </Link>

        <nav className="header-nav">
          <Link to="/">Товары</Link>

          <Link to="/cart" className="cart-link">
            <ShoppingCart size={22} />
            <span>Корзина</span>
            <span className="cart-count">{cartCount}</span>
          </Link>

          {/* Вот сюда добавляем ссылку на заказы */}

          {user ? (
            <>
              <Link to="/dashboard">Личный кабинет</Link>

              

              <span className="user-name">
                <User size={18} />
                {user.firstName || user.username}
              </span>

              <button className="logout-button" onClick={logout}>
                <LogOut size={18} />
                Выйти
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Войти</Link>
              <Link to="/register">Регистрация</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
