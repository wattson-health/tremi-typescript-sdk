import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type AutomationsMetadataPartialUpdateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[];
