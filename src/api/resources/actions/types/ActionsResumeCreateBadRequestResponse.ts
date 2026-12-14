import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type ActionsResumeCreateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
