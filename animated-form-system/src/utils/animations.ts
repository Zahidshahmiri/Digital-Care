export interface TiltConfig {
  maxTilt: number;
  perspective: number;
  scale: number;
  speed: number;
}

export const defaultTiltConfig: TiltConfig = {
  maxTilt: 10,
  perspective: 1000,
  scale: 1.02,
  speed: 400,
};

export function calculateTilt(
  mouseX: number,
  mouseY: number,
  rect: DOMRect,
  config: TiltConfig = defaultTiltConfig
): { rotateX: number; rotateY: number; scale: number } {
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  const percentX = (mouseX - centerX) / (rect.width / 2);
  const percentY = (mouseY - centerY) / (rect.height / 2);

  const rotateY = percentX * config.maxTilt;
  const rotateX = -percentY * config.maxTilt;

  return {
    rotateX,
    rotateY,
    scale: config.scale,
  };
}

export const springConfig = {
  type: 'spring',
  stiffness: 300,
  damping: 20,
};

export const elasticConfig = {
  type: 'spring',
  stiffness: 500,
  damping: 30,
};

export const smoothConfig = {
  type: 'tween',
  duration: 0.3,
  ease: 'easeOut',
};

export const celebrationSequence = [
  { scale: 1.2, rotate: -5, transition: { duration: 0.2 } },
  { scale: 0.9, rotate: 5, transition: { duration: 0.2 } },
  { scale: 1.1, rotate: 0, transition: { duration: 0.2 } },
  { scale: 1, rotate: 0, transition: { duration: 0.15 } },
];

export function generateStaggerDelay(index: number, baseDelay: number = 0.1): number {
  return index * baseDelay;
}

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
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

export const focusVariants = {
  blur: {
    scale: 1,
    z: 0,
  },
  focus: {
    scale: 1.02,
    z: 20,
    transition: elasticConfig,
  },
};

export const errorShakeVariants = {
  shake: {
    x: [0, -10, 10, -10, 10, 0],
    transition: {
      duration: 0.5,
    },
  },
};

export const successPulseVariants = {
  pulse: {
    scale: [1, 1.05, 1],
    transition: {
      duration: 0.6,
      repeat: 2,
    },
  },
};
