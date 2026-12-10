import * as core from '../../../../core';
import {
  PublicActionExecution,
  publicActionExecution,
  publicActionExecutionRequest,
  publicActionExecutionResponse,
} from '../../../types/PublicActionExecution';

export const actionsRerunCreateServiceUnavailableResponse =
  core.cast.identity<ActionsRerunCreateServiceUnavailableResponse>();

export interface ActionsRerunCreateServiceUnavailableResponse {
  detail: string;
  execution: PublicActionExecution;
}

export const actionsRerunCreateServiceUnavailableResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['detail', 'execution']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      detail: raw['detail'],
      execution:
        raw['execution'] == null
          ? raw['execution']
          : publicActionExecutionResponse.parse(raw['execution']),
    };
  },
  ['detail', 'execution'],
);

export const actionsRerunCreateServiceUnavailableResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      detail: raw['detail'],
      execution:
        raw['execution'] == null
          ? raw['execution']
          : publicActionExecutionRequest.parse(raw['execution']),
    };
  },
  ['detail', 'execution'],
);
