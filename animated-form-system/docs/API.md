# API Documentation

Complete API reference for the Animated Form System.

## Table of Contents

- [Components](#components)
  - [AnimatedForm](#animatedform)
  - [AvatarCharacter](#avatarcharacter)
  - [FormField](#formfield)
  - [SuccessMessage](#successmessage)
- [Hooks](#hooks)
  - [useFormState](#useformstate)
  - [use3DTilt](#use3dtilt)
  - [useIntersectionObserver](#useintersectionobserver)
- [Utilities](#utilities)
  - [Validation](#validation)
  - [Animations](#animations)
  - [Device Detection](#device-detection)
- [Types](#types)

---

## Components

### AnimatedForm

The main form component with 3D animations and avatar integration.

#### Props

```typescript
interface AnimatedFormProps {
  // Required
  fields: FormFieldConfig[];
  initialValues: Record<string, any>;
  
  // Optional - Form Configuration
  validationRules?: Record<string, ValidationRule[]>;
  onSubmit?: (values: Record<string, any>) => Promise<void> | void;
  onSuccess?: () => void;
  
  // Optional - Content
  title?: string;
  description?: string;
  submitText?: string;
  successTitle?: string;
  successMessage?: string;
  
  // Optional - Features
  riveFile?: string;
  enableAvatar?: boolean;
  enable3D?: boolean;
  theme?: 'glassmorphism' | 'neumorphism';
  
  // Optional - Validation Behavior
  validateOnChange?: boolean;
  validateOnBlur?: boolean;
  
  // Optional - Styling
  className?: string;
}
```

#### Example

```tsx
<AnimatedForm
  fields={[
    { name: 'email', label: 'Email', type: 'email', required: true },
  ]}
  initialValues={{ email: '' }}
  validationRules={{
    email: [
      { type: 'required', message: 'Email is required' },
      { type: 'email', message: 'Invalid email' },
    ],
  }}
  onSubmit={async (values) => {
    await api.submit(values);
  }}
  title="Contact Us"
  theme="glassmorphism"
/>
```

---

### AvatarCharacter

Rive-powered avatar that reacts to form interactions.

#### Props

```typescript
interface AvatarProps {
  state: AvatarState;
  riveFile: string;
  stateConfig?: AvatarStateConfig;
  width?: number;
  height?: number;
  autoplay?: boolean;
  onLoad?: () => void;
  onError?: (error: Error) => void;
  className?: string;
}

type AvatarState =
  | 'idle'
  | 'watching'
  | 'typing'
  | 'password_mode'
  | 'success'
  | 'error'
  | 'loading';
```

#### Example

```tsx
<AvatarCharacter
  state="watching"
  riveFile="/avatars/character.riv"
  width={200}
  height={200}
  onLoad={() => console.log('Avatar loaded')}
/>
```

#### Custom State Configuration

```tsx
const customStateConfig = {
  stateMachineName: 'MyStateMachine',
  inputName: 'currentState',
  stateMapping: {
    idle: 'Idle',
    watching: 'Focus',
    typing: 'Active',
    password_mode: 'Hidden',
    success: 'Happy',
    error: 'Sad',
    loading: 'Wait',
  },
};

<AvatarCharacter
  state="typing"
  riveFile="/custom-avatar.riv"
  stateConfig={customStateConfig}
/>
```

---

### FormField

Individual form field with validation and animations.

#### Props

```typescript
interface FormFieldProps {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'password' | 'tel' | 'url' | 'textarea';
  value: any;
  error?: string | null;
  touched?: boolean;
  focused?: boolean;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  onChange: (name: string, value: any) => void;
  onBlur: (name: string) => void;
  onFocus: (name: string) => void;
  className?: string;
  autoComplete?: string;
}
```

#### Example

```tsx
<FormField
  name="email"
  label="Email Address"
  type="email"
  value={email}
  error={errors.email}
  touched={touched.email}
  focused={focused.email}
  required
  onChange={handleChange}
  onBlur={handleBlur}
  onFocus={handleFocus}
/>
```

---

### SuccessMessage

Success screen shown after form submission.

#### Props

```typescript
interface SuccessMessageProps {
  title?: string;
  message?: string;
  icon?: string;
  onReset?: () => void;
  className?: string;
}
```

#### Example

```tsx
<SuccessMessage
  title="Thank You!"
  message="We'll be in touch soon."
  icon="🎉"
  onReset={() => resetForm()}
/>
```

---

## Hooks

### useFormState

Complete form state management hook.

#### Signature

```typescript
function useFormState(options: UseFormStateOptions): UseFormStateReturn;

interface UseFormStateOptions {
  initialValues: Record<string, any>;
  validationRules?: Record<string, ValidationRule[]>;
  onSubmit?: (values: Record<string, any>) => Promise<void> | void;
  validateOnChange?: boolean;
  validateOnBlur?: boolean;
}

interface UseFormStateReturn {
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

type FormStatus = 'idle' | 'validating' | 'submitting' | 'success' | 'error';
```

#### Example

```tsx
const formState = useFormState({
  initialValues: { email: '', name: '' },
  validationRules: {
    email: [{ type: 'required', message: 'Required' }],
  },
  onSubmit: async (values) => {
    await submitToAPI(values);
  },
  validateOnBlur: true,
});

const { values, errors, handleChange, handleSubmit } = formState;
```

---

### use3DTilt

Add 3D tilt effect to elements based on mouse position.

#### Signature

```typescript
function use3DTilt(
  config?: Partial<TiltConfig>,
  enabled?: boolean
): Use3DTiltReturn;

interface TiltConfig {
  maxTilt: number;
  perspective: number;
  scale: number;
  speed: number;
}

interface Use3DTiltReturn {
  transform: string;
  onMouseMove: (e: React.MouseEvent) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  ref: React.RefObject<HTMLElement>;
}
```

#### Example

```tsx
const tilt = use3DTilt({
  maxTilt: 15,
  perspective: 1000,
  scale: 1.05,
});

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
```

---

### useIntersectionObserver

Detect when element becomes visible in viewport.

#### Signature

```typescript
function useIntersectionObserver(
  options?: UseIntersectionObserverOptions
): [React.RefObject<HTMLElement>, boolean];

interface UseIntersectionObserverOptions {
  threshold?: number | number[];
  root?: Element | null;
  rootMargin?: string;
  triggerOnce?: boolean;
}
```

#### Example

```tsx
const [ref, isVisible] = useIntersectionObserver({
  threshold: 0.5,
  triggerOnce: true,
});

return (
  <div ref={ref}>
    {isVisible && <HeavyComponent />}
  </div>
);
```

---

## Utilities

### Validation

#### validateField

Validate a single field value against rules.

```typescript
function validateField(
  value: any,
  rules: ValidationRule[]
): string | null;
```

**Example:**

```tsx
const error = validateField('test@', [
  { type: 'email', message: 'Invalid email' },
]);
// Returns: 'Invalid email'
```

#### validateForm

Validate entire form.

```typescript
function validateForm(
  values: Record<string, any>,
  validationRules: Record<string, ValidationRule[]>
): FieldError[];

interface FieldError {
  field: string;
  message: string;
}
```

**Example:**

```tsx
const errors = validateForm(
  { email: '', name: 'John' },
  {
    email: [{ type: 'required', message: 'Email required' }],
    name: [{ type: 'required', message: 'Name required' }],
  }
);
// Returns: [{ field: 'email', message: 'Email required' }]
```

#### ValidationRule Types

```typescript
interface ValidationRule {
  type: 'required' | 'email' | 'minLength' | 'maxLength' | 'pattern' | 'custom';
  value?: any;
  message: string;
  validator?: (value: any) => boolean;
}
```

**Examples:**

```typescript
// Required
{ type: 'required', message: 'This field is required' }

// Email
{ type: 'email', message: 'Invalid email address' }

// Min Length
{ type: 'minLength', value: 8, message: 'Minimum 8 characters' }

// Max Length
{ type: 'maxLength', value: 100, message: 'Maximum 100 characters' }

// Pattern
{ 
  type: 'pattern', 
  value: /^[A-Z]/, 
  message: 'Must start with uppercase letter' 
}

// Custom
{
  type: 'custom',
  message: 'Invalid format',
  validator: (value) => value.includes('@'),
}
```

---

### Animations

#### Animation Configs

```typescript
// Spring animation
export const springConfig = {
  type: 'spring',
  stiffness: 300,
  damping: 20,
};

// Elastic animation
export const elasticConfig = {
  type: 'spring',
  stiffness: 500,
  damping: 30,
};

// Smooth tween
export const smoothConfig = {
  type: 'tween',
  duration: 0.3,
  ease: 'easeOut',
};
```

#### Animation Variants

```typescript
// Float in from bottom
export const floatInVariants = {
  hidden: {
    opacity: 0,
    y: 50,
    rotateX: 20,
    scale: 0.9,
  },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
    },
  }),
};

// Focus effect
export const focusVariants = {
  blur: { scale: 1, z: 0 },
  focus: { scale: 1.02, z: 20 },
};

// Error shake
export const errorShakeVariants = {
  shake: {
    x: [0, -10, 10, -10, 10, 0],
    transition: { duration: 0.5 },
  },
};
```

#### calculateTilt

Calculate 3D tilt values based on mouse position.

```typescript
function calculateTilt(
  mouseX: number,
  mouseY: number,
  rect: DOMRect,
  config?: TiltConfig
): { rotateX: number; rotateY: number; scale: number };
```

---

### Device Detection

#### detectDeviceCapabilities

Detect device capabilities for optimizing performance.

```typescript
function detectDeviceCapabilities(): DeviceCapabilities;

interface DeviceCapabilities {
  supportsWebGL: boolean;
  prefersReducedMotion: boolean;
  isLowEndDevice: boolean;
  isMobile: boolean;
  hasGoodConnection: boolean;
}
```

**Example:**

```tsx
const capabilities = detectDeviceCapabilities();
if (capabilities.isLowEndDevice) {
  // Disable heavy animations
}
```

#### shouldEnableHeavyAnimations

Check if heavy animations should be enabled.

```typescript
function shouldEnableHeavyAnimations(
  capabilities: DeviceCapabilities
): boolean;
```

#### shouldEnableAvatarAnimations

Check if avatar animations should be enabled.

```typescript
function shouldEnableAvatarAnimations(
  capabilities: DeviceCapabilities
): boolean;
```

---

## Types

### Core Types

```typescript
// Form field configuration
interface FormFieldConfig {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'password' | 'tel' | 'url' | 'textarea';
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
}

// Avatar states
type AvatarState =
  | 'idle'
  | 'watching'
  | 'typing'
  | 'password_mode'
  | 'success'
  | 'error'
  | 'loading';

// Avatar state configuration
interface AvatarStateConfig {
  stateMachineName: string;
  inputName: string;
  stateMapping: Record<AvatarState, string | number>;
}

// Form status
type FormStatus = 
  | 'idle' 
  | 'validating' 
  | 'submitting' 
  | 'success' 
  | 'error';

// Theme options
type Theme = 'glassmorphism' | 'neumorphism';
```

---

## CSS Custom Properties

Customize the form appearance using CSS variables:

```css
:root {
  /* Colors */
  --color-primary: #6366f1;
  --color-secondary: #8b5cf6;
  --color-accent: #ec4899;
  --color-success: #10b981;
  --color-error: #ef4444;
  
  /* Spacing */
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 2rem;
  
  /* Border Radius */
  --radius-sm: 8px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --radius-xl: 32px;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  
  /* Glassmorphism */
  --glass-bg: rgba(255, 255, 255, 0.7);
  --glass-blur: blur(10px);
  
  /* 3D */
  --perspective: 1000px;
}
```

**Example customization:**

```tsx
<AnimatedForm
  {...props}
  className="custom-form"
/>

<style>
  .custom-form {
    --color-primary: #ff6b6b;
    --radius-xl: 24px;
    --glass-bg: rgba(255, 107, 107, 0.1);
  }
</style>
```

---

## Events

### Form Lifecycle Events

The `onSubmit` callback receives form values and can be async:

```tsx
const handleSubmit = async (values: Record<string, any>) => {
  // Before submission
  console.log('Submitting:', values);
  
  try {
    // API call
    await api.post('/contact', values);
    
    // Success - form will show success message
  } catch (error) {
    // Error - form will show error state
    throw error;
  }
};
```

### Success Callback

The `onSuccess` callback is called after successful submission:

```tsx
<AnimatedForm
  {...props}
  onSuccess={() => {
    // Track analytics
    analytics.track('Form Submitted');
    
    // Redirect
    setTimeout(() => {
      router.push('/thank-you');
    }, 2000);
  }}
/>
```

---

## Best Practices

### Performance

1. **Use `validateOnBlur` instead of `validateOnChange`** for better performance
2. **Disable 3D effects on low-end devices** (automatic)
3. **Lazy load avatar** when form becomes visible (automatic)

### Accessibility

1. **Always provide labels** for form fields
2. **Use semantic HTML** (automatic)
3. **Ensure keyboard navigation** works (automatic)
4. **Respect `prefers-reduced-motion`** (automatic)

### Validation

1. **Validate on blur** for better UX
2. **Show clear error messages**
3. **Use custom validators** for complex rules

### Styling

1. **Use CSS custom properties** for easy theming
2. **Test both light and dark modes**
3. **Ensure mobile responsiveness**

---

## Migration Guide

### From HTML Forms

```html
<!-- Before -->
<form action="/submit" method="POST">
  <input type="email" name="email" required>
  <button type="submit">Submit</button>
</form>
```

```tsx
// After
<AnimatedForm
  fields={[
    { name: 'email', label: 'Email', type: 'email', required: true }
  ]}
  initialValues={{ email: '' }}
  onSubmit={async (values) => {
    await fetch('/submit', {
      method: 'POST',
      body: JSON.stringify(values),
    });
  }}
/>
```

---

## Support

- [Full Documentation](../README.md)
- [Embedding Guide](./EMBEDDING.md)
- [Examples](../examples/)
- [GitHub Issues](https://github.com/yourusername/animated-form/issues)
