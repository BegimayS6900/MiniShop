import React from "react";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import {
  NotificationProvider
} from "./context/NotificationContext";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Notification from "./components/Notification/Notification";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

import ProductsPage from "./pages/ProductsPage/ProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage/ProductDetailsPage";
import CartPage from "./pages/CartPage/CartPage";
import LoginPage from "./pages/LoginPage/LoginPage";
import RegisterPage from "./pages/RegisterPage/RegisterPage";
import DashboardPage from "./pages/DashboardPage/DashboardPage";
import CheckoutPage from "./pages/CheckoutPage/CheckoutPage";
import ProfilePage from "./pages/ProfilePage/ProfilePage";
import OrdersPage from "./pages/OrdersPage/OrdersPage";


function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <NotificationProvider>

            <Header />

            <Notification />

            <Routes>
              <Route
                path="/"
                element={<ProductsPage />}
              />

              <Route
                path="/products/:id"
                element={<ProductDetailsPage />}
              />

              <Route
                path="/cart"
                element={<CartPage />}
              />

              <Route
                path="/login"
                element={<LoginPage />}
              />

              <Route
                path="/register"
                element={<RegisterPage />}
              />

              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/orders"
                element={
                  <ProtectedRoute>
                    <OrdersPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/checkout"
                element={<CheckoutPage />}
              />

              <Route
                path="/profile"
                element={<ProfilePage />}
              />
            </Routes>

            <Footer/>

          </NotificationProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
