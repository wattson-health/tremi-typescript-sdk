import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type ConfiguredCapabilitiesCreateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
