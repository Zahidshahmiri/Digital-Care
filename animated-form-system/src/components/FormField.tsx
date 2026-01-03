import React, { useCallback } from 'react';
import { motion } from 'framer-motion';
import { focusVariants, errorShakeVariants } from '../utils/animations';

export interface FormFieldProps {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'password' | 'tel' | 'url' | 'textarea';
  value: any;
  error?: string | null;
  touched?: boolean;
  focused?: boolean;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  onChange: (name: string, value: any) => void;
  onBlur: (name: string) => void;
  onFocus: (name: string) => void;
  className?: string;
  autoComplete?: string;
}

export const FormField: React.FC<FormFieldProps> = ({
  name,
  label,
  type = 'text',
  value,
  error,
  touched,
  focused,
  placeholder,
  required = false,
  disabled = false,
  onChange,
  onBlur,
  onFocus,
  className = '',
  autoComplete,
}) => {
  const showError = touched && error;
  const isTextarea = type === 'textarea';

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      onChange(name, e.target.value);
    },
    [name, onChange]
  );

  const handleBlur = useCallback(() => {
    onBlur(name);
  }, [name, onBlur]);

  const handleFocus = useCallback(() => {
    onFocus(name);
  }, [name, onFocus]);

  const fieldClasses = [
    'form-field',
    focused ? 'focused' : '',
    showError ? 'error' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const InputComponent = isTextarea ? 'textarea' : 'input';
  const inputClassName = isTextarea ? 'form-textarea' : 'form-input';

  return (
    <motion.div
      className={fieldClasses}
      variants={focusVariants}
      animate={focused ? 'focus' : 'blur'}
      custom={0}
    >
      <label htmlFor={name} className="form-label">
        {label}
        {required && <span className="text-error"> *</span>}
      </label>

      <motion.div
        animate={showError ? 'shake' : ''}
        variants={errorShakeVariants}
      >
        <InputComponent
          id={name}
          name={name}
          type={!isTextarea ? type : undefined}
          value={value || ''}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          onChange={handleChange}
          onBlur={handleBlur}
          onFocus={handleFocus}
          className={inputClassName}
          autoComplete={autoComplete}
          aria-invalid={showError ? 'true' : 'false'}
          aria-describedby={showError ? `${name}-error` : undefined}
        />
      </motion.div>

      {showError && (
        <motion.div
          className="error-message"
          id={`${name}-error`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          role="alert"
        >
          <span className="error-icon" aria-hidden="true">⚠️</span>
          <span>{error}</span>
        </motion.div>
      )}
    </motion.div>
  );
};

export default FormField;
