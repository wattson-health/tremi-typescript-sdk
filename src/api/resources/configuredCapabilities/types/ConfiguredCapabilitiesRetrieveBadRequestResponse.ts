import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type ConfiguredCapabilitiesRetrieveBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
