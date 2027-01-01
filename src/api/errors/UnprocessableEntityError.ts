import { TremiApiError } from '../../http/errors/throwable-error';
import { RawResponse } from '../../http/utils/fetcher';
import { AiFailure } from '../types/AiFailure';

export class UnprocessableEntityError extends TremiApiError {
  public declare readonly body: AiFailure;

  constructor(body: AiFailure, rawResponse?: RawResponse) {
    super({ message: 'UnprocessableEntityError', statusCode: 422, body, rawResponse });
    Object.setPrototypeOf(this, new.target.prototype);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    this.name = 'UnprocessableEntityError';
  }
}
