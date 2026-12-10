import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type ConnectionsSecretUpdateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
