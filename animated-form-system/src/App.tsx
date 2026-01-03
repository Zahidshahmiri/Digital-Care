import React, { useState } from 'react';
import { AnimatedForm, FormFieldConfig } from './components/AnimatedForm';
import { ValidationRule } from './utils/validation';
import './styles/form.css';

const contactFormFields: FormFieldConfig[] = [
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
    placeholder: 'Tell us what you need...',
    required: true,
  },
];

const loginFormFields: FormFieldConfig[] = [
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
  name: [
    {
      type: 'required',
      message: 'Name is required',
    },
    {
      type: 'minLength',
      value: 2,
      message: 'Name must be at least 2 characters',
    },
  ],
  email: [
    {
      type: 'required',
      message: 'Email is required',
    },
    {
      type: 'email',
      message: 'Please enter a valid email address',
    },
  ],
  password: [
    {
      type: 'required',
      message: 'Password is required',
    },
    {
      type: 'minLength',
      value: 6,
      message: 'Password must be at least 6 characters',
    },
  ],
  message: [
    {
      type: 'required',
      message: 'Message is required',
    },
    {
      type: 'minLength',
      value: 10,
      message: 'Message must be at least 10 characters',
    },
  ],
};

function App() {
  const [selectedDemo, setSelectedDemo] = useState<'contact' | 'login'>('contact');
  const [theme, setTheme] = useState<'glassmorphism' | 'neumorphism'>('glassmorphism');

  const handleSubmit = async (values: Record<string, any>) => {
    console.log('Form submitted:', values);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    alert(`Form submitted successfully!\n${JSON.stringify(values, null, 2)}`);
  };

  return (
    <div className="app" style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: 'var(--spacing-2xl)',
      fontFamily: 'var(--font-family)',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        <header style={{
          textAlign: 'center',
          marginBottom: 'var(--spacing-3xl)',
          color: 'white',
        }}>
          <h1 style={{
            fontSize: 'var(--font-size-4xl)',
            fontWeight: 'var(--font-weight-bold)',
            marginBottom: 'var(--spacing-md)',
          }}>
            Animated Form System
          </h1>
          <p style={{
            fontSize: 'var(--font-size-xl)',
            opacity: 0.9,
          }}>
            Creative, embeddable forms with 3D animations and interactive avatars
          </p>
        </header>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 'var(--spacing-md)',
          marginBottom: 'var(--spacing-xl)',
          flexWrap: 'wrap',
        }}>
          <button
            onClick={() => setSelectedDemo('contact')}
            style={{
              padding: 'var(--spacing-sm) var(--spacing-lg)',
              fontSize: 'var(--font-size-base)',
              fontWeight: 'var(--font-weight-medium)',
              color: selectedDemo === 'contact' ? 'white' : 'rgba(255,255,255,0.7)',
              background: selectedDemo === 'contact' ? 'rgba(255,255,255,0.2)' : 'transparent',
              border: '2px solid rgba(255,255,255,0.3)',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
              transition: 'all var(--transition-base)',
            }}
          >
            Contact Form
          </button>
          <button
            onClick={() => setSelectedDemo('login')}
            style={{
              padding: 'var(--spacing-sm) var(--spacing-lg)',
              fontSize: 'var(--font-size-base)',
              fontWeight: 'var(--font-weight-medium)',
              color: selectedDemo === 'login' ? 'white' : 'rgba(255,255,255,0.7)',
              background: selectedDemo === 'login' ? 'rgba(255,255,255,0.2)' : 'transparent',
              border: '2px solid rgba(255,255,255,0.3)',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
              transition: 'all var(--transition-base)',
            }}
          >
            Login Form
          </button>
          <button
            onClick={() => setTheme(theme === 'glassmorphism' ? 'neumorphism' : 'glassmorphism')}
            style={{
              padding: 'var(--spacing-sm) var(--spacing-lg)',
              fontSize: 'var(--font-size-base)',
              fontWeight: 'var(--font-weight-medium)',
              color: 'white',
              background: 'rgba(255,255,255,0.2)',
              border: '2px solid rgba(255,255,255,0.3)',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
              transition: 'all var(--transition-base)',
            }}
          >
            Theme: {theme}
          </button>
        </div>

        {selectedDemo === 'contact' ? (
          <AnimatedForm
            key={`contact-${theme}`}
            fields={contactFormFields}
            initialValues={{
              name: '',
              email: '',
              phone: '',
              message: '',
            }}
            validationRules={validationRules}
            onSubmit={handleSubmit}
            title="Contact Us"
            description="We'd love to hear from you! Fill out the form and we'll get back to you soon."
            submitText="Send Message"
            successTitle="Message Sent!"
            successMessage="Thanks for reaching out! We'll get back to you as soon as possible."
            theme={theme}
            validateOnBlur
          />
        ) : (
          <AnimatedForm
            key={`login-${theme}`}
            fields={loginFormFields}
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
            successMessage="You've successfully logged in."
            theme={theme}
            validateOnBlur
          />
        )}

        <footer style={{
          textAlign: 'center',
          marginTop: 'var(--spacing-3xl)',
          color: 'white',
          opacity: 0.8,
        }}>
          <p style={{ fontSize: 'var(--font-size-sm)' }}>
            Built with React, Framer Motion, and Rive
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
