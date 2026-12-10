import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type AutomationsPartialUpdateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
