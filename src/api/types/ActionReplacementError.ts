import * as core from '../../core';

export const actionReplacementError = core.cast.identity<ActionReplacementError>();

export interface ActionReplacementError {
  detail: string;
  field_errors?: Record<string, string>[];
}

export const actionReplacementErrorResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['detail', 'field_errors']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, detail: raw['detail'], field_errors: raw['field_errors'] };
  },
  ['detail'],
);

export const actionReplacementErrorRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { detail: raw['detail'], field_errors: raw['field_errors'] };
  },
  ['detail'],
);
