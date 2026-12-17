import React from "react";
import { SearchX } from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const EmptyState = ({ onReset }) => {
  const { t } = useTranslation();

  return (
    <motion.div
      className="empty-state"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        initial={{ y: -10 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <SearchX size={55} color="#94a3b8" />
      </motion.div>

      <h2>{t("emptyState.title")}</h2>

      <p>{t("emptyState.description")}</p>

      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.95 }}
        onClick={onReset}
      >
        {t("emptyState.resetButton")}
      </motion.button>
    </motion.div>
  );
};

export default EmptyState;
