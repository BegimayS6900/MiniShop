import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import {
  ShoppingCart,
  Store,
  User,
  Menu,
  X,
} from "lucide-react";

import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

import "./Header.css";

const Header = () => {
  const { cartCount } = useCart();
  const { user } = useAuth();
  const { t, i18n } = useTranslation();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Смена языка без перезагрузки страницы
  const handleLanguageChange = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
    closeMenu();
  };

  const currentLang = i18n.language || "ru";

  return (
    <header className="header">
      <div className="header-container">

        {/* LOGO */}
        <Link to="/" className="logo" onClick={closeMenu}>
          <Store size={25} />
          <span>MiniShop</span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="header-nav desktop-nav">

          <Link to="/">{t("nav.products")}</Link>

          <Link to="/cart" className="cart-link">
            <ShoppingCart size={22} />
            <span>{t("nav.cart")}</span>
            <span className="cart-count">{cartCount}</span>
          </Link>

          {user ? (
            <Link to="/dashboard" className="user-name">
              <User size={19} />
              <span>{user.firstName || user.username}</span>
            </Link>
          ) : (
            <Link to="/login" className="login-link">
              {t("nav.login")}
            </Link>
          )}

          {/* ПЕРЕКЛЮЧАТЕЛЬ ЯЗЫКОВ (ДЕСКТОП) */}
          <div className="lang-switcher">
            <button
              type="button"
              onClick={() => handleLanguageChange("ru")}
              className={currentLang.startsWith("ru") ? "active" : ""}
            >
              RU
            </button>
            <span className="lang-divider">/</span>
            <button
              type="button"
              onClick={() => handleLanguageChange("en")}
              className={currentLang.startsWith("en") ? "active" : ""}
            >
              EN
            </button>
          </div>

        </nav>

        {/* BURGER BUTTON */}
        <button
          type="button"
          className="burger-button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMenuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>

      </div>

      {/* MOBILE MENU */}
      <nav
        id="mobile-navigation"
        className={`mobile-nav ${isMenuOpen ? "active" : ""}`}
      >

        <Link to="/" onClick={closeMenu}>
          <Store size={20} />
          <span>{t("nav.products")}</span>
        </Link>

        <Link to="/cart" onClick={closeMenu}>
          <ShoppingCart size={20} />
          <span>{t("nav.cart")}</span>
          <span className="cart-count">{cartCount}</span>
        </Link>

        {user ? (
          <Link to="/dashboard" onClick={closeMenu}>
            <User size={20} />
            <span>{user.firstName || user.username}</span>
          </Link>
        ) : (
          <Link to="/login" onClick={closeMenu}>
            <User size={20} />
            <span>{t("nav.login")}</span>
          </Link>
        )}

        {/* ПЕРЕКЛЮЧАТЕЛЬ ЯЗЫКОВ (МОБИЛЬНЫЙ) */}
        <div className="mobile-lang-switcher">
          <button
            type="button"
            onClick={() => handleLanguageChange("ru")}
            className={currentLang.startsWith("ru") ? "active" : ""}
          >
            Русский
          </button>
          <button
            type="button"
            onClick={() => handleLanguageChange("en")}
            className={currentLang.startsWith("en") ? "active" : ""}
          >
            English
          </button>
        </div>

      </nav>
    </header>
  );
};

export default Header;
