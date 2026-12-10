import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';
import {
  PublicBulkRunPreview,
  publicBulkRunPreviewResponse,
} from '../../../types/PublicBulkRunPreview';

export type AutomationsBulkRunsCreateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[]
  | PublicBulkRunPreview;
