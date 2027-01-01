import { TremiApiError } from '../../http/errors/throwable-error';
import { RawResponse } from '../../http/utils/fetcher';
import { AiFailure } from '../types/AiFailure';

export class ContentTooLargeError extends TremiApiError {
  public declare readonly body: AiFailure;

  constructor(body: AiFailure, rawResponse?: RawResponse) {
    super({ message: 'ContentTooLargeError', statusCode: 413, body, rawResponse });
    Object.setPrototypeOf(this, new.target.prototype);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    this.name = 'ContentTooLargeError';
  }
}
