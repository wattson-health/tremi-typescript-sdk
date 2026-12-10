import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type AutomationsActivationPreflightRetrieveBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
