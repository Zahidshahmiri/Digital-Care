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
    name: 'name',
    label: 'First Name',
    type: 'text',
    placeholder: 'John',
    autoComplete: 'given-name',
  },
];

const validationRules: Record<string, ValidationRule[]> = {
  email: [
    { type: 'required', message: 'Email is required' },
    { type: 'email', message: 'Please enter a valid email address' },
  ],
};

export const NewsletterSignupExample: React.FC = () => {
  const handleSubmit = async (values: Record<string, any>) => {
    console.log('Newsletter signup:', values);
    
    await fetch('/api/newsletter/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });
  };

  return (
    <AnimatedForm
      fields={fields}
      initialValues={{
        email: '',
        name: '',
      }}
      validationRules={validationRules}
      onSubmit={handleSubmit}
      title="Stay Updated"
      description="Subscribe to our newsletter for the latest updates and exclusive content."
      submitText="Subscribe"
      successTitle="You're Subscribed!"
      successMessage="Check your inbox for a confirmation email."
      theme="glassmorphism"
      enableAvatar={true}
      enable3D={true}
      validateOnBlur
    />
  );
};

export default NewsletterSignupExample;
