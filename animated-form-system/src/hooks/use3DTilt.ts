import { useState, useEffect, useCallback, useRef } from 'react';
import { calculateTilt, TiltConfig, defaultTiltConfig } from '../utils/animations';

export interface Use3DTiltReturn {
  transform: string;
  onMouseMove: (e: React.MouseEvent) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  ref: React.RefObject<HTMLElement>;
}

export function use3DTilt(
  config: Partial<TiltConfig> = {},
  enabled: boolean = true
): Use3DTiltReturn {
  const mergedConfig = { ...defaultTiltConfig, ...config };
  const ref = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, scale: 1 });
  const [isHovering, setIsHovering] = useState(false);

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!enabled || !ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const { rotateX, rotateY, scale } = calculateTilt(
        e.clientX,
        e.clientY,
        rect,
        mergedConfig
      );

      setTilt({ rotateX, rotateY, scale });
    },
    [enabled, mergedConfig]
  );

  const onMouseEnter = useCallback(() => {
    setIsHovering(true);
  }, []);

  const onMouseLeave = useCallback(() => {
    setIsHovering(false);
    setTilt({ rotateX: 0, rotateY: 0, scale: 1 });
  }, []);

  const transform = enabled && isHovering
    ? `perspective(${mergedConfig.perspective}px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${tilt.scale})`
    : 'none';

  return {
    transform,
    onMouseMove,
    onMouseEnter,
    onMouseLeave,
    ref: ref as React.RefObject<HTMLElement>,
  };
}
