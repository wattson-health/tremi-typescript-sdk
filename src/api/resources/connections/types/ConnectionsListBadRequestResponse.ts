import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type ConnectionsListBadRequestResponse = ApiErrorDetail | Record<string, string> | string[];
