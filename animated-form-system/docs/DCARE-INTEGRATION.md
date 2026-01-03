# D.Care Integration Guide

Guide for integrating the Animated Form System into the D.Care hospital management application.

## Overview

The Animated Form System can enhance the D.Care user experience by adding interactive, animated forms to:
- Patient registration
- Doctor appointment booking
- Contact forms
- Login/authentication pages
- Feedback forms

## Integration Options

### Option 1: React Components (Recommended for New Features)

If you're building new features with React:

```tsx
import { AnimatedForm } from './animated-form-system/src';

// Patient Registration Form
const PatientRegistrationForm = () => {
  const fields = [
    { name: 'fullname', label: 'Full Name', type: 'text', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'phone', label: 'Phone', type: 'tel', required: true },
    { name: 'dob', label: 'Date of Birth', type: 'text', required: true },
    { name: 'address', label: 'Address', type: 'textarea', required: true },
  ];

  const validationRules = {
    fullname: [
      { type: 'required', message: 'Name is required' },
      { type: 'minLength', value: 3, message: 'Name must be at least 3 characters' },
    ],
    email: [
      { type: 'required', message: 'Email is required' },
      { type: 'email', message: 'Invalid email address' },
    ],
    phone: [
      { type: 'required', message: 'Phone is required' },
      { 
        type: 'pattern', 
        value: /^[0-9]{10}$/, 
        message: 'Phone must be 10 digits' 
      },
    ],
  };

  const handleSubmit = async (values) => {
    const formData = new FormData();
    Object.keys(values).forEach(key => formData.append(key, values[key]));

    const response = await fetch('/Patient/register_process.php', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Registration failed');
    }

    // Redirect or show success
    window.location.href = '/Patient/login.php';
  };

  return (
    <AnimatedForm
      fields={fields}
      initialValues={{
        fullname: '',
        email: '',
        phone: '',
        dob: '',
        address: '',
      }}
      validationRules={validationRules}
      onSubmit={handleSubmit}
      title="Patient Registration"
      description="Join D.Care for quality healthcare services"
      submitText="Register"
      successTitle="Registration Successful!"
      successMessage="Your account has been created. Redirecting to login..."
      theme="glassmorphism"
    />
  );
};
```

### Option 2: Standalone Embeddable (For Existing PHP Pages)

Add to existing PHP pages without modifying much code:

#### Step 1: Create a Bridge File

Create `/animated-form-system/bridge.js`:

```javascript
// Bridge between PHP and React form
window.DCareFormBridge = {
  // Patient Registration
  renderPatientRegistration: function(elementId) {
    const fields = [
      { name: 'fullname', label: 'Full Name', type: 'text', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'phone', label: 'Phone', type: 'tel', required: true },
      { name: 'dob', label: 'Date of Birth', type: 'text', required: true },
      { name: 'address', label: 'Address', type: 'textarea', required: true },
    ];

    const validationRules = {
      fullname: [
        { type: 'required', message: 'Name is required' },
        { type: 'minLength', value: 3, message: 'Minimum 3 characters' },
      ],
      email: [
        { type: 'required', message: 'Email is required' },
        { type: 'email', message: 'Invalid email' },
      ],
      phone: [
        { type: 'required', message: 'Phone is required' },
        { type: 'pattern', value: /^[0-9]{10}$/, message: '10 digits required' },
      ],
    };

    AnimatedForm.render(elementId, {
      fields: fields,
      initialValues: {
        fullname: '',
        email: '',
        phone: '',
        dob: '',
        address: '',
      },
      validationRules: validationRules,
      onSubmit: async function(values) {
        const formData = new FormData();
        Object.keys(values).forEach(key => formData.append(key, values[key]));

        const response = await fetch('/Patient/register_process.php', {
          method: 'POST',
          body: formData,
        });

        if (!response.ok) throw new Error('Registration failed');
        
        setTimeout(() => {
          window.location.href = '/Patient/login.php';
        }, 2000);
      },
      title: 'Patient Registration',
      description: 'Join D.Care for quality healthcare services',
      submitText: 'Register',
      theme: 'glassmorphism',
    });
  },

  // Contact Form
  renderContactForm: function(elementId) {
    const fields = [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'subject', label: 'Subject', type: 'text', required: true },
      { name: 'message', label: 'Message', type: 'textarea', required: true },
    ];

    AnimatedForm.render(elementId, {
      fields: fields,
      initialValues: { name: '', email: '', subject: '', message: '' },
      validationRules: {
        name: [{ type: 'required', message: 'Name is required' }],
        email: [
          { type: 'required', message: 'Email is required' },
          { type: 'email', message: 'Invalid email' },
        ],
        message: [
          { type: 'required', message: 'Message is required' },
          { type: 'minLength', value: 10, message: 'Minimum 10 characters' },
        ],
      },
      onSubmit: async function(values) {
        // Process contact form
        console.log('Contact form submitted:', values);
        // Add your PHP backend call here
      },
      title: 'Contact Us',
      description: 'We\'d love to hear from you',
    });
  },
};
```

