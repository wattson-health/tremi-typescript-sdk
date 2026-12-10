import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type RunsAnalysisPartialUpdateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
