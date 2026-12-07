import React, { useEffect } from "react";
import { CheckCircle, AlertCircle, X } from "lucide-react";

import { useNotification } from "../../context/NotificationContext";

import "./Notification.css";

const Notification = () => {
  const {
    notification,
    hideNotification,
  } = useNotification();

  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      hideNotification();
    }, 3000);

    return () => clearTimeout(timer);
  }, [notification, hideNotification]);

  if (!notification) return null;

  return (
    <div className={`notification ${notification.type}`}>
      {notification.type === "success" ? (
        <CheckCircle size={22} />
      ) : (
        <AlertCircle size={22} />
      )}

      <span>{notification.message}</span>

      <button onClick={hideNotification}>
        <X size={18} />
      </button>
    </div>
  );
};

export default Notification;
