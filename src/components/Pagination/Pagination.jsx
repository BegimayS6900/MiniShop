import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import "./Pagination.css";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const { t } = useTranslation();

  if (totalPages <= 1) return null;

  const getPages = () => {
    const pages = [];

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);

      if (currentPage > 3) {
        pages.push("...");
      }

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 2) {
        pages.push("...");
      }

      pages.push(totalPages);
    }

    return [...new Set(pages)];
  };

  return (
    <motion.div
      className="pagination"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.button
        type="button"
        whileHover={currentPage !== 1 ? { scale: 1.03 } : {}}
        whileTap={currentPage !== 1 ? { scale: 0.95 } : {}}
        className="pagination-arrow"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label={t("pagination.prevAria")}
      >
        <ChevronLeft size={18} />
        <span>{t("pagination.previous")}</span>
      </motion.button>

      <div className="pagination-numbers">
        {getPages().map((page, index) =>
          page === "..." ? (
            <span className="pagination-dots" key={`dots-${index}`}>
              ...
            </span>
          ) : (
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              key={page}
              className={
                currentPage === page
                  ? "page-number active"
                  : "page-number"
              }
              onClick={() => onPageChange(page)}
              aria-current={currentPage === page ? "page" : undefined}
            >
              {page}
            </motion.button>
          )
        )}
      </div>

      <motion.button
        type="button"
        whileHover={currentPage !== totalPages ? { scale: 1.03 } : {}}
        whileTap={currentPage !== totalPages ? { scale: 0.95 } : {}}
        className="pagination-arrow"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label={t("pagination.nextAria")}
      >
        <span>{t("pagination.next")}</span>
        <ChevronRight size={18} />
      </motion.button>
    </motion.div>
  );
};

export default Pagination;
