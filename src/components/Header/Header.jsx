
import React from "react";
import { Link } from "react-router-dom";
import {
  ShoppingCart,
  Store,
  User,
} from "lucide-react";

import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

import "./Header.css";

const Header = () => {
  const { cartCount } = useCart();
  const { user } = useAuth();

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

          {user ? (
            <Link to="/dashboard" className="user-name">
              <User size={19} />
              <span>{user.firstName || user.username}</span>
            </Link>
          ) : (
            <Link to="/login" className="login-link">
              Войти
            </Link>
          )}

        </nav>
      </div>
    </header>
  );
};

export default Header;
