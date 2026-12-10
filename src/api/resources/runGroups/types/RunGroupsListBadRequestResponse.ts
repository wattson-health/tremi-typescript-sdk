import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type RunGroupsListBadRequestResponse = ApiErrorDetail | Record<string, string> | string[];
