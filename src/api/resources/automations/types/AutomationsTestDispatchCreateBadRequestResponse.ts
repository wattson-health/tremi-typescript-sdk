import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type AutomationsTestDispatchCreateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
