import { TremiApiError } from '../../http/errors/throwable-error';
import { RawResponse } from '../../http/utils/fetcher';
import { ApiErrorDetail } from '../types/ApiErrorDetail';

export class ForbiddenError extends TremiApiError {
  public declare readonly body: ApiErrorDetail;

  constructor(body: ApiErrorDetail, rawResponse?: RawResponse) {
    super({ message: 'ForbiddenError', statusCode: 403, body, rawResponse });
    Object.setPrototypeOf(this, new.target.prototype);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    this.name = 'ForbiddenError';
  }
}
