import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type RunsAcknowledgeCreateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
