import React from 'react';
import { AnimatedForm, FormFieldConfig, ValidationRule } from '../src';

const fields: FormFieldConfig[] = [
  {
    name: 'name',
    label: 'Full Name',
    type: 'text',
    placeholder: 'John Doe',
    required: true,
    autoComplete: 'name',
  },
  {
    name: 'email',
    label: 'Email Address',
    type: 'email',
    placeholder: 'john@example.com',
    required: true,
    autoComplete: 'email',
  },
  {
    name: 'company',
    label: 'Company',
    type: 'text',
    placeholder: 'Acme Inc.',
    autoComplete: 'organization',
  },
  {
    name: 'phone',
    label: 'Phone Number',
    type: 'tel',
    placeholder: '+1 (555) 123-4567',
    autoComplete: 'tel',
  },
  {
    name: 'message',
    label: 'Message',
    type: 'textarea',
    placeholder: 'Tell us about your project...',
    required: true,
  },
];

const validationRules: Record<string, ValidationRule[]> = {
  name: [
    { type: 'required', message: 'Name is required' },
    { type: 'minLength', value: 2, message: 'Name must be at least 2 characters' },
  ],
  email: [
    { type: 'required', message: 'Email is required' },
    { type: 'email', message: 'Please enter a valid email address' },
  ],
  phone: [
    {
      type: 'pattern',
      value: /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
      message: 'Please enter a valid phone number',
    },
  ],
  message: [
    { type: 'required', message: 'Message is required' },
    { type: 'minLength', value: 20, message: 'Please provide more details (minimum 20 characters)' },
    { type: 'maxLength', value: 1000, message: 'Message is too long (maximum 1000 characters)' },
  ],
};

export const ContactFormExample: React.FC = () => {
  const handleSubmit = async (values: Record<string, any>) => {
    console.log('Contact form submitted:', values);
    
    // Simulate API call
    await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });
  };

  return (
    <AnimatedForm
      fields={fields}
      initialValues={{
        name: '',
        email: '',
        company: '',
        phone: '',
        message: '',
      }}
      validationRules={validationRules}
      onSubmit={handleSubmit}
      title="Get in Touch"
      description="Have a question or want to work together? We'd love to hear from you!"
      submitText="Send Message"
      successTitle="Message Sent!"
      successMessage="Thanks for reaching out! We'll get back to you within 24 hours."
      theme="glassmorphism"
      validateOnBlur
    />
  );
};

export default ContactFormExample;
