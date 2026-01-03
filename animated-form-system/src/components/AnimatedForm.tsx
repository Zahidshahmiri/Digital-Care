import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFormState, UseFormStateOptions } from '../hooks/useFormState';
import { use3DTilt } from '../hooks/use3DTilt';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { detectDeviceCapabilities, shouldEnableHeavyAnimations, shouldEnableAvatarAnimations } from '../utils/deviceDetection';
import { floatInVariants } from '../utils/animations';
import { AvatarState } from '../types/avatar';
import AvatarCharacter from './AvatarCharacter';
import FormField from './FormField';
import SuccessMessage from './SuccessMessage';
import '../styles/form.css';

export interface FormFieldConfig {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'password' | 'tel' | 'url' | 'textarea';
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
}

export interface AnimatedFormProps extends UseFormStateOptions {
  fields: FormFieldConfig[];
  title?: string;
  description?: string;
  submitText?: string;
  successTitle?: string;
  successMessage?: string;
  riveFile?: string;
  enableAvatar?: boolean;
  enable3D?: boolean;
  theme?: 'glassmorphism' | 'neumorphism';
  className?: string;
  onSuccess?: () => void;
}

export const AnimatedForm: React.FC<AnimatedFormProps> = ({
  fields,
  title = 'Get in Touch',
  description = 'Fill out the form below and we\'ll get back to you soon.',
  submitText = 'Submit',
  successTitle = 'Success!',
  successMessage = 'Your form has been submitted successfully.',
  riveFile = '/rive-files/avatar.riv',
  enableAvatar = true,
  enable3D = true,
  theme = 'glassmorphism',
  className = '',
  onSuccess,
  ...formOptions
}) => {
  const deviceCapabilities = useMemo(() => detectDeviceCapabilities(), []);
  const shouldEnable3D = enable3D && shouldEnableHeavyAnimations(deviceCapabilities);
  const shouldShowAvatar = enableAvatar && shouldEnableAvatarAnimations(deviceCapabilities);

  const formState = useFormState(formOptions);
  const {
    values,
    errors,
    touched,
    focused,
    status,
    handleChange,
    handleBlur,
    handleFocus,
    handleSubmit,
    resetForm,
  } = formState;

  const tilt = use3DTilt({}, shouldEnable3D);
  const [containerRef, isVisible] = useIntersectionObserver({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [avatarState, setAvatarState] = useState<AvatarState>('idle');
  const [typingTimeout, setTypingTimeout] = useState<NodeJS.Timeout | null>(null);

  const getAvatarState = useCallback((): AvatarState => {
    if (status === 'success') return 'success';
    if (status === 'error') return 'error';
    if (status === 'submitting') return 'loading';

    const focusedField = Object.keys(focused).find(key => focused[key]);
    
    if (focusedField) {
      const fieldConfig = fields.find(f => f.name === focusedField);
      if (fieldConfig?.type === 'password') {
        return 'password_mode';
      }
      
      const hasContent = values[focusedField]?.toString().length > 0;
      if (hasContent) {
        return 'typing';
      }
      
      return 'watching';
    }

    return 'idle';
  }, [status, focused, values, fields]);

  useEffect(() => {
    const newState = getAvatarState();
    
    if (newState === 'typing') {
      if (typingTimeout) {
        clearTimeout(typingTimeout);
      }
      
      const timeout = setTimeout(() => {
        if (getAvatarState() === 'typing') {
          setAvatarState('watching');
        }
      }, 1000);
      
      setTypingTimeout(timeout);
    }
    
    setAvatarState(newState);
  }, [getAvatarState, typingTimeout]);

  useEffect(() => {
    return () => {
      if (typingTimeout) {
        clearTimeout(typingTimeout);
      }
    };
  }, [typingTimeout]);

  useEffect(() => {
    if (status === 'success' && onSuccess) {
      onSuccess();
    }
  }, [status, onSuccess]);

  const onFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await handleSubmit(e);
  };

  const handleReset = useCallback(() => {
    resetForm();
    setAvatarState('idle');
  }, [resetForm]);

  return (
    <div
      ref={containerRef as React.RefObject<HTMLDivElement>}
      className={`animated-form-container ${className}`}
    >
      <div className="parallax-background" />
      
      <motion.div
        ref={tilt.ref as React.RefObject<HTMLDivElement>}
        className={`animated-form ${theme}`}
        style={{
          transform: shouldEnable3D ? tilt.transform : 'none',
        }}
        variants={floatInVariants}
        initial="hidden"
        animate={isVisible ? 'visible' : 'hidden'}
        onMouseMove={shouldEnable3D ? tilt.onMouseMove : undefined}
        onMouseEnter={shouldEnable3D ? tilt.onMouseEnter : undefined}
        onMouseLeave={shouldEnable3D ? tilt.onMouseLeave : undefined}
      >
        <AnimatePresence mode="wait">
          {status === 'success' ? (
            <SuccessMessage
              key="success"
              title={successTitle}
              message={successMessage}
              onReset={handleReset}
            />
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {shouldShowAvatar && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                >
                  <AvatarCharacter
                    state={avatarState}
                    riveFile={riveFile}
                  />
                </motion.div>
              )}

              <motion.div
                className="form-header"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <h2 className="form-title">{title}</h2>
                <p className="form-description">{description}</p>
              </motion.div>

              <form onSubmit={onFormSubmit} noValidate>
                <div className="form-fields">
                  {fields.map((field, index) => (
                    <motion.div
                      key={field.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.4 + index * 0.1,
                        duration: 0.4,
                      }}
                    >
                      <FormField
                        name={field.name}
                        label={field.label}
                        type={field.type}
                        value={values[field.name]}
                        error={errors[field.name]}
                        touched={touched[field.name]}
                        focused={focused[field.name]}
                        placeholder={field.placeholder}
                        required={field.required}
                        autoComplete={field.autoComplete}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        onFocus={handleFocus}
                      />
                    </motion.div>
                  ))}
                </div>

                <motion.button
                  type="submit"
                  className="form-submit"
                  disabled={status === 'submitting'}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.4 + fields.length * 0.1,
                    duration: 0.4,
                  }}
                  whileHover={!deviceCapabilities.prefersReducedMotion ? { scale: 1.02 } : {}}
                  whileTap={!deviceCapabilities.prefersReducedMotion ? { scale: 0.98 } : {}}
                >
                  <span className="form-submit-content">
                    {status === 'submitting' ? (
                      <>
                        <span className="form-submit-spinner" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      submitText
                    )}
                  </span>
                </motion.button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default AnimatedForm;
