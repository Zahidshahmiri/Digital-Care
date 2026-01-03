export interface DeviceCapabilities {
  supportsWebGL: boolean;
  prefersReducedMotion: boolean;
  isLowEndDevice: boolean;
  isMobile: boolean;
  hasGoodConnection: boolean;
}

export function detectDeviceCapabilities(): DeviceCapabilities {
  const supportsWebGL = (() => {
    try {
      const canvas = document.createElement('canvas');
      return !!(
        window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
      );
    } catch (e) {
      return false;
    }
  })();

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const isLowEndDevice = (() => {
    const nav = navigator as any;
    if (nav.deviceMemory && nav.deviceMemory < 4) return true;
    if (nav.hardwareConcurrency && nav.hardwareConcurrency < 4) return true;
    return false;
  })();

  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );

  const hasGoodConnection = (() => {
    const conn = (navigator as any).connection;
    if (!conn) return true;
    return conn.effectiveType === '4g' || conn.effectiveType === '3g';
  })();

  return {
    supportsWebGL,
    prefersReducedMotion,
    isLowEndDevice,
    isMobile,
    hasGoodConnection,
  };
}

export function shouldEnableHeavyAnimations(capabilities: DeviceCapabilities): boolean {
  return (
    !capabilities.prefersReducedMotion &&
    !capabilities.isLowEndDevice &&
    capabilities.supportsWebGL &&
    capabilities.hasGoodConnection
  );
}

export function shouldEnableAvatarAnimations(capabilities: DeviceCapabilities): boolean {
  return (
    !capabilities.prefersReducedMotion &&
    capabilities.supportsWebGL &&
    capabilities.hasGoodConnection
  );
}
