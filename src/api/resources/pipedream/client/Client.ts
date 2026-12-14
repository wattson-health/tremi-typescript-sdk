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
  PublicPipedreamAccountSync,
  publicPipedreamAccountSyncRequest,
} from '../types/PublicPipedreamAccountSync';
import { PublicConnection, publicConnectionResponse } from '../../../types/PublicConnection';
import { PipedreamAccountsSyncCreateBadRequestResponse } from '../types/PipedreamAccountsSyncCreateBadRequestResponse';
import { ApiErrorDetail } from '../../../types/ApiErrorDetail';
import { PipedreamAccountsSyncCreateForbiddenResponse } from '../types/PipedreamAccountsSyncCreateForbiddenResponse';
import {
  PipedreamAppCatalog,
  pipedreamAppCatalogResponse,
} from '../../../types/PipedreamAppCatalog';
import { PipedreamAppsCatalogRetrieveForbiddenResponse } from '../types/PipedreamAppsCatalogRetrieveForbiddenResponse';
import {
  PipedreamConnectSessionStatus,
  pipedreamConnectSessionStatusResponse,
} from '../../../types/PipedreamConnectSessionStatus';
import { PipedreamConnectSessionsRetrieveForbiddenResponse } from '../types/PipedreamConnectSessionsRetrieveForbiddenResponse';
import { PipedreamConnectSessionsRetrieveRequest } from './requests';
import {
  PublicPipedreamConnectTokenRequest,
  publicPipedreamConnectTokenRequestRequest,
} from '../types/PublicPipedreamConnectTokenRequest';
import {
  PipedreamConnectTokenResult,
  pipedreamConnectTokenResultResponse,
} from '../../../types/PipedreamConnectTokenResult';
import { PipedreamConnectTokenCreateBadRequestResponse } from '../types/PipedreamConnectTokenCreateBadRequestResponse';
import { PipedreamConnectTokenCreateForbiddenResponse } from '../types/PipedreamConnectTokenCreateForbiddenResponse';

