import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type ConfiguredCapabilitiesListBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
