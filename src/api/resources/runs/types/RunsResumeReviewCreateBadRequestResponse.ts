import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type RunsResumeReviewCreateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
