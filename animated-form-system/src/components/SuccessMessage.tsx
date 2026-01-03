import React from 'react';
import { motion } from 'framer-motion';

export interface SuccessMessageProps {
  title?: string;
  message?: string;
  icon?: string;
  onReset?: () => void;
  className?: string;
}

export const SuccessMessage: React.FC<SuccessMessageProps> = ({
  title = 'Success!',
  message = 'Your form has been submitted successfully.',
  icon = '🎉',
  onReset,
  className = '',
}) => {
  return (
    <motion.div
      className={`success-container ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.5,
        ease: [0.68, -0.55, 0.265, 1.55],
      }}
    >
      <motion.div
        className="success-icon"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{
          delay: 0.2,
          duration: 0.6,
          type: 'spring',
          stiffness: 200,
        }}
      >
        {icon}
      </motion.div>

      <motion.h2
        className="success-title"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.4 }}
      >
        {title}
      </motion.h2>

      <motion.p
        className="success-message"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.4 }}
      >
        {message}
      </motion.p>

      {onReset && (
        <motion.button
          className="form-submit"
          onClick={onReset}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.4 }}
          style={{ marginTop: 'var(--spacing-xl)' }}
        >
          Submit Another
        </motion.button>
      )}
    </motion.div>
  );
};

export default SuccessMessage;
