export interface ValidationRule {
  type: 'required' | 'email' | 'minLength' | 'maxLength' | 'pattern' | 'custom';
  value?: any;
  message: string;
  validator?: (value: any) => boolean;
}

export interface FieldError {
  field: string;
  message: string;
}

export function validateField(
  value: any,
  rules: ValidationRule[]
): string | null {
  for (const rule of rules) {
    switch (rule.type) {
      case 'required':
        if (!value || (typeof value === 'string' && !value.trim())) {
          return rule.message;
        }
        break;

      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (value && !emailRegex.test(value)) {
          return rule.message;
        }
        break;

      case 'minLength':
        if (value && value.length < rule.value) {
          return rule.message;
        }
        break;

      case 'maxLength':
        if (value && value.length > rule.value) {
          return rule.message;
        }
        break;

      case 'pattern':
        if (value && rule.value && !rule.value.test(value)) {
          return rule.message;
        }
        break;

      case 'custom':
        if (rule.validator && !rule.validator(value)) {
          return rule.message;
        }
        break;
    }
  }

  return null;
}

export function validateForm(
  values: Record<string, any>,
  validationRules: Record<string, ValidationRule[]>
): FieldError[] {
  const errors: FieldError[] = [];

  Object.keys(validationRules).forEach((fieldName) => {
    const error = validateField(values[fieldName], validationRules[fieldName]);
    if (error) {
      errors.push({ field: fieldName, message: error });
    }
  });

  return errors;
}
