import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type AutomationsListBadRequestResponse = ApiErrorDetail | Record<string, string> | string[];
