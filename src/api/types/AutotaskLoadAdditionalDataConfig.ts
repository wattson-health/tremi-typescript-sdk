import * as core from '../../core';

/**
 * Retain legacy mapping-file configuration without consuming it.
 */
export interface AutotaskLoadAdditionalDataConfig {
  /** Name of the mapping workbook in the retained legacy configuration. */
  file_name: string;
  /** Worksheet names recorded in the retained legacy mapping configuration. */
  sheet_names: string[];
}

/**
 * Cast schema for the AutotaskLoadAdditionalDataConfig model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const autotaskLoadAdditionalDataConfig =
  core.cast.identity<AutotaskLoadAdditionalDataConfig>();

/**
 * Cast schema for mapping API responses to the AutotaskLoadAdditionalDataConfig application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const autotaskLoadAdditionalDataConfigResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['file_name', 'sheet_names']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, file_name: raw['file_name'], sheet_names: raw['sheet_names'] };
  },
  ['file_name', 'sheet_names'],
);

/**
 * Cast schema for mapping the AutotaskLoadAdditionalDataConfig application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const autotaskLoadAdditionalDataConfigRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { file_name: raw['file_name'], sheet_names: raw['sheet_names'] };
  },
  ['file_name', 'sheet_names'],
);
