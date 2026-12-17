import React, { useEffect } from "react";
import { CheckCircle, AlertCircle, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";

import { useNotification } from "../../context/NotificationContext";

import "./Notification.css";

const Notification = () => {
  const { notification, hideNotification } = useNotification();
  const { t } = useTranslation();

  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      hideNotification();
    }, 3000);

    return () => clearTimeout(timer);
  }, [notification, hideNotification]);

  return (
    <AnimatePresence>
      {notification && (
        <motion.div
          key={notification.message}
          className={`notification ${notification.type}`}
          initial={{ opacity: 0, y: -30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          transition={{ duration: 0.25 }}
        >
          {notification.type === "success" ? (
            <CheckCircle size={22} />
          ) : (
            <AlertCircle size={22} />
          )}

          <span>{notification.message}</span>

          <button
            type="button"
            onClick={hideNotification}
            aria-label={t("notifications.close")}
          >
            <X size={18} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Notification;
