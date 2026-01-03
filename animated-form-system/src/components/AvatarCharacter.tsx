import React, { useEffect, useRef, useState } from 'react';
import { useRive, useStateMachineInput, Layout, Fit, Alignment } from '@rive-app/react-canvas';
import { AvatarProps, defaultStateConfig, AvatarState } from '../types/avatar';
import { motion, AnimatePresence } from 'framer-motion';

export const AvatarCharacter: React.FC<AvatarProps> = ({
  state,
  riveFile,
  stateConfig = defaultStateConfig,
  width,
  height,
  autoplay = true,
  onLoad,
  onError,
  className = '',
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const prevStateRef = useRef<AvatarState>(state);

  const { rive, RiveComponent } = useRive({
    src: riveFile,
    stateMachines: stateConfig.stateMachineName,
    autoplay,
    layout: new Layout({
      fit: Fit.Contain,
      alignment: Alignment.Center,
    }),
    onLoad: () => {
      setIsLoaded(true);
      onLoad?.();
    },
    onLoadError: (error) => {
      console.error('Rive loading error:', error);
      setHasError(true);
      onError?.(new Error('Failed to load Rive animation'));
    },
  });

  const stateInput = useStateMachineInput(
    rive,
    stateConfig.stateMachineName,
    stateConfig.inputName
  );

  useEffect(() => {
    if (stateInput && state !== prevStateRef.current) {
      const stateValue = stateConfig.stateMapping[state];
      if (stateValue !== undefined) {
        stateInput.value = stateValue;
        prevStateRef.current = state;
      }
    }
  }, [state, stateInput, stateConfig]);

  const getFallbackEmoji = (state: AvatarState): string => {
    const emojiMap: Record<AvatarState, string> = {
      idle: '😊',
      watching: '👀',
      typing: '✍️',
      password_mode: '🙈',
      success: '🎉',
      error: '😢',
      loading: '⏳',
    };
    return emojiMap[state] || '😊';
  };

  if (hasError) {
    return (
      <div className={`avatar-container ${className}`}>
        <motion.div
          className="avatar-fallback"
          key={state}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {getFallbackEmoji(state)}
        </motion.div>
      </div>
    );
  }

  return (
    <div
      className={`avatar-container ${className}`}
      style={{
        width: width ? `${width}px` : '100%',
        height: height ? `${height}px` : '200px',
      }}
    >
      <AnimatePresence mode="wait">
        {!isLoaded ? (
          <motion.div
            key="loading"
            className="avatar-fallback"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            ⏳
          </motion.div>
        ) : (
          <motion.div
            key="loaded"
            className="avatar-canvas"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <RiveComponent />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AvatarCharacter;
