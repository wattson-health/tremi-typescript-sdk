import { TremiApiError } from '../../http/errors/throwable-error';
import { RawResponse } from '../../http/utils/fetcher';

export class ServiceUnavailableError extends TremiApiError {
  constructor(body?: unknown, rawResponse?: RawResponse) {
    super({ message: 'ServiceUnavailableError', statusCode: 503, body, rawResponse });
    Object.setPrototypeOf(this, new.target.prototype);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    this.name = 'ServiceUnavailableError';
  }
}
