import {
  PublicApiSuspensionError,
  publicApiSuspensionErrorResponse,
} from '../../../types/PublicApiSuspensionError';
import { AiFailure, aiFailureResponse } from '../../../types/AiFailure';
import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type AiOperationOutputMappingsForbiddenResponse =
  | PublicApiSuspensionError
  | AiFailure
  | ApiErrorDetail;
