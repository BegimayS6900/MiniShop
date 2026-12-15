
import React, { useState } from "react";
import { Link, useNavigate, Navigate } from "react-router-dom";

import {
  User,
  Mail,
  ArrowLeft,
  Save,
  ShieldCheck,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import "./ProfilePage.css";

const ProfilePage = () => {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    username: user?.username || "",
    email: user?.email || "",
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

  // Сохранение профиля и возврат в Dashboard
  const handleSubmit = (e) => {
    e.preventDefault();

    updateUser({
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      username: formData.username.trim(),
      email: formData.email.trim(),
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
          Назад в личный кабинет
        </Link>

        <div className="profile-heading">
          <span>ЛИЧНЫЙ КАБИНЕТ</span>
          <h1>Мой профиль</h1>
          <p>
            Управляйте личной информацией своего аккаунта.
          </p>
        </div>

        <div className="profile-layout">

          {/* Карточка пользователя */}
          <aside className="profile-sidebar">

            <div className="profile-user-avatar">
              <User size={45} />
            </div>

            <h2>
              {formData.firstName || formData.username}
            </h2>

            <p>
              {formData.email || "Email не указан"}
            </p>

            <div className="profile-account-status">
              <ShieldCheck size={18} />
              Аккаунт активен
            </div>

            <div className="profile-sidebar-info">
              <span>Username</span>
              <strong>@{formData.username}</strong>
            </div>

          </aside>

          {/* Редактирование профиля */}
          <section className="profile-form-card">

            <div className="profile-form-heading">
              <h2>Личная информация</h2>
              <p>
                Измените данные своего аккаунта.
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="profile-input-group">
                <label>Имя</label>

                <div className="profile-input-wrapper">
                  <User size={19} />

                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Введите имя"
                    required
                  />
                </div>
              </div>

              <div className="profile-input-group">
                <label>Фамилия</label>

                <div className="profile-input-wrapper">
                  <User size={19} />

                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Введите фамилию"
                  />
                </div>
              </div>

              <div className="profile-input-group">
                <label>Имя пользователя</label>

                <div className="profile-input-wrapper">
                  <User size={19} />

                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Username"
                    required
                  />
                </div>
              </div>

              <div className="profile-input-group">
                <label>Email</label>

                <div className="profile-input-wrapper">
                  <Mail size={19} />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Введите email"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="profile-save-button"
              >
                <Save size={19} />
                Сохранить изменения
              </button>

            </form>

            {/* Выход из аккаунта */}
            <div className="profile-danger-zone">
              <h3>Выход из аккаунта</h3>

              <p>
                Завершить текущий сеанс MiniShop.
              </p>

              <button
                type="button"
                onClick={handleLogout}
              >
                Выйти из аккаунта
              </button>
            </div>

          </section>
        </div>
      </div>
    </main>
  );
};

export default ProfilePage;
