import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {React.ReactNode} props.icon
 * @param {string} props.title
 * @param {string} props.description
 * @param {string} [props.className]
 */
export default function Card({ icon, title, description, className = '' }) {
  return (
    <motion.div
      className={`bg-white p-8 rounded-lg shadow-lg text-center ${className}`}
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <div className="flex justify-center mb-4">
        <div className="bg-primary/10 text-primary p-4 rounded-full">
          {icon}
        </div>
      </div>
      <h3 className="text-xl font-bold mb-2 text-dark">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
}