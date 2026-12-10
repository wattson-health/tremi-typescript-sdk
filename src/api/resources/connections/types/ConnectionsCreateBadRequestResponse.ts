import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type ConnectionsCreateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
