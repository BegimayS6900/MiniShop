import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./CheckoutPage.css";

function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "cash",
  });

  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!cart || cart.length === 0) return;

    const newOrder = {
      id: Date.now(),
      date: new Date().toISOString(),
      customer: form,
      items: cart,
      total: cartTotal,
      status: "В обработке",
    };

    try {
      const oldOrders = JSON.parse(
        localStorage.getItem("orders") || "[]"
      );

      localStorage.setItem(
        "orders",
        JSON.stringify([...oldOrders, newOrder])
      );

      setOrderId(newOrder.id);
      clearCart();
      setOrderSuccess(true);
    } catch (error) {
      console.error("Ошибка сохранения заказа:", error);
      alert("Не удалось сохранить заказ");
    }
  };

  if (orderSuccess) {
    return (
      <div className="checkout-success">
        <h1>🎉 Заказ оформлен!</h1>
        <p>Спасибо за покупку!</p>
        <p>Номер заказа: {orderId}</p>

        <div className="checkout-success-links">
          <Link to="/orders">Перейти к моим заказам</Link>
          <Link to="/">Вернуться в магазин</Link>
        </div>
      </div>
    );
  }

  if (!cart || cart.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>Корзина пуста</h2>
        <Link to="/">Перейти к покупкам</Link>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <h1>Оформление заказа</h1>

        <form onSubmit={handleSubmit}>
          <div className="checkout-form">
            <h2>Данные покупателя</h2>

            <input
              type="text"
              name="name"
              placeholder="Ваше имя"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Номер телефона"
              value={form.phone}
              onChange={handleChange}
              required
            />

            <textarea
              name="address"
              placeholder="Адрес доставки"
              value={form.address}
              onChange={handleChange}
              required
            />

            <h2>Способ оплаты</h2>

            <select
              name="payment"
              value={form.payment}
              onChange={handleChange}
            >
              <option value="cash">
                Наличными при получении
              </option>

              <option value="card">
                Банковская карта (демо)
              </option>
            </select>
          </div>

          <div className="checkout-summary">
            <h2>Ваш заказ</h2>

            {cart.map((item) => (
              <div className="checkout-item" key={item.id}>
                <span>
                  {item.title} × {item.quantity}
                </span>

                <strong>
                  ${(Number(item.price) * Number(item.quantity)).toFixed(2)}
                </strong>
              </div>
            ))}

            <div className="checkout-total">
              <span>Итого:</span>
              <strong>${Number(cartTotal || 0).toFixed(2)}</strong>
            </div>

            <button type="submit">
              Подтвердить заказ
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CheckoutPage;
