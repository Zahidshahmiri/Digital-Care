# Quick Start Guide

Get up and running with the Animated Form System in 5 minutes!

## 📦 Installation

### Option 1: As a Module (Recommended)

```bash
cd animated-form-system
npm install
npm run dev
```

Visit `http://localhost:5173` to see the demo.

### Option 2: Direct Integration

1. **Clone or download** the animated-form-system directory
2. **Build the project:**
   ```bash
   npm install
   npm run build
   ```
3. **Use the generated files** from the `dist/` directory

## 🚀 Basic Usage

### React Application

```tsx
import { AnimatedForm } from './animated-form-system/src';

function MyForm() {
  return (
    <AnimatedForm
      fields={[
        { name: 'email', label: 'Email', type: 'email', required: true },
        { name: 'message', label: 'Message', type: 'textarea', required: true },
      ]}
      initialValues={{ email: '', message: '' }}
      validationRules={{
        email: [
          { type: 'required', message: 'Email is required' },
          { type: 'email', message: 'Invalid email' },
        ],
        message: [
          { type: 'required', message: 'Message is required' },
        ],
      }}
      onSubmit={async (values) => {
        await fetch('/api/contact', {
          method: 'POST',
          body: JSON.stringify(values),
        });
      }}
      title="Contact Us"
    />
  );
}
```

### Vanilla JavaScript / PHP Sites

```html
<!DOCTYPE html>
<html>
<head>
    <title>My Form</title>
</head>
<body>
    <!-- Mount point -->
    <div id="my-form"></div>

    <!-- Load dependencies -->
    <script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
    <script src="/animated-form-system/dist/animated-form.umd.js"></script>

    <!-- Initialize -->
    <script>
        AnimatedForm.render('#my-form', {
            fields: [
                { name: 'email', label: 'Email', type: 'email', required: true },
                { name: 'message', label: 'Message', type: 'textarea', required: true }
            ],
            initialValues: { email: '', message: '' },
            validationRules: {
                email: [
                    { type: 'required', message: 'Email required' },
                    { type: 'email', message: 'Invalid email' }
                ]
            },
            onSubmit: async function(values) {
                // Your submission logic
                console.log(values);
            },
            title: 'Contact Us'
        });
    </script>
</body>
</html>
```

## 🎨 Customization

### Change Theme

```tsx
<AnimatedForm
  {...props}
  theme="neumorphism"  // or "glassmorphism"
/>
```

### Customize Colors

```tsx
<AnimatedForm
  {...props}
  className="my-custom-form"
/>

<style>
  .my-custom-form {
    --color-primary: #ff6b6b;
    --color-secondary: #4ecdc4;
  }
</style>
```

### Disable 3D Effects

```tsx
<AnimatedForm
  {...props}
  enable3D={false}
/>
```

### Disable Avatar

```tsx
<AnimatedForm
  {...props}
  enableAvatar={false}
/>
```

## 🎭 Avatar Setup

1. **Download or create** a Rive animation file (.riv)
2. **Place it** in `/animated-form-system/public/rive-files/avatar.riv`
3. **Configure states** (see [Rive Avatar Guide](./public/rive-files/README.md))
4. **Use it:**

```tsx
<AnimatedForm
  {...props}
  riveFile="/rive-files/avatar.riv"
/>
```

**Note:** The system works with emoji fallbacks if no Rive file is provided!

## ✅ Common Form Configurations

### Contact Form

```tsx
const fields = [
  { name: 'name', label: 'Name', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'message', label: 'Message', type: 'textarea', required: true },
];

const validationRules = {
  name: [{ type: 'required', message: 'Name is required' }],
  email: [
    { type: 'required', message: 'Email is required' },
    { type: 'email', message: 'Invalid email' },
  ],
  message: [
    { type: 'required', message: 'Message is required' },
    { type: 'minLength', value: 10, message: 'Min 10 characters' },
  ],
};
```

### Login Form

```tsx
const fields = [
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'password', label: 'Password', type: 'password', required: true },
];

const validationRules = {
  email: [
    { type: 'required', message: 'Email is required' },
    { type: 'email', message: 'Invalid email' },
  ],
  password: [
    { type: 'required', message: 'Password is required' },
    { type: 'minLength', value: 6, message: 'Min 6 characters' },
  ],
};
```

### Registration Form

```tsx
const fields = [
  { name: 'name', label: 'Full Name', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'phone', label: 'Phone', type: 'tel' },
  { name: 'password', label: 'Password', type: 'password', required: true },
];
```

## 🔧 Form Submission

### Simple Submission

```tsx
onSubmit={async (values) => {
  console.log('Form values:', values);
}}
```

### API Call

```tsx
onSubmit={async (values) => {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  });
  
  if (!response.ok) {
    throw new Error('Submission failed');
  }
}}
```

### PHP Backend

```tsx
onSubmit={async (values) => {
  const formData = new FormData();
  Object.keys(values).forEach(key => {
    formData.append(key, values[key]);
  });
  
  const response = await fetch('/process-form.php', {
    method: 'POST',
    body: formData,
  });
  
  if (!response.ok) {
    throw new Error('Submission failed');
  }
}}
```

### Success Callback

```tsx
<AnimatedForm
  {...props}
  onSuccess={() => {
    // Redirect after success
    setTimeout(() => {
      window.location.href = '/thank-you';
    }, 2000);
  }}
/>
```

## 📱 Responsive Design

The form is responsive by default! No extra configuration needed.

## ♿ Accessibility

The form is accessible by default with:
- Semantic HTML
- ARIA labels
- Keyboard navigation
- Screen reader support
- Focus management

## ⚡ Performance

The system automatically:
- Detects device capabilities
- Disables heavy animations on low-end devices
- Respects user's motion preferences
- Lazy loads Rive animations

## 🐛 Troubleshooting

### Form not rendering?
1. Check browser console for errors
2. Ensure React/ReactDOM are loaded first
3. Verify mount element exists

### Validation not working?
1. Check field names match between `fields` and `validationRules`
2. Ensure `validateOnBlur` or `validateOnChange` is enabled

### Avatar not showing?
1. Check if Rive file path is correct
2. System falls back to emojis if file not found
3. Ensure `enableAvatar={true}`

## 📚 Next Steps

- [Full Documentation](./README.md)
- [API Reference](./docs/API.md)
- [Embedding Guide](./docs/EMBEDDING.md)
- [D.Care Integration](./docs/DCARE-INTEGRATION.md)
- [Examples](./examples/)

## 💡 Tips

1. **Start simple:** Begin with basic fields, add complexity later
2. **Test mobile first:** Ensure touch interactions work well
3. **Customize gradually:** Use default theme first, then customize
4. **Use TypeScript:** For better type safety and autocomplete
5. **Check examples:** See [examples/](./examples/) for real-world usage

## 🎉 You're Ready!

You now have everything you need to create beautiful, animated forms!

For more advanced usage, check out the full documentation.

---

Need help? Check the [documentation](./README.md) or review the [examples](./examples/).