#### Step 2: Modify PHP Pages

In `contactus.php` or other pages:

```php
<?php include 'hf.php'; ?>

<div class="container" style="margin-top: 50px; margin-bottom: 50px;">
    <!-- Option 1: Use old form as fallback -->
    <noscript>
        <!-- Original PHP form here as fallback -->
    </noscript>

    <!-- Option 2: Animated form mount point -->
    <div id="animated-contact-form"></div>
</div>

<?php include 'footer.php'; ?>

<!-- Load React -->
<script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
<script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>

<!-- Load Animated Form -->
<script src="/animated-form-system/dist/animated-form.umd.js"></script>
<script src="/animated-form-system/bridge.js"></script>

<!-- Initialize -->
<script>
    document.addEventListener('DOMContentLoaded', function() {
        DCareFormBridge.renderContactForm('#animated-contact-form');
    });
</script>
```

### Option 3: Gradual Migration

Keep existing forms but enhance specific pages:

1. **Start with non-critical forms:**
   - Contact page
   - Newsletter signup
   - Feedback forms

2. **Then move to important forms:**
   - Patient registration
   - Appointment booking

3. **Finally, critical forms:**
   - Login/authentication
   - Medical records

## Example Implementations

### 1. Patient Registration (`/Patient/register.php`)

```php
<?php include '../hf.php'; ?>

<div class="container register-page">
    <div class="row justify-content-center">
        <div class="col-md-8 col-lg-6">
            <div id="patient-registration-form"></div>
        </div>
    </div>
</div>

<?php include '../footer.php'; ?>

<script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
<script src="/animated-form-system/dist/animated-form.umd.js"></script>
<script src="/animated-form-system/bridge.js"></script>

<script>
    DCareFormBridge.renderPatientRegistration('#patient-registration-form');
</script>
```

### 2. Doctor Login (`/Doctor/login.php`)

```php
<?php
session_start();
if(isset($_SESSION['doctor_id'])) {
    header('Location: dashboard.php');
    exit;
}
include '../hf.php';
?>

<div class="container login-page">
    <div class="row justify-content-center" style="min-height: 80vh; align-items: center;">
        <div class="col-md-5">
            <div id="doctor-login-form"></div>
        </div>
    </div>
</div>

<?php include '../footer.php'; ?>

<script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
<script src="/animated-form-system/dist/animated-form.umd.js"></script>

<script>
    const fields = [
        { 
            name: 'email', 
            label: 'Email Address', 
            type: 'email', 
            required: true,
            autoComplete: 'email' 
        },
        { 
            name: 'password', 
            label: 'Password', 
            type: 'password', 
            required: true,
            autoComplete: 'current-password' 
        },
    ];

    AnimatedForm.render('#doctor-login-form', {
        fields: fields,
        initialValues: { email: '', password: '' },
        validationRules: {
            email: [
                { type: 'required', message: 'Email is required' },
                { type: 'email', message: 'Invalid email address' },
            ],
            password: [
                { type: 'required', message: 'Password is required' },
            ],
        },
        onSubmit: async function(values) {
            const formData = new FormData();
            formData.append('email', values.email);
            formData.append('password', values.password);

            const response = await fetch('login_process.php', {
                method: 'POST',
                body: formData,
            });

            const result = await response.json();

            if (result.success) {
                window.location.href = 'dashboard.php';
            } else {
                throw new Error(result.message || 'Login failed');
            }
        },
        title: 'Doctor Login',
        description: 'Sign in to access your dashboard',
        submitText: 'Sign In',
        successTitle: 'Welcome Back!',
        successMessage: 'Redirecting to your dashboard...',
        theme: 'glassmorphism',
    });
</script>
```

### 3. Contact Form (`/contactus.php`)

