import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type CapabilitiesComponentsConfigurationBundleRetrieveBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
