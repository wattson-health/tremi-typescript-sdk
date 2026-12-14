import {
  PublicApiSuspensionError,
  publicApiSuspensionErrorResponse,
} from '../../../types/PublicApiSuspensionError';
import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type AutomationsBulkRunsValidateCreateForbiddenResponse =
  | PublicApiSuspensionError
  | ApiErrorDetail;
