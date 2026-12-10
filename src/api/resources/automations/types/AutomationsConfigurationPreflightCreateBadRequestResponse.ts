import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type AutomationsConfigurationPreflightCreateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
