import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type RecipesPrepareCreateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
