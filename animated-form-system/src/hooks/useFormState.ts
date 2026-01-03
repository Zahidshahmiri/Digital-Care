import { useState, useCallback } from 'react';
import { validateForm, validateField, ValidationRule, FieldError } from '../utils/validation';

export type FormStatus = 'idle' | 'validating' | 'submitting' | 'success' | 'error';

export interface FormField {
  name: string;
  value: any;
  error: string | null;
  touched: boolean;
  focused: boolean;
}

export interface UseFormStateOptions {
  initialValues: Record<string, any>;
  validationRules?: Record<string, ValidationRule[]>;
  onSubmit?: (values: Record<string, any>) => Promise<void> | void;
  validateOnChange?: boolean;
  validateOnBlur?: boolean;
}

export interface UseFormStateReturn {
  values: Record<string, any>;
  errors: Record<string, string | null>;
  touched: Record<string, boolean>;
  focused: Record<string, boolean>;
  status: FormStatus;
  isValid: boolean;
  handleChange: (name: string, value: any) => void;
  handleBlur: (name: string) => void;
  handleFocus: (name: string) => void;
  handleSubmit: (e?: React.FormEvent) => Promise<void>;
  setFieldValue: (name: string, value: any) => void;
  setFieldError: (name: string, error: string | null) => void;
  resetForm: () => void;
  validateFormFields: () => boolean;
}

export function useFormState(options: UseFormStateOptions): UseFormStateReturn {
  const {
    initialValues,
    validationRules = {},
    onSubmit,
    validateOnChange = false,
    validateOnBlur = true,
  } = options;

  const [values, setValues] = useState<Record<string, any>>(initialValues);
  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [focused, setFocused] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<FormStatus>('idle');

  const handleChange = useCallback(
    (name: string, value: any) => {
      setValues((prev) => ({ ...prev, [name]: value }));

      if (validateOnChange && validationRules[name]) {
        const error = validateField(value, validationRules[name]);
        setErrors((prev) => ({ ...prev, [name]: error }));
      }
    },
    [validateOnChange, validationRules]
  );

  const handleBlur = useCallback(
    (name: string) => {
      setTouched((prev) => ({ ...prev, [name]: true }));
      setFocused((prev) => ({ ...prev, [name]: false }));

      if (validateOnBlur && validationRules[name]) {
        const error = validateField(values[name], validationRules[name]);
        setErrors((prev) => ({ ...prev, [name]: error }));
      }
    },
    [validateOnBlur, validationRules, values]
  );

  const handleFocus = useCallback((name: string) => {
    setFocused((prev) => ({ ...prev, [name]: true }));
  }, []);

  const validateFormFields = useCallback((): boolean => {
    const fieldErrors = validateForm(values, validationRules);
    const errorMap: Record<string, string | null> = {};

    fieldErrors.forEach((err) => {
      errorMap[err.field] = err.message;
    });

    setErrors(errorMap);
    return fieldErrors.length === 0;
  }, [values, validationRules]);

  const handleSubmit = useCallback(
    async (e?: React.FormEvent) => {
      if (e) {
        e.preventDefault();
      }

      setStatus('validating');

      const isValid = validateFormFields();

      if (!isValid) {
        setStatus('error');
        return;
      }

      if (onSubmit) {
        try {
          setStatus('submitting');
          await onSubmit(values);
          setStatus('success');
        } catch (error) {
          setStatus('error');
          console.error('Form submission error:', error);
        }
      } else {
        setStatus('success');
      }
    },
    [validateFormFields, onSubmit, values]
  );

  const setFieldValue = useCallback((name: string, value: any) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  }, []);

  const setFieldError = useCallback((name: string, error: string | null) => {
    setErrors((prev) => ({ ...prev, [name]: error }));
  }, []);

  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setFocused({});
    setStatus('idle');
  }, [initialValues]);

  const isValid = Object.values(errors).every((error) => !error);

  return {
    values,
    errors,
    touched,
    focused,
    status,
    isValid,
    handleChange,
    handleBlur,
    handleFocus,
    handleSubmit,
    setFieldValue,
    setFieldError,
    resetForm,
    validateFormFields,
  };
}
