
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./LoginPage.css";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      await login(username, password);

      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message || "Неверный логин или пароль"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Вход</h1>
        <p className="auth-subtitle">
          Войдите в свой аккаунт
        </p>

        {error && <div className="auth-error">{error}</div>}

        <label>Имя пользователя</label>
        <input
          type="text"
          placeholder="Введите username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <label>Пароль</label>
        <input
          type="password"
          placeholder="Введите пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Выполняется вход..." : "Войти"}
        </button>

        <p className="auth-footer">
          Нет аккаунта? <Link to="/register">Регистрация</Link>
        </p>
      </form>
    </main>
  );
};

export default LoginPage;
