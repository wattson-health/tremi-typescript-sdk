import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type AutomationsConfigurationPublishCreateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
