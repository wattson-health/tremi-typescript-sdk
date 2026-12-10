import * as core from '../../core';

export const strategyConfiguredCapabilityDeploymentError =
  core.cast.identity<StrategyConfiguredCapabilityDeploymentError>();

export interface StrategyConfiguredCapabilityDeploymentError {
  detail: string;
  errors: string[];
}

export const strategyConfiguredCapabilityDeploymentErrorResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['detail', 'errors']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, detail: raw['detail'], errors: raw['errors'] };
  },
  ['detail', 'errors'],
);

export const strategyConfiguredCapabilityDeploymentErrorRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { detail: raw['detail'], errors: raw['errors'] };
  },
  ['detail', 'errors'],
);
