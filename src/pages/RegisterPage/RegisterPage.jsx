import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { registerUser } from "../../services/authService";
import "./RegisterPage.css";

const RegisterPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    username: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      await registerUser(form);

      setSuccess(t("auth.registerSuccess"));

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      setError(err.message || t("auth.registerError"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <motion.form
        className="auth-card"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35 }}
      >
        <h1>{t("auth.registerTitle")}</h1>
        <p className="auth-subtitle">{t("auth.registerSubtitle")}</p>

        <AnimatePresence>
          {error && (
            <motion.div
              className="auth-error"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
            >
              {error}
            </motion.div>
          )}
          {success && (
            <motion.div
              className="auth-success"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
            >
              {success}
            </motion.div>
          )}
        </AnimatePresence>

        <label>{t("auth.firstNameLabel")}</label>
        <input
          name="firstName"
          value={form.firstName}
          onChange={handleChange}
          placeholder={t("auth.firstNamePlaceholder")}
          required
        />

        <label>{t("auth.lastNameLabel")}</label>
        <input
          name="lastName"
          value={form.lastName}
          onChange={handleChange}
          placeholder={t("auth.lastNamePlaceholder")}
          required
        />

        <label>{t("auth.usernameLabel")}</label>
        <input
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder={t("auth.createUsernamePlaceholder")}
          required
        />

        <label>{t("auth.passwordLabel")}</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder={t("auth.createPasswordPlaceholder")}
          required
        />

        <motion.button
          type="submit"
          disabled={loading}
          whileHover={!loading ? { scale: 1.02 } : {}}
          whileTap={!loading ? { scale: 0.97 } : {}}
        >
          {loading ? t("auth.registering") : t("auth.registerButton")}
        </motion.button>

        <p className="auth-footer">
          {t("auth.hasAccount")} <Link to="/login">{t("auth.loginLink")}</Link>
        </p>
      </motion.form>
    </main>
  );
};

export default RegisterPage;
