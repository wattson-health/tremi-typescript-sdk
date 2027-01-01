import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type AutomationsTestPreviewCreateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
