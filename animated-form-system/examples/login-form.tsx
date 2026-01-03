import React from 'react';
import { AnimatedForm, FormFieldConfig, ValidationRule } from '../src';

const fields: FormFieldConfig[] = [
  {
    name: 'email',
    label: 'Email Address',
    type: 'email',
    placeholder: 'your@email.com',
    required: true,
    autoComplete: 'email',
  },
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    placeholder: '••••••••',
    required: true,
    autoComplete: 'current-password',
  },
];

const validationRules: Record<string, ValidationRule[]> = {
  email: [
    { type: 'required', message: 'Email is required' },
    { type: 'email', message: 'Please enter a valid email address' },
  ],
  password: [
    { type: 'required', message: 'Password is required' },
    { type: 'minLength', value: 6, message: 'Password must be at least 6 characters' },
  ],
};

export const LoginFormExample: React.FC = () => {
  const handleSubmit = async (values: Record<string, any>) => {
    console.log('Login form submitted:', values);
    
    // Simulate API call
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });

    if (response.ok) {
      const data = await response.json();
      localStorage.setItem('token', data.token);
      window.location.href = '/dashboard';
    }
  };

  return (
    <AnimatedForm
      fields={fields}
      initialValues={{
        email: '',
        password: '',
      }}
      validationRules={validationRules}
      onSubmit={handleSubmit}
      title="Welcome Back"
      description="Sign in to your account to continue"
      submitText="Sign In"
      successTitle="Welcome!"
      successMessage="You're being redirected..."
      theme="glassmorphism"
      validateOnBlur
    />
  );
};

export default LoginFormExample;
