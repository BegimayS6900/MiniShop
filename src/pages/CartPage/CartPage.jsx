import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./CartPage.css";

const CartPage = () => {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    cartTotal,
  } = useCart();

  if (cart.length === 0) {
    return (
      <main className="cart-page">
        <div className="cart-empty">
          <h1>Корзина пуста</h1>
          <p>Добавьте товары, чтобы оформить покупку.</p>

          <Link to="/" className="cart-continue">
            Перейти к товарам
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <div className="cart-container">
        <h1>Моя корзина</h1>

        <div className="cart-content">
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.thumbnail} alt={item.title} />

                <div className="cart-item-info">
                  <h3>{item.title}</h3>
                  <p>${item.price}</p>

                  <div className="quantity-controls">
                    <button onClick={() => decreaseQuantity(item.id)}>
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => increaseQuantity(item.id)}>
                      +
                    </button>
                  </div>
                </div>

                <div className="cart-item-actions">
                  <strong>
                    ${(item.price * item.quantity).toFixed(2)}
                  </strong>

                  <button
                    className="remove-button"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="cart-summary">
            <h2>Итого</h2>

            <p>
              Товаров:{" "}
              {cart.reduce((sum, item) => sum + item.quantity, 0)}
            </p>

            <h3>${cartTotal.toFixed(2)}</h3>

            <Link to="/checkout" className="checkout-button">
              Оформить заказ
            </Link>

            <Link to="/" className="continue-link">
              Продолжить покупки
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default CartPage;
