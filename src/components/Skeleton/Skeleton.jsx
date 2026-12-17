import React from "react";
import { motion } from "framer-motion";
import "./Skeleton.css";

const Skeleton = () => {
  return (
    <motion.div
      className="skeleton-grid"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
    >
      {Array.from({ length: 12 }).map((_, index) => (
        <div className="skeleton-card" key={index}>
          <div className="skeleton-image"></div>

          <div className="skeleton-content">
            <div className="skeleton-line short"></div>
            <div className="skeleton-line"></div>
            <div className="skeleton-line medium"></div>
            <div className="skeleton-line price"></div>
            <div className="skeleton-button"></div>
          </div>
        </div>
      ))}
    </motion.div>
  );
};

export default Skeleton;
