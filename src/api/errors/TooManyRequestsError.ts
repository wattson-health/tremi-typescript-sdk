import { TremiApiError } from '../../http/errors/throwable-error';
import { RawResponse } from '../../http/utils/fetcher';

export class TooManyRequestsError extends TremiApiError {
  constructor(body?: unknown, rawResponse?: RawResponse) {
    super({ message: 'TooManyRequestsError', statusCode: 429, body, rawResponse });
    Object.setPrototypeOf(this, new.target.prototype);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    this.name = 'TooManyRequestsError';
  }
}
