
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../../services/authService";
import "./RegisterPage.css";

const RegisterPage = () => {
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

    setSuccess("Регистрация прошла успешно! Теперь войдите в аккаунт.");

    setTimeout(() => {
      navigate("/login");
    }, 1500);

  } catch (err) {
    setError(err.message || "Ошибка регистрации");
  } finally {
    setLoading(false);
  }
};


  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Регистрация</h1>
        <p className="auth-subtitle">
          Заполните форму
        </p>

        {error && <div className="auth-error">{error}</div>}
        {success && <div className="auth-success">{success}</div>}

        <label>Имя</label>
        <input
          name="firstName"
          value={form.firstName}
          onChange={handleChange}
          placeholder="Ваше имя"
          required
        />

        <label>Фамилия</label>
        <input
          name="lastName"
          value={form.lastName}
          onChange={handleChange}
          placeholder="Ваша фамилия"
          required
        />

        <label>Username</label>
        <input
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="Придумайте username"
          required
        />

        <label>Пароль</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Придумайте пароль"
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Отправка..." : "Зарегистрироваться"}
        </button>

        <p className="auth-footer">
          Уже есть аккаунт? <Link to="/login">Войти</Link>
        </p>
      </form>
    </main>
  );
};

export default RegisterPage;
