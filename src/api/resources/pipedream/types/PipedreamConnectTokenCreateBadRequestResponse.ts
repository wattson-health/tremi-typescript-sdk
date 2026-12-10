import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type PipedreamConnectTokenCreateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
