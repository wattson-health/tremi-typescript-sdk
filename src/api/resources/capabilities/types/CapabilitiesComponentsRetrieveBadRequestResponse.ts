import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type CapabilitiesComponentsRetrieveBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
