import * as core from '../../core';
import {
  PublicApiSuspensionErrorCode,
  publicApiSuspensionErrorCode,
} from './PublicApiSuspensionErrorCode';

export const publicApiSuspensionError = core.cast.identity<PublicApiSuspensionError>();

export interface PublicApiSuspensionError {
  detail: string;
  code: PublicApiSuspensionErrorCode;
}

export const publicApiSuspensionErrorResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['detail', 'code']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, detail: raw['detail'], code: raw['code'] };
  },
  ['detail', 'code'],
);

export const publicApiSuspensionErrorRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { detail: raw['detail'], code: raw['code'] };
  },
  ['detail', 'code'],
);

export namespace PublicApiSuspensionError {
  export type Code = PublicApiSuspensionErrorCode;
  export const Code = PublicApiSuspensionErrorCode;
}
