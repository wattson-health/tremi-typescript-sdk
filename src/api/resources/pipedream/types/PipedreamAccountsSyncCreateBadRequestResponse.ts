import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type PipedreamAccountsSyncCreateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
