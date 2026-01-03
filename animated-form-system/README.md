# Animated Form System 🎭✨

A creative, embeddable animated HTML form component system with 3D-style animations and interactive Rive avatars that react to user input.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![React](https://img.shields.io/badge/react-18.2.0-61dafb.svg)

## Features

✨ **Interactive Avatar Animations** - Rive-powered avatars that respond to form interactions
🎨 **3D Motion Effects** - CSS 3D transforms with perspective and tilt effects
💫 **Smooth Transitions** - Framer Motion powered animations
🎯 **Form Validation** - Built-in validation with animated error messages
🌈 **Multiple Themes** - Glassmorphism and Neumorphism styles
📱 **Responsive Design** - Works beautifully on all devices
♿ **Accessible** - ARIA labels, semantic HTML, keyboard navigation
⚡ **Performance Optimized** - Lazy loading, reduced motion support, device detection
🔌 **Embeddable** - Use as React component or embed via script tag
🎮 **State Management** - Complete form state handling with hooks

## Demo

```bash
npm install
npm run dev
```

Visit `http://localhost:5173` to see the demo.

## Quick Start

### Installation

```bash
npm install @animated-form/core
# or
yarn add @animated-form/core
```

### Basic Usage

```tsx
import { AnimatedForm } from '@animated-form/core';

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
    { type: 'minLength', value: 10, message: 'Min 10 characters' },
  ],
};

function MyForm() {
  const handleSubmit = async (values) => {
    console.log('Form submitted:', values);
    // Your API call here
  };

  return (
    <AnimatedForm
      fields={fields}
      initialValues={{ email: '', message: '' }}
      validationRules={validationRules}
      onSubmit={handleSubmit}
      title="Contact Us"
      description="We'd love to hear from you!"
    />
  );
}
```

## Component API

### AnimatedForm Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `fields` | `FormFieldConfig[]` | **required** | Array of field configurations |
| `initialValues` | `Record<string, any>` | **required** | Initial form values |
| `validationRules` | `Record<string, ValidationRule[]>` | `{}` | Validation rules per field |
| `onSubmit` | `(values) => Promise<void>` | `undefined` | Submit handler |
| `title` | `string` | `'Get in Touch'` | Form title |
| `description` | `string` | `''` | Form description |
| `submitText` | `string` | `'Submit'` | Submit button text |
| `successTitle` | `string` | `'Success!'` | Success message title |
| `successMessage` | `string` | `''` | Success message text |
| `riveFile` | `string` | `'/rive-files/avatar.riv'` | Path to Rive animation file |
| `enableAvatar` | `boolean` | `true` | Enable avatar animations |
| `enable3D` | `boolean` | `true` | Enable 3D tilt effects |
| `theme` | `'glassmorphism' \| 'neumorphism'` | `'glassmorphism'` | Visual theme |
| `validateOnChange` | `boolean` | `false` | Validate on input change |
| `validateOnBlur` | `boolean` | `true` | Validate on field blur |

### FormFieldConfig

```typescript
interface FormFieldConfig {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'password' | 'tel' | 'url' | 'textarea';
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
}
```

### ValidationRule

```typescript
interface ValidationRule {
  type: 'required' | 'email' | 'minLength' | 'maxLength' | 'pattern' | 'custom';
  value?: any;
  message: string;
  validator?: (value: any) => boolean;
}
```

## Avatar States

The avatar reacts to different form interactions:

| State | Trigger | Description |
|-------|---------|-------------|
| `idle` | Default | Subtle breathing/blinking animation |
| `watching` | Field focused | Eyes focus on input field |
| `typing` | User typing | Active/excited reaction |
| `password_mode` | Password field focus | Avatar covers eyes |
| `success` | Form submitted | Happy celebration dance |
| `error` | Validation error | Sad/concerned reaction |
| `loading` | Submitting | Waiting/patience animation |

## Customization

### Custom Theme

```tsx
<AnimatedForm
  {...props}
  theme="neumorphism"
  className="my-custom-form"
/>
```

Add custom CSS:

```css
.my-custom-form {
  --color-primary: #ff6b6b;
  --color-secondary: #4ecdc4;
  --radius-xl: 24px;
}
```

### Custom Avatar

1. Create your Rive animation at [rive.app](https://rive.app)
2. Set up state machine with states 0-6 (see [Rive Avatar Guide](./public/rive-files/README.md))
3. Export as `.riv` file
4. Pass file path to component:

```tsx
<AnimatedForm
  {...props}
  riveFile="/path/to/your/avatar.riv"
/>
```

### Custom Validation

```tsx
const customRules = {
  username: [
    {
      type: 'custom',
      message: 'Username must start with a letter',
      validator: (value) => /^[a-zA-Z]/.test(value),
    },
  ],
};
```

## Hooks

### useFormState

Complete form state management:

```tsx
import { useFormState } from '@animated-form/core';

const formState = useFormState({
  initialValues: { email: '', name: '' },
  validationRules: { /* ... */ },
  onSubmit: async (values) => { /* ... */ },
});

const {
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
  resetForm,
} = formState;
```

### use3DTilt

Add 3D tilt effect to any element:

```tsx
import { use3DTilt } from '@animated-form/core';

const MyComponent = () => {
  const tilt = use3DTilt({ maxTilt: 15, scale: 1.05 });

  return (
    <div
      ref={tilt.ref}
      style={{ transform: tilt.transform }}
      onMouseMove={tilt.onMouseMove}
      onMouseEnter={tilt.onMouseEnter}
      onMouseLeave={tilt.onMouseLeave}
    >
      Tilt me!
    </div>
  );
};
```

### useIntersectionObserver

Lazy load components when visible:

```tsx
import { useIntersectionObserver } from '@animated-form/core';

const MyComponent = () => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.5 });

  return (
    <div ref={ref}>
      {isVisible && <HeavyComponent />}
    </div>
  );
};
```

## Embedding

### As React Component

```tsx
import { AnimatedForm } from '@animated-form/core';

<AnimatedForm {...props} />
```

### Via Script Tag (Coming Soon)

```html
<div id="animated-form"></div>
<script src="https://cdn.example.com/animated-form.umd.js"></script>
<script>
  AnimatedForm.render('#animated-form', {
    fields: [...],
    // ... other props
  });
</script>
```

## Performance

The system automatically:
- ✅ Detects device capabilities and disables heavy animations on low-end devices
- ✅ Respects `prefers-reduced-motion` user preference
- ✅ Lazy loads Rive animations only when visible
- ✅ Uses GPU-accelerated CSS transforms
- ✅ Debounces typing detection for avatar state changes

## Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Type check
npm run type-check

# Lint
npm run lint

# Format
npm run format
```

## Project Structure

```
animated-form-system/
├── src/
│   ├── components/
│   │   ├── AnimatedForm.tsx      # Main form component
│   │   ├── AvatarCharacter.tsx   # Rive avatar integration
│   │   ├── FormField.tsx         # Individual form field
│   │   └── SuccessMessage.tsx    # Success screen
│   ├── hooks/
│   │   ├── useFormState.ts       # Form state management
│   │   ├── use3DTilt.ts          # 3D tilt effect
│   │   └── useIntersectionObserver.ts
│   ├── utils/
│   │   ├── animations.ts         # Animation configs
│   │   ├── validation.ts         # Validation helpers
│   │   └── deviceDetection.ts    # Device capability detection
│   ├── styles/
│   │   ├── variables.css         # CSS custom properties
│   │   ├── animations.css        # Animation keyframes
│   │   └── form.css              # Form styles
│   └── types/
│       └── avatar.ts              # TypeScript types
├── public/
│   └── rive-files/               # Rive animation files
├── examples/                      # Usage examples
├── docs/                          # Documentation
└── README.md
```

## Examples

See the [examples](./examples) directory for:
- Contact form
- Login form
- Registration form
- Newsletter signup
- Custom validation
- Custom themes
- Embedded usage

## Contributing

Contributions are welcome! Please read our contributing guidelines.

## License

MIT License - see LICENSE file for details.

## Credits

Built with:
- [React](https://react.dev/)
- [Framer Motion](https://www.framer.com/motion/)
- [Rive](https://rive.app/)
- [Vite](https://vitejs.dev/)

## Support

- 📖 [Documentation](./docs)
- 🐛 [Report Bug](https://github.com/yourusername/animated-form/issues)
- 💡 [Request Feature](https://github.com/yourusername/animated-form/issues)

---

Made with ❤️ for the D.Care project
