import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';
import {
  StrategyConfiguredCapabilityDeploymentError,
  strategyConfiguredCapabilityDeploymentErrorResponse,
} from '../../../types/StrategyConfiguredCapabilityDeploymentError';

export type ConfiguredCapabilitiesDeployCreateBadRequestResponse =
  | ApiErrorDetail
  | Record<string, string>
  | string[]
  | StrategyConfiguredCapabilityDeploymentError;
