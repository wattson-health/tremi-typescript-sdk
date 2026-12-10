import { TremiApiError } from '../../http/errors/throwable-error';
import { RawResponse } from '../../http/utils/fetcher';
import { ActionReplacementError } from '../types/ActionReplacementError';

export class BadRequestError extends TremiApiError {
  public declare readonly body: ActionReplacementError;

  constructor(body: ActionReplacementError, rawResponse?: RawResponse) {
    super({ message: 'BadRequestError', statusCode: 400, body, rawResponse });
    Object.setPrototypeOf(this, new.target.prototype);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    this.name = 'BadRequestError';
  }
}
