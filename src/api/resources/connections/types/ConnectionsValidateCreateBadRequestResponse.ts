import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type ConnectionsValidateCreateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
