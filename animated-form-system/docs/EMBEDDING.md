# Embedding Guide

This guide shows you how to embed the Animated Form System in various environments.

## Table of Contents

- [React Application](#react-application)
- [Next.js](#nextjs)
- [Vanilla JavaScript](#vanilla-javascript)
- [WordPress](#wordpress)
- [HTML/PHP Sites](#htmlphp-sites)
- [iframe Embedding](#iframe-embedding)

---

## React Application

### Installation

```bash
npm install @animated-form/core
```

### Usage

```tsx
import React from 'react';
import { AnimatedForm } from '@animated-form/core';

function App() {
  const fields = [
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'message', label: 'Message', type: 'textarea', required: true },
  ];

  const validationRules = {
    email: [
      { type: 'required', message: 'Email is required' },
      { type: 'email', message: 'Invalid email' },
    ],
    message: [
      { type: 'required', message: 'Message is required' },
    ],
  };

  const handleSubmit = async (values) => {
    await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });
  };

  return (
    <AnimatedForm
      fields={fields}
      initialValues={{ email: '', message: '' }}
      validationRules={validationRules}
      onSubmit={handleSubmit}
      title="Contact Us"
    />
  );
}

export default App;
```

---

## Next.js

### Dynamic Import (Recommended)

Since the component uses browser APIs, use dynamic import with SSR disabled:

```tsx
import dynamic from 'next/dynamic';

const AnimatedForm = dynamic(
  () => import('@animated-form/core').then(mod => mod.AnimatedForm),
  { ssr: false }
);

export default function ContactPage() {
  // ... form configuration

  return <AnimatedForm {...props} />;
}
```

### App Router (Next.js 13+)

```tsx
'use client';

import { AnimatedForm } from '@animated-form/core';

export default function ContactForm() {
  // ... configuration
  return <AnimatedForm {...props} />;
}
```

---

## Vanilla JavaScript

### Using UMD Build

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Animated Form</title>
</head>
<body>
  <!-- Mount point -->
  <div id="animated-form-root"></div>

  <!-- Load React -->
  <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>

  <!-- Load Animated Form -->
  <script src="https://cdn.example.com/animated-form.umd.js"></script>

  <!-- Initialize -->
  <script>
    const fields = [
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'message', label: 'Message', type: 'textarea', required: true }
    ];

    const validationRules = {
      email: [
        { type: 'required', message: 'Email is required' },
        { type: 'email', message: 'Invalid email' }
      ],
      message: [
        { type: 'required', message: 'Message is required' }
      ]
    };

    const handleSubmit = async function(values) {
      console.log('Form submitted:', values);
      // Your API call here
    };

    // Render form
    AnimatedForm.render('#animated-form-root', {
      fields: fields,
      initialValues: { email: '', message: '' },
      validationRules: validationRules,
      onSubmit: handleSubmit,
      title: 'Contact Us'
    });
  </script>
</body>
</html>
```

### Web Component (Custom Element)

```html
<animated-form
  title="Contact Us"
  submit-url="/api/contact"
  theme="glassmorphism"
></animated-form>

<script type="module">
  import { defineAnimatedFormElement } from 'https://cdn.example.com/animated-form.esm.js';
  
  defineAnimatedFormElement();
  
  // Configure via attributes or JavaScript
  const form = document.querySelector('animated-form');
  form.configure({
    fields: [...],
    validationRules: {...}
  });
</script>
```

---

## WordPress

### As a Plugin

1. **Install via WordPress Admin:**
   - Upload plugin ZIP file
   - Activate the plugin

2. **Use Shortcode:**

```php
[animated_form 
  title="Contact Us"
  fields="email,name,message"
  submit_url="/wp-json/contact/v1/submit"
]
```

### Custom Implementation

In your theme's `functions.php`:

```php
function enqueue_animated_form_scripts() {
    wp_enqueue_script(
        'react',
        'https://unpkg.com/react@18/umd/react.production.min.js',
        array(),
        '18.2.0',
        true
    );
    
    wp_enqueue_script(
        'react-dom',
        'https://unpkg.com/react-dom@18/umd/react-dom.production.min.js',
        array('react'),
        '18.2.0',
        true
    );
    
    wp_enqueue_script(
        'animated-form',
        get_template_directory_uri() . '/assets/js/animated-form.umd.js',
        array('react', 'react-dom'),
        '1.0.0',
        true
    );
}
add_action('wp_enqueue_scripts', 'enqueue_animated_form_scripts');
```

In your template:

```php
<div id="contact-form"></div>

<script>
jQuery(document).ready(function($) {
    AnimatedForm.render('#contact-form', {
        fields: [
            { name: 'email', label: 'Email', type: 'email', required: true },
            { name: 'message', label: 'Message', type: 'textarea', required: true }
        ],
        initialValues: { email: '', message: '' },
        onSubmit: async function(values) {
            const response = await fetch('<?php echo admin_url("admin-ajax.php"); ?>', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams({
                    action: 'submit_contact_form',
                    ...values
                })
            });
            return response.json();
        }
    });
});
</script>
```

---

## HTML/PHP Sites

### Direct Integration

```php
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Contact - My Site</title>
    <link rel="stylesheet" href="/assets/css/animated-form.css">
</head>
<body>
    <div class="container">
        <div id="contact-form"></div>
    </div>

    <script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
    <script src="/assets/js/animated-form.umd.js"></script>
    
    <script>
        AnimatedForm.render('#contact-form', {
            fields: [
                { name: 'name', label: 'Name', type: 'text', required: true },
                { name: 'email', label: 'Email', type: 'email', required: true },
                { name: 'message', label: 'Message', type: 'textarea', required: true }
            ],
            initialValues: { name: '', email: '', message: '' },
            validationRules: {
                name: [{ type: 'required', message: 'Name is required' }],
                email: [
                    { type: 'required', message: 'Email is required' },
                    { type: 'email', message: 'Invalid email' }
                ],
                message: [{ type: 'required', message: 'Message is required' }]
            },
            onSubmit: async function(values) {
                const formData = new FormData();
                Object.keys(values).forEach(key => formData.append(key, values[key]));
                
                const response = await fetch('/contact-submit.php', {
                    method: 'POST',
                    body: formData
                });
                
                if (!response.ok) throw new Error('Submission failed');
            },
            title: 'Contact Us',
            theme: 'glassmorphism'
        });
    </script>
</body>
</html>
```

### PHP Backend Handler (`contact-submit.php`)

```php
<?php
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$name = filter_input(INPUT_POST, 'name', FILTER_SANITIZE_STRING);
$email = filter_input(INPUT_POST, 'email', FILTER_SANITIZE_EMAIL);
$message = filter_input(INPUT_POST, 'message', FILTER_SANITIZE_STRING);

// Validate
if (empty($name) || empty($email) || empty($message)) {
    http_response_code(400);
    echo json_encode(['error' => 'All fields are required']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid email address']);
    exit;
}

// Send email
$to = 'your@email.com';
$subject = 'New Contact Form Submission';
$body = "Name: $name\nEmail: $email\n\nMessage:\n$message";
$headers = "From: $email\r\nReply-To: $email\r\n";

$sent = mail($to, $subject, $body, $headers);

if ($sent) {
    echo json_encode(['success' => true, 'message' => 'Message sent successfully']);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to send message']);
}
?>
```

---

## iframe Embedding

### Host Provider Setup

Create an HTML file to serve in the iframe:

```html
<!-- form-embed.html -->
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Animated Form</title>
    <style>
        body { margin: 0; padding: 20px; background: transparent; }
    </style>
</head>
<body>
    <div id="form-root"></div>
    
    <script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
    <script src="/animated-form.umd.js"></script>
    
    <script>
        // Parse URL parameters for configuration
        const params = new URLSearchParams(window.location.search);
        const formId = params.get('formId') || 'default';
        
        // Fetch configuration
        fetch(`/api/forms/${formId}`)
            .then(res => res.json())
            .then(config => {
                AnimatedForm.render('#form-root', config);
            });
    </script>
</body>
</html>
```

### Client-Side Embedding

```html
<!-- Embed on any site -->
<iframe
    src="https://yourdomain.com/form-embed.html?formId=contact"
    width="100%"
    height="800"
    frameborder="0"
    style="border: none; max-width: 600px; margin: 0 auto; display: block;"
    title="Contact Form"
></iframe>
```

### Responsive iframe

```html
<style>
.form-iframe-container {
    position: relative;
    width: 100%;
    max-width: 600px;
    margin: 0 auto;
}

.form-iframe-container iframe {
    width: 100%;
    height: 800px;
    border: none;
}

@media (max-width: 640px) {
    .form-iframe-container iframe {
        height: 900px;
    }
}
</style>

<div class="form-iframe-container">
    <iframe
        src="https://yourdomain.com/form-embed.html?formId=contact"
        title="Contact Form"
    ></iframe>
</div>
```

---

## Configuration Options

All embedding methods support these configuration options:

```javascript
{
  // Required
  fields: [...],
  initialValues: {...},
  
  // Optional
  validationRules: {...},
  onSubmit: async (values) => {...},
  title: 'Form Title',
  description: 'Form description',
  submitText: 'Submit',
  successTitle: 'Success!',
  successMessage: 'Form submitted successfully',
  riveFile: '/path/to/avatar.riv',
  enableAvatar: true,
  enable3D: true,
  theme: 'glassmorphism',
  validateOnChange: false,
  validateOnBlur: true,
}
```

---

## Security Considerations

### CORS (Cross-Origin Resource Sharing)

If embedding across domains, configure CORS on your server:

```php
// PHP
header('Access-Control-Allow-Origin: https://trusted-domain.com');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');
```

### Content Security Policy

Add to your HTML `<head>`:

```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline' https://unpkg.com; 
               style-src 'self' 'unsafe-inline';
               connect-src 'self' https://api.yourdomain.com;">
```

### Rate Limiting

Implement rate limiting on your form submission endpoint to prevent abuse.

---

## Troubleshooting

### Form not rendering

1. Check browser console for errors
2. Verify React and ReactDOM are loaded before AnimatedForm
3. Ensure the mount element exists before render call

### Rive animations not showing

1. Check if the Rive file path is correct
2. Verify browser supports WebGL
3. Check if `enableAvatar` is set to `true`

### Validation not working

1. Ensure validation rules are properly formatted
2. Check field names match between `fields` and `validationRules`
3. Verify `validateOnBlur` or `validateOnChange` is enabled

---

## Support

For more help:
- [Full Documentation](../README.md)
- [Component API](../README.md#component-api)
- [Examples](../examples/)
