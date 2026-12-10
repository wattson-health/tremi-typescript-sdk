import { ApiErrorDetail, apiErrorDetailResponse } from '../../../types/ApiErrorDetail';
import {
  ActionsRerunCreateBadRequestResponseDetail,
  actionsRerunCreateBadRequestResponseDetailResponse,
} from './ActionsRerunCreateBadRequestResponseDetail';

export type ActionsRerunCreateBadRequestResponse =
  | ApiErrorDetail
  | ActionsRerunCreateBadRequestResponseDetail;
