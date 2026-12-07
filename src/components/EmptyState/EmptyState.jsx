
import React from "react";
import { SearchX } from "lucide-react";

const EmptyState = ({ onReset }) => {
  return (
    <div className="empty-state">
      <SearchX size={55} color="#94a3b8" />

      <h2>Товары не найдены</h2>

      <p>
        Попробуйте изменить поисковый запрос
        или выбрать другую категорию.
      </p>

      <button onClick={onReset}>
        Сбросить фильтры
      </button>
    </div>
  );
};

export default EmptyState;
