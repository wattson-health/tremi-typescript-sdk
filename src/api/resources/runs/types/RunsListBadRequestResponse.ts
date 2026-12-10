import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type RunsListBadRequestResponse = ApiErrorDetail | Record<string, string> | string[];
