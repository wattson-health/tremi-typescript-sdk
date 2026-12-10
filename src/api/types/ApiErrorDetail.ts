import * as core from '../../core';

export const apiErrorDetail = core.cast.identity<ApiErrorDetail>();

export interface ApiErrorDetail {
  detail: string;
}

export const apiErrorDetailResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['detail']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, detail: raw['detail'] };
  },
  ['detail'],
);

export const apiErrorDetailRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { detail: raw['detail'] };
  },
  ['detail'],
);
