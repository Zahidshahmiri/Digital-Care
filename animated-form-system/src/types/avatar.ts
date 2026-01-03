export type AvatarState =
  | 'idle'
  | 'watching'
  | 'typing'
  | 'password_mode'
  | 'success'
  | 'error'
  | 'loading';

export interface AvatarStateConfig {
  stateMachineName: string;
  inputName: string;
  stateMapping: Record<AvatarState, string | number>;
}

export interface AvatarProps {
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

export const defaultStateConfig: AvatarStateConfig = {
  stateMachineName: 'State Machine 1',
  inputName: 'state',
  stateMapping: {
    idle: 0,
    watching: 1,
    typing: 2,
    password_mode: 3,
    success: 4,
    error: 5,
    loading: 6,
  },
};