export declare namespace PipedreamClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Pipedream operations.
 * Provides methods to interact with Pipedream-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class PipedreamClient extends BaseService {
  protected accountsSyncCreateConfig?: Partial<BaseClientOptions>;

  protected appsCatalogRetrieveConfig?: Partial<BaseClientOptions>;

  protected connectSessionsRetrieveConfig?: Partial<BaseClientOptions>;

  protected connectTokenCreateConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for accountsSyncCreate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setAccountsSyncCreateConfig(config: Partial<BaseClientOptions>): this {
    this.accountsSyncCreateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for appsCatalogRetrieve.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setAppsCatalogRetrieveConfig(config: Partial<BaseClientOptions>): this {
    this.appsCatalogRetrieveConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for connectSessionsRetrieve.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setConnectSessionsRetrieveConfig(config: Partial<BaseClientOptions>): this {
    this.connectSessionsRetrieveConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for connectTokenCreate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setConnectTokenCreateConfig(config: Partial<BaseClientOptions>): this {
    this.connectTokenCreateConfig = config;
    return this;
  }

  /**
 * Complete a Connect session with an account verified in this organization. The call reuses the connection when Pipedream has already completed the session.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.PublicPipedreamAccountSync} request
 * @param {PipedreamClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicConnection>} - 
 *
 * @throws {@link TremiApi.BadRequestError}
 * @throws {@link TremiApi.UnauthorizedError}
 * @throws {@link TremiApi.ForbiddenError}
 * @throws {@link TremiApi.NotFoundError}
 * @throws {@link TremiApi.NotAcceptableError}
 * @throws {@link TremiApi.UnsupportedMediaTypeError}
 * @throws {@link TremiApi.TooManyRequestsError}
 * @throws {@link TremiApi.ServiceUnavailableError}
 * @throws {@link errors.TremiApiError}
 * @throws {@link errors.TremiApiTimeoutError}
 *
 * @example
 *     await client.pipedream.accountsSyncCreate({
 *         account_id: "account_id",
 *         name: "name",
 *         session_id: "session_id"
 *     })
 */
  accountsSyncCreate(
    request: TremiApi.PublicPipedreamAccountSync,
    requestOptions?: PipedreamClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicConnection> {
    return HttpResponsePromise.fromPromise(this.__accountsSyncCreate(request, requestOptions));
  }
  private async __accountsSyncCreate(
    request: TremiApi.PublicPipedreamAccountSync,
    requestOptions?: PipedreamClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicConnection>> {
    const resolvedConfig = this.getResolvedConfig(this.accountsSyncCreateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/pipedream/accounts/sync/')
      .setRequestSchema(publicPipedreamAccountSyncRequest)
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
        schema: publicConnectionResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 415, 429, 503])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicConnection>(_request);
  }

  /**
 * Browse the app catalog before starting a Connect session.
Minimum key scope is **Read/Run/Create**.
 * @param {PipedreamClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PipedreamAppCatalog>} - 
 *
 * @throws {@link TremiApi.UnauthorizedError}
 * @throws {@link TremiApi.ForbiddenError}
 * @throws {@link TremiApi.NotFoundError}
 * @throws {@link TremiApi.NotAcceptableError}
 * @throws {@link TremiApi.TooManyRequestsError}
 * @throws {@link TremiApi.ServiceUnavailableError}
 * @throws {@link errors.TremiApiError}
 * @throws {@link errors.TremiApiTimeoutError}
 *
 * @example
 *     await client.pipedream.appsCatalogRetrieve()
 */
  appsCatalogRetrieve(
    requestOptions?: PipedreamClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PipedreamAppCatalog> {
    return HttpResponsePromise.fromPromise(this.__appsCatalogRetrieve(requestOptions));
  }
  private async __appsCatalogRetrieve(
    requestOptions?: PipedreamClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PipedreamAppCatalog>> {
    const resolvedConfig = this.getResolvedConfig(this.appsCatalogRetrieveConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/api/public/v1/pipedream/apps/catalog/')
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
        schema: pipedreamAppCatalogResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 406, 429, 503])
      .build();
    return this.client.callWithRawResponse<TremiApi.PipedreamAppCatalog>(_request);
  }

  /**
 * Read the status and resulting connection of a sign-in started by this key.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.PipedreamConnectSessionsRetrieveRequest} request
 * @param {PipedreamClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PipedreamConnectSessionStatus>} - 
 *
 * @throws {@link TremiApi.UnauthorizedError}
 * @throws {@link TremiApi.ForbiddenError}
 * @throws {@link TremiApi.NotFoundError}
 * @throws {@link TremiApi.NotAcceptableError}
 * @throws {@link TremiApi.TooManyRequestsError}
 * @throws {@link TremiApi.ServiceUnavailableError}
 * @throws {@link errors.TremiApiError}
 * @throws {@link errors.TremiApiTimeoutError}
 *
 * @example
 *     await client.pipedream.connectSessionsRetrieve({
 *         session_id: "session_id"
 *     })
 */
  connectSessionsRetrieve(
    request: TremiApi.PipedreamConnectSessionsRetrieveRequest,
    requestOptions?: PipedreamClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PipedreamConnectSessionStatus> {
    return HttpResponsePromise.fromPromise(this.__connectSessionsRetrieve(request, requestOptions));
  }
  private async __connectSessionsRetrieve(
    request: TremiApi.PipedreamConnectSessionsRetrieveRequest,
    requestOptions?: PipedreamClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PipedreamConnectSessionStatus>> {
    const resolvedConfig = this.getResolvedConfig(
      this.connectSessionsRetrieveConfig,
      requestOptions,
    );
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/api/public/v1/pipedream/connect-sessions/{session_id}/')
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
        schema: pipedreamConnectSessionStatusResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 406, 429, 503])
      .addPathParam({
        key: 'session_id',
        value: request.session_id,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PipedreamConnectSessionStatus>(_request);
  }

  /**
 * Start a short-lived sign-in session. Open the returned Connect link for the person authorizing the app. Poll the session to retrieve the resulting connection.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.PublicPipedreamConnectTokenRequest} request
 * @param {PipedreamClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PipedreamConnectTokenResult>} - 
 *
 * @throws {@link TremiApi.BadRequestError}
 * @throws {@link TremiApi.UnauthorizedError}
 * @throws {@link TremiApi.ForbiddenError}
 * @throws {@link TremiApi.NotFoundError}
 * @throws {@link TremiApi.NotAcceptableError}
 * @throws {@link TremiApi.UnsupportedMediaTypeError}
 * @throws {@link TremiApi.TooManyRequestsError}
 * @throws {@link TremiApi.ServiceUnavailableError}
 * @throws {@link errors.TremiApiError}
 * @throws {@link errors.TremiApiTimeoutError}
 *
 * @example
 *     await client.pipedream.connectTokenCreate({})
 */
  connectTokenCreate(
    request: TremiApi.PublicPipedreamConnectTokenRequest = {},
    requestOptions?: PipedreamClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PipedreamConnectTokenResult> {
    return HttpResponsePromise.fromPromise(this.__connectTokenCreate(request, requestOptions));
  }
  private async __connectTokenCreate(
    request: TremiApi.PublicPipedreamConnectTokenRequest = {},
    requestOptions?: PipedreamClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PipedreamConnectTokenResult>> {
    const resolvedConfig = this.getResolvedConfig(this.connectTokenCreateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = await (async () => {
      let _requestBuilder = new RequestBuilder()
        .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
        .setBaseUrl(resolvedBaseUrl)
        .setMethod('POST')
        .setPath('/api/public/v1/pipedream/connect-token/')
        .setRequestSchema(publicPipedreamConnectTokenRequestRequest)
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
          schema: pipedreamConnectTokenResultResponse,
          contentType: ContentType.Json,
          status: 200,
        })
        .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 415, 429, 503]);
      if (request !== undefined) {
        _requestBuilder = _requestBuilder
          .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
          .addBody(request);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<TremiApi.PipedreamConnectTokenResult>(_request);
  }
}
