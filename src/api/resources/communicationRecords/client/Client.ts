import * as core from '../../../../core';
import type * as TremiApi from '../../..';
import { BaseService } from '../../../../services/base-service';
import {
  BaseClientOptions,
  BaseRequestOptions,
  ContentType,
  HttpResponse,
} from '../../../../http/types';
import { RequestBuilder } from '../../../../http/transport/request-builder';
import { SerializationStyle } from '../../../../http/serialization/base-serializer';
import { TremiApiError } from '../../../../http/errors/throwable-error';
import { requireCredential, resolveAuthHeaders } from '../../../../http/auth';
import { HttpResponsePromise, WithRawResponse } from '../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../http/utils/supplier';
import { TremiApiEnvironment } from '../../../../http/environment';
import {
  PublicCommunicationRecord,
  publicCommunicationRecordResponse,
} from '../../../types/PublicCommunicationRecord';
import { CommunicationRecordsRetrieveBadRequestResponse } from '../types/CommunicationRecordsRetrieveBadRequestResponse';
import { ApiErrorDetail } from '../../../types/ApiErrorDetail';
import { PublicApiSuspensionError } from '../../../types/PublicApiSuspensionError';
import { CommunicationRecordsRetrieveRequest } from './requests';

export declare namespace CommunicationRecordsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for CommunicationRecords operations.
 * Provides methods to interact with CommunicationRecords-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class CommunicationRecordsClient extends BaseService {
  protected retrieveConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for retrieve.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRetrieveConfig(config: Partial<BaseClientOptions>): this {
    this.retrieveConfig = config;
    return this;
  }

  /**
 * Read one exact attempt, including an earlier retry or standalone inbound communication. Review provider observations and Tremi outcomes alongside captured dialogue, SMS text or email content. Set include_recording=true on this detail read to request the stored call recording. A link may expire or point to media removed by retention settings. Repeating this read does not refresh it. Keep the link private and send no Tremi credential to its host. A disclosed link can remain usable after key revocation. Evidence availability depends on what was captured and what provider storage permits. These reads do not follow hosted display preferences. Run analysis applies its own field masking and can reflect corrections made after rules ran.
Minimum key scope is **Read**.
 * @param {TremiApi.CommunicationRecordsRetrieveRequest} request
 * @param {CommunicationRecordsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicCommunicationRecord>} - 
 *
 * @throws {@link TremiApi.BadRequestError}
 * @throws {@link TremiApi.UnauthorizedError}
 * @throws {@link TremiApi.ForbiddenError}
 * @throws {@link TremiApi.NotFoundError}
 * @throws {@link TremiApi.NotAcceptableError}
 * @throws {@link TremiApi.TooManyRequestsError}
 * @throws {@link errors.TremiApiError}
 * @throws {@link errors.TremiApiTimeoutError}
 *
 * @example
 *     await client.communicationRecords.retrieve({
 *         communication_record_id: "communication_record_id"
 *     })
 */
  retrieve(
    request: TremiApi.CommunicationRecordsRetrieveRequest,
    requestOptions?: CommunicationRecordsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicCommunicationRecord> {
    return HttpResponsePromise.fromPromise(this.__retrieve(request, requestOptions));
  }
  private async __retrieve(
    request: TremiApi.CommunicationRecordsRetrieveRequest,
    requestOptions?: CommunicationRecordsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicCommunicationRecord>> {
    const resolvedConfig = this.getResolvedConfig(this.retrieveConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/api/public/v1/communication-records/{communication_record_id}/')
      .setRequestSchema(core.cast.identity<unknown>())
      .addAuthHeaders(
        await resolveAuthHeaders(
          resolvedConfig,
          async () =>
            requireCredential(
              await Supplier.get(resolvedConfig?.token),
              "Please provide 'token' when initializing the client",
            ),
          'Bearer',
        ),
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: publicCommunicationRecordResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 429])
      .addPathParam({
        key: 'communication_record_id',
        value: request.communication_record_id,
      })
      .addQueryParam({
        key: 'include_recording',
        value: request.include_recording,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicCommunicationRecord>(_request);
  }
}