```php
<?php include 'hf.php'; ?>

<section class="contact-section" style="padding: 80px 0; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
    <div class="container">
        <div class="row justify-content-center">
            <div class="col-md-8 col-lg-6">
                <div id="contact-form"></div>
            </div>
        </div>
    </div>
</section>

<?php include 'footer.php'; ?>

<script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@18/umd/react.production.min.js"></script>
<script src="/animated-form-system/dist/animated-form.umd.js"></script>
<script src="/animated-form-system/bridge.js"></script>

<script>
    DCareFormBridge.renderContactForm('#contact-form');
</script>
```

## Backend Integration

### Handling Form Submissions

Your existing PHP handlers work with minimal changes:

```php
<?php
// Patient/register_process.php

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

// Get form data
$fullname = mysqli_real_escape_string($conn, $_POST['fullname']);
$email = mysqli_real_escape_string($conn, $_POST['email']);
$phone = mysqli_real_escape_string($conn, $_POST['phone']);
$dob = mysqli_real_escape_string($conn, $_POST['dob']);
$address = mysqli_real_escape_string($conn, $_POST['address']);

// Validate
if (empty($fullname) || empty($email) || empty($phone)) {
    http_response_code(400);
    echo json_encode([
        'success' => false, 
        'message' => 'All required fields must be filled'
    ]);
    exit;
}

// Check if email exists
$check_query = "SELECT id FROM patient WHERE email = '$email'";
$check_result = mysqli_query($conn, $check_query);

if (mysqli_num_rows($check_result) > 0) {
    http_response_code(400);
    echo json_encode([
        'success' => false, 
        'message' => 'Email already registered'
    ]);
    exit;
}

// Insert patient
$insert_query = "INSERT INTO patient (fullname, email, phone, dob, address, created_at) 
                 VALUES ('$fullname', '$email', '$phone', '$dob', '$address', NOW())";

if (mysqli_query($conn, $insert_query)) {
    echo json_encode([
        'success' => true, 
        'message' => 'Registration successful',
        'patient_id' => mysqli_insert_id($conn)
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'success' => false, 
        'message' => 'Registration failed. Please try again.'
    ]);
}
?>
```

## Styling Integration

### Match D.Care Theme

Customize CSS variables to match D.Care branding:

```php
<!-- Add to hf.php or individual pages -->
<style>
:root {
    /* D.Care brand colors */
    --color-primary: #007bff;  /* Bootstrap primary blue from D.Care */
    --color-secondary: #6c757d;
    --color-success: #28a745;
    --color-error: #dc3545;
    
    /* Match D.Care spacing */
    --spacing-xl: 2rem;
    --spacing-lg: 1.5rem;
    
    /* Border radius to match Bootstrap */
    --radius-md: 0.25rem;
    --radius-lg: 0.5rem;
    --radius-xl: 1rem;
}

/* Override animated form to match D.Care navbar */
.animated-form-container {
    font-family: 'Poppins', sans-serif; /* If using D.Care font */
}
</style>
```

## Performance Considerations

1. **Lazy Loading:** Load form scripts only on pages that need them
2. **CDN:** Use CDN for React to improve caching
3. **Build Optimization:** Minify and bundle for production

```bash
cd animated-form-system
npm run build
```

This creates optimized files in `dist/` directory.

## Testing Checklist

- [ ] Forms submit to correct PHP endpoints
- [ ] Validation matches backend validation
- [ ] Success/error messages display correctly
- [ ] Mobile responsive on all devices
- [ ] Works with existing D.Care authentication
- [ ] Avatar animations load properly
- [ ] 3D effects work on desktop
- [ ] Reduced motion respected
- [ ] Cross-browser compatible (Chrome, Firefox, Safari, Edge)
- [ ] Fallback works when JavaScript disabled

## Troubleshooting

### Forms not rendering
- Check browser console for errors
- Verify React and ReactDOM are loaded before animated-form.umd.js
- Ensure element ID exists before render call

### Submissions not working
- Check PHP endpoint URLs
- Verify CORS settings if on different domain
- Check network tab in browser dev tools
- Ensure PHP handler returns JSON

### Styling conflicts
- Use CSS specificity to override Bootstrap styles
- Wrap forms in isolated containers
- Use CSS custom properties for consistent theming

## Next Steps

1. **Build the system:** `npm run build` in animated-form-system/
2. **Start with Contact Form:** Low-risk, high-impact
3. **Test thoroughly:** All browsers and devices
4. **Gather feedback:** From patients and staff
5. **Iterate:** Based on user feedback

## Support

For questions or issues with integration:
- Check [Main Documentation](../README.md)
- Review [API Documentation](./API.md)
- See [Embedding Guide](./EMBEDDING.md)
- Review [Examples](../examples/)

---

Made for D.Care Hospital Management System
