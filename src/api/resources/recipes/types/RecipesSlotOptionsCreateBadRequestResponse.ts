import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type RecipesSlotOptionsCreateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
