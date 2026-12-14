import {
  PublicApiSuspensionError,
  publicApiSuspensionErrorResponse,
} from '../../../types/PublicApiSuspensionError';
import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';

export type AutomationsConfigurationPublishCreateForbiddenResponse =
  | PublicApiSuspensionError
  | ApiErrorDetail;
