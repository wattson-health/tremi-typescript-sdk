import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type CapabilitiesComponentsConfigurationRetrieveBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
