import { TremiApiError } from '../../http/errors/throwable-error';
import { RawResponse } from '../../http/utils/fetcher';
import { ApiErrorDetail } from '../types/ApiErrorDetail';

export class UnsupportedMediaTypeError extends TremiApiError {
  public declare readonly body: ApiErrorDetail;

  constructor(body: ApiErrorDetail, rawResponse?: RawResponse) {
    super({ message: 'UnsupportedMediaTypeError', statusCode: 415, body, rawResponse });
    Object.setPrototypeOf(this, new.target.prototype);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    this.name = 'UnsupportedMediaTypeError';
  }
}
