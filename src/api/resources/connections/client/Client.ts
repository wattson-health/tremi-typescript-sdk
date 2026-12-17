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
  PaginatedPublicConnectionList,
  paginatedPublicConnectionListResponse,
} from '../../../types/PaginatedPublicConnectionList';
import { ConnectionsListBadRequestResponse } from '../types/ConnectionsListBadRequestResponse';
import { ApiErrorDetail } from '../../../types/ApiErrorDetail';
import { ConnectionsListForbiddenResponse } from '../types/ConnectionsListForbiddenResponse';
import {
  ConnectionsListRequest,
  ConnectionsRetrieveRequest,
  ConnectionsValidateCreateRequest,
  PublicConnectionSecret,
} from './requests';
import {
  PublicConnectionCreate,
  publicConnectionCreateRequest,
} from '../types/PublicConnectionCreate';
import { PublicConnection, publicConnectionResponse } from '../../../types/PublicConnection';
import { ConnectionsCreateBadRequestResponse } from '../types/ConnectionsCreateBadRequestResponse';
import { ConnectionsCreateForbiddenResponse } from '../types/ConnectionsCreateForbiddenResponse';
import { ConnectionsRetrieveForbiddenResponse } from '../types/ConnectionsRetrieveForbiddenResponse';
import { publicConnectionSecretRequest } from '../types/PublicConnectionSecret';
import { ConnectionsSecretUpdateBadRequestResponse } from '../types/ConnectionsSecretUpdateBadRequestResponse';
import { ConnectionsSecretUpdateForbiddenResponse } from '../types/ConnectionsSecretUpdateForbiddenResponse';
import { ConnectionsValidateCreateBadRequestResponse } from '../types/ConnectionsValidateCreateBadRequestResponse';
import { ConnectionsValidateCreateForbiddenResponse } from '../types/ConnectionsValidateCreateForbiddenResponse';

