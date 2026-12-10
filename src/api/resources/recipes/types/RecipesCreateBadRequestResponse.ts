import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type RecipesCreateBadRequestResponse = ApiErrorDetail | Record<string, string> | string[];
