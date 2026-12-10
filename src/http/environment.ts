export const TremiApiEnvironment = {
  Default: 'https://app.tremi.ai',
} as const;

export type TremiApiEnvironment = (typeof TremiApiEnvironment)[keyof typeof TremiApiEnvironment];