export declare namespace ConnectionsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Connections operations.
 * Provides methods to interact with Connections-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ConnectionsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected retrieveConfig?: Partial<BaseClientOptions>;

  protected secretUpdateConfig?: Partial<BaseClientOptions>;

  protected validateCreateConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for list.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListConfig(config: Partial<BaseClientOptions>): this {
    this.listConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for create.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateConfig(config: Partial<BaseClientOptions>): this {
    this.createConfig = config;
    return this;
  }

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
   * Sets method-level configuration for secretUpdate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSecretUpdateConfig(config: Partial<BaseClientOptions>): this {
    this.secretUpdateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for validateCreate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setValidateCreateConfig(config: Partial<BaseClientOptions>): this {
    this.validateCreateConfig = config;
    return this;
  }

  /**
 * List this organization's provider accounts and their current connection states.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.ConnectionsListRequest} request
 * @param {ConnectionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PaginatedPublicConnectionList>} - 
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
 *     await client.connections.list()
 */
  list(
    request: TremiApi.ConnectionsListRequest = {},
    requestOptions?: ConnectionsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PaginatedPublicConnectionList> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: TremiApi.ConnectionsListRequest = {},
    requestOptions?: ConnectionsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PaginatedPublicConnectionList>> {
    const resolvedConfig = this.getResolvedConfig(this.listConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/api/public/v1/connections/')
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
        schema: paginatedPublicConnectionListResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 429])
      .addQueryParam({
        key: 'environment',
        value: request.environment,
      })
      .addQueryParam({
        key: 'id',
        value: request.id,
      })
      .addQueryParam({
        key: 'include_archived',
        value: request.include_archived,
      })
      .addQueryParam({
        key: 'limit',
        value: request.limit,
      })
      .addQueryParam({
        key: 'offset',
        value: request.offset,
      })
      .addQueryParam({
        key: 'ordering',
        value: request.ordering,
        explode: false,
      })
      .addQueryParam({
        key: 'provider',
        value: request.provider,
      })
      .addQueryParam({
        key: 'search',
        value: request.search,
      })
      .addQueryParam({
        key: 'status',
        value: request.status,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PaginatedPublicConnectionList>(_request);
  }

  /**
 * Create a pending Autotask, HTTP, Retell, SendGrid, or Twilio connection. Supply provider metadata here and the credential through the secret endpoint. Authorize Pipedream accounts with a Connect link.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.PublicConnectionCreate} request
 * @param {ConnectionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicConnection>} - 
 *
 * @throws {@link TremiApi.BadRequestError}
 * @throws {@link TremiApi.UnauthorizedError}
 * @throws {@link TremiApi.ForbiddenError}
 * @throws {@link TremiApi.NotFoundError}
 * @throws {@link TremiApi.NotAcceptableError}
 * @throws {@link TremiApi.UnsupportedMediaTypeError}
 * @throws {@link TremiApi.TooManyRequestsError}
 * @throws {@link errors.TremiApiError}
 * @throws {@link errors.TremiApiTimeoutError}
 *
 * @example
 *     await client.connections.create({
 *         name: "name",
 *         provider: "autotask"
 *     })
 */
  create(
    request: TremiApi.PublicConnectionCreate,
    requestOptions?: ConnectionsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicConnection> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: TremiApi.PublicConnectionCreate,
    requestOptions?: ConnectionsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicConnection>> {
    const resolvedConfig = this.getResolvedConfig(this.createConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/connections/')
      .setRequestSchema(publicConnectionCreateRequest)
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
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 415, 429])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicConnection>(_request);
  }

  /**
 * Read the provider, account identity, current validation state and any available webhook URL for this connection. Credentials are write-only.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.ConnectionsRetrieveRequest} request
 * @param {ConnectionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicConnection>} - 
 *
 * @throws {@link TremiApi.UnauthorizedError}
 * @throws {@link TremiApi.ForbiddenError}
 * @throws {@link TremiApi.NotFoundError}
 * @throws {@link TremiApi.NotAcceptableError}
 * @throws {@link TremiApi.TooManyRequestsError}
 * @throws {@link errors.TremiApiError}
 * @throws {@link errors.TremiApiTimeoutError}
 *
 * @example
 *     await client.connections.retrieve({
 *         connection_id: "connection_id"
 *     })
 */
  retrieve(
    request: TremiApi.ConnectionsRetrieveRequest,
    requestOptions?: ConnectionsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicConnection> {
    return HttpResponsePromise.fromPromise(this.__retrieve(request, requestOptions));
  }
  private async __retrieve(
    request: TremiApi.ConnectionsRetrieveRequest,
    requestOptions?: ConnectionsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicConnection>> {
    const resolvedConfig = this.getResolvedConfig(this.retrieveConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/api/public/v1/connections/{connection_id}/')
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
        schema: publicConnectionResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 406, 429])
      .addPathParam({
        key: 'connection_id',
        value: request.connection_id,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicConnection>(_request);
  }

  /**
 * Set a write-only credential on an existing native provider connection. Repeating the same value preserves the current validation. A different value requires revalidation. Archived connections must be restored first, and credentials in use cannot be replaced.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.PublicConnectionSecret} request
 * @param {ConnectionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicConnection>} - 
 *
 * @throws {@link TremiApi.BadRequestError}
 * @throws {@link TremiApi.UnauthorizedError}
 * @throws {@link TremiApi.ForbiddenError}
 * @throws {@link TremiApi.NotFoundError}
 * @throws {@link TremiApi.NotAcceptableError}
 * @throws {@link TremiApi.UnsupportedMediaTypeError}
 * @throws {@link TremiApi.TooManyRequestsError}
 * @throws {@link errors.TremiApiError}
 * @throws {@link errors.TremiApiTimeoutError}
 *
 * @example
 *     await client.connections.secretUpdate({
 *         connection_id: "connection_id",
 *         secret: "secret"
 *     })
 */
  secretUpdate(
    request: TremiApi.PublicConnectionSecret,
    requestOptions?: ConnectionsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicConnection> {
    return HttpResponsePromise.fromPromise(this.__secretUpdate(request, requestOptions));
  }
  private async __secretUpdate(
    request: TremiApi.PublicConnectionSecret,
    requestOptions?: ConnectionsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicConnection>> {
    const resolvedConfig = this.getResolvedConfig(this.secretUpdateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('PUT')
      .setPath('/api/public/v1/connections/{connection_id}/secret/')
      .setRequestSchema(publicConnectionSecretRequest)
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
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 415, 429])
      .addPathParam({
        key: 'connection_id',
        value: request.connection_id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ secret: request.secret })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicConnection>(_request);
  }

  /**
 * Validate saved credentials and discover provider resources. Retell and Twilio validate their accounts and import eligible numbers. SendGrid imports verified senders. HTTP validates the local HTTPS origin and authentication configuration. Check the returned status and error code for the outcome.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.ConnectionsValidateCreateRequest} request
 * @param {ConnectionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicConnection>} - 
 *
 * @throws {@link TremiApi.BadRequestError}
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
 *     await client.connections.validateCreate({
 *         connection_id: "connection_id"
 *     })
 */
  validateCreate(
    request: TremiApi.ConnectionsValidateCreateRequest,
    requestOptions?: ConnectionsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicConnection> {
    return HttpResponsePromise.fromPromise(this.__validateCreate(request, requestOptions));
  }
  private async __validateCreate(
    request: TremiApi.ConnectionsValidateCreateRequest,
    requestOptions?: ConnectionsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicConnection>> {
    const resolvedConfig = this.getResolvedConfig(this.validateCreateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/connections/{connection_id}/validate/')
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
        schema: publicConnectionResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 429, 503])
      .addPathParam({
        key: 'connection_id',
        value: request.connection_id,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicConnection>(_request);
  }
}
