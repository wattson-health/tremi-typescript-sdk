import {
  PublicApiSuspensionError,
  publicApiSuspensionErrorResponse,
} from '../../../types/PublicApiSuspensionError';
import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type AutomationsActivationPreflightRetrieveForbiddenResponse =
  | PublicApiSuspensionError
  | ApiErrorDetail;
