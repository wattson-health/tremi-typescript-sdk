import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type CommunicationRecordsRetrieveBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
