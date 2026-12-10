import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type CapabilitiesAppsRetrieveBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
