import * as core from '../../core';

export const aiFailure = core.cast.identity<AiFailure>();

export interface AiFailure {
  code: string;
  detail: string;
}

export const aiFailureResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['code', 'detail']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, code: raw['code'], detail: raw['detail'] };
  },
  ['code', 'detail'],
);

export const aiFailureRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { code: raw['code'], detail: raw['detail'] };
  },
  ['code', 'detail'],
);
