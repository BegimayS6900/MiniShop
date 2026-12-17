import React, { useState } from "react";
import { Link, useNavigate, Navigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

import {
  User,
  Mail,
  ArrowLeft,
  Save,
  ShieldCheck,
  Phone,
  MapPin,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import "./ProfilePage.css";

const ProfilePage = () => {
  const { t } = useTranslation();
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    username: user?.username || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
  });

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    updateUser({
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      username: formData.username.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      address: formData.address.trim(),
    });

    navigate("/dashboard", { replace: true });
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <main className="profile-page">
      <div className="profile-container">

        <Link to="/dashboard" className="profile-back">
          <ArrowLeft size={18} />
          {t("profile.backToDashboard")}
        </Link>

        <motion.div
          className="profile-heading"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <span>{t("profile.label")}</span>
          <h1>{t("profile.title")}</h1>
          <p>{t("profile.subtitle")}</p>
        </motion.div>

        <div className="profile-layout">

          <motion.aside
            className="profile-sidebar"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: 0.1 }}
          >
            <div className="profile-user-avatar">
              <User size={45} />
            </div>

            <h2>{formData.firstName || formData.username}</h2>

            <p>{formData.email || t("profile.emailNotSpecified")}</p>

            <div className="profile-account-status">
              <ShieldCheck size={18} />
              {t("profile.accountActive")}
            </div>

            <div className="profile-sidebar-info">
              <span>{t("profile.username")}</span>
              <strong>@{formData.username}</strong>
            </div>
          </motion.aside>

          <motion.section
            className="profile-form-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: 0.15 }}
          >
            <div className="profile-form-heading">
              <h2>{t("profile.personalInfoTitle")}</h2>
              <p>{t("profile.personalInfoSubtitle")}</p>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="profile-input-group">
                <label>{t("profile.firstNameLabel")}</label>
                <div className="profile-input-wrapper">
                  <User size={19} />
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder={t("profile.firstNamePlaceholder")}
                    required
                  />
                </div>
              </div>

              <div className="profile-input-group">
                <label>{t("profile.lastNameLabel")}</label>
                <div className="profile-input-wrapper">
                  <User size={19} />
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder={t("profile.lastNamePlaceholder")}
                  />
                </div>
              </div>

              <div className="profile-input-group">
                <label>{t("profile.usernameLabel")}</label>
                <div className="profile-input-wrapper">
                  <User size={19} />
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder={t("profile.usernamePlaceholder")}
                    required
                  />
                </div>
              </div>

              <div className="profile-input-group">
                <label>{t("profile.emailLabel")}</label>
                <div className="profile-input-wrapper">
                  <Mail size={19} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t("profile.emailPlaceholder")}
                  />
                </div>
              </div>

              <div className="profile-input-group">
                <label>{t("profile.phoneLabel")}</label>
                <div className="profile-input-wrapper">
                  <Phone size={19} />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={t("profile.phonePlaceholder")}
                  />
                </div>
              </div>

              <div className="profile-input-group">
                <label>{t("profile.addressLabel")}</label>
                <div className="profile-input-wrapper">
                  <MapPin size={19} />
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder={t("profile.addressPlaceholder")}
                  />
                </div>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                className="profile-save-button"
              >
                <Save size={19} />
                {t("profile.saveButton")}
              </motion.button>

            </form>

            <div className="profile-danger-zone">
              <h3>{t("profile.logoutSectionTitle")}</h3>
              <p>{t("profile.logoutSectionSubtitle")}</p>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleLogout}
              >
                {t("profile.logoutButton")}
              </motion.button>
            </div>

          </motion.section>
        </div>
      </div>
    </main>
  );
};

export default ProfilePage;
