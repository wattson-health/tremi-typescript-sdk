import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type AutomationsConfigurationUpdateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
