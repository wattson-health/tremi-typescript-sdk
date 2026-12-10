import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type CapabilitiesComponentsPropertiesOptionsRetrieveBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
