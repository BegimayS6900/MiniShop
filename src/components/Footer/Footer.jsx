import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
} from "lucide-react";

import {
  FaInstagram,
  FaTelegramPlane,
  FaWhatsapp,
} from "react-icons/fa";

import "./Footer.css";

const Footer = () => {
  const { t } = useTranslation();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Верхняя часть */}
        <div className="footer-main">

          {/* Логотип */}
          <div className="footer-about">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-icon">M</span>
              <span>MiniShop</span>
            </Link>

            <p className="footer-description">
              {t("footer.description")}
            </p>

            <div className="footer-socials">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>

              <a
                href="https://t.me"
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
              >
                <FaTelegramPlane />
              </a>

              <a
                href="https://whatsapp.com"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

          {/* Навигация */}
          <div className="footer-column">
            <h3>{t("footer.navigation")}</h3>

            <Link to="/">{t("footer.home")}</Link>
            <Link to="/profile">{t("footer.profile")}</Link>
            <Link to="/cart">{t("footer.cart")}</Link>
            <Link to="/orders">{t("footer.orders")}</Link>
          </div>

          {/* Покупателям */}
          <div className="footer-column">
            <h3>{t("footer.forCustomers")}</h3>

            <Link to="/">{t("footer.catalog")}</Link>
            <Link to="/checkout">{t("footer.checkout")}</Link>
            <Link to="/login">{t("footer.login")}</Link>
            <Link to="/register">{t("footer.register")}</Link>
          </div>

          {/* Контакты */}
          <div className="footer-column footer-contact">
            <h3>{t("footer.contacts")}</h3>

            <p>
              <MapPin size={17} />
              {t("footer.address")}
            </p>

            <p>
              <Phone size={17} />
              +996 700 000 000
            </p>

            <p>
              <Mail size={17} />
              support@minishop.com
            </p>

            <p>
              <Clock size={17} />
              {t("footer.workingHours")}
            </p>
          </div>

        </div>

        {/* Нижняя часть */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} MiniShop. {t("footer.rights")}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="footer-back-top"
            style={{ background: "none", border: "none", cursor: "pointer" }}
          >
            {t("footer.backToTop")} <ArrowRight size={16} />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
