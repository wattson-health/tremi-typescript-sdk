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
  PaginatedPublicRunGroupList,
  paginatedPublicRunGroupListResponse,
} from '../../../types/PaginatedPublicRunGroupList';
import { RunGroupsListBadRequestResponse } from '../types/RunGroupsListBadRequestResponse';
import { ApiErrorDetail } from '../../../types/ApiErrorDetail';
import { PublicApiSuspensionError } from '../../../types/PublicApiSuspensionError';
import {
  RunGroupsCancelCreateRequest,
  RunGroupsListRequest,
  RunGroupsMetadataPartialUpdateRequest,
  RunGroupsPauseCreateRequest,
  RunGroupsResumeCreateRequest,
  RunGroupsRetrieveRequest,
  RunGroupsRowsListRequest,
} from './requests';
import { PublicRunGroup, publicRunGroupResponse } from '../../../types/PublicRunGroup';
import {
  PublicRunGroupAction,
  publicRunGroupActionResponse,
} from '../../../types/PublicRunGroupAction';
import { RunGroupsCancelCreateForbiddenResponse } from '../types/RunGroupsCancelCreateForbiddenResponse';
import {
  PatchedRunMetadataPatch,
  patchedRunMetadataPatchRequest,
} from '../../../types/PatchedRunMetadataPatch';
import { RunMetadataPatch, runMetadataPatchResponse } from '../../../types/RunMetadataPatch';
import { RunGroupsMetadataPartialUpdateBadRequestResponse } from '../types/RunGroupsMetadataPartialUpdateBadRequestResponse';
import { RunGroupsMetadataPartialUpdateForbiddenResponse } from '../types/RunGroupsMetadataPartialUpdateForbiddenResponse';
import { RunGroupsPauseCreateForbiddenResponse } from '../types/RunGroupsPauseCreateForbiddenResponse';
import { RunGroupsResumeCreateForbiddenResponse } from '../types/RunGroupsResumeCreateForbiddenResponse';
import {
  PaginatedPublicRunGroupRowList,
  paginatedPublicRunGroupRowListResponse,
} from '../../../types/PaginatedPublicRunGroupRowList';

export declare namespace RunGroupsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for RunGroups operations.
 * Provides methods to interact with RunGroups-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class RunGroupsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected retrieveConfig?: Partial<BaseClientOptions>;

  protected cancelCreateConfig?: Partial<BaseClientOptions>;

  protected metadataPartialUpdateConfig?: Partial<BaseClientOptions>;

  protected pauseCreateConfig?: Partial<BaseClientOptions>;

  protected resumeCreateConfig?: Partial<BaseClientOptions>;

  protected rowsListConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for retrieve.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRetrieveConfig(config: Partial<BaseClientOptions>): this {
    this.retrieveConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for cancelCreate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCancelCreateConfig(config: Partial<BaseClientOptions>): this {
    this.cancelCreateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for metadataPartialUpdate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setMetadataPartialUpdateConfig(config: Partial<BaseClientOptions>): this {
    this.metadataPartialUpdateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for pauseCreate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setPauseCreateConfig(config: Partial<BaseClientOptions>): this {
    this.pauseCreateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for resumeCreate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setResumeCreateConfig(config: Partial<BaseClientOptions>): this {
    this.resumeCreateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for rowsList.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRowsListConfig(config: Partial<BaseClientOptions>): this {
    this.rowsListConfig = config;
    return this;
  }

  /**
 * Return batches in the organization, newest first by default. A recipient can match any member of a batch. Each matching batch still reports counts for all its members.
Minimum key scope is **Read**.
 * @param {TremiApi.RunGroupsListRequest} request
 * @param {RunGroupsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PaginatedPublicRunGroupList>} - 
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
 *     await client.runGroups.list()
 */
  list(
    request: TremiApi.RunGroupsListRequest = {},
    requestOptions?: RunGroupsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PaginatedPublicRunGroupList> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: TremiApi.RunGroupsListRequest = {},
    requestOptions?: RunGroupsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PaginatedPublicRunGroupList>> {
    const resolvedConfig = this.getResolvedConfig(this.listConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/api/public/v1/run-groups/')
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
        schema: paginatedPublicRunGroupListResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 429])
      .addQueryParam({
        key: 'created_at_after',
        value: request.created_at_after,
      })
      .addQueryParam({
        key: 'created_at_before',
        value: request.created_at_before,
      })
      .addQueryParam({
        key: 'limit',
        value: request.limit,
      })
      .addQueryParam({
        key: 'metadata',
        value: request.metadata,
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
        key: 'search',
        value: request.search,
      })
      .addQueryParam({
        key: 'status',
        value: request.status,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PaginatedPublicRunGroupList>(_request);
  }

  /**
 * Read current group status, member counts, metadata and available controls.
Minimum key scope is **Read**.
 * @param {TremiApi.RunGroupsRetrieveRequest} request
 * @param {RunGroupsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicRunGroup>} - 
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
 *     await client.runGroups.retrieve({
 *         group_id: "group_id"
 *     })
 */
  retrieve(
    request: TremiApi.RunGroupsRetrieveRequest,
    requestOptions?: RunGroupsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicRunGroup> {
    return HttpResponsePromise.fromPromise(this.__retrieve(request, requestOptions));
  }
  private async __retrieve(
    request: TremiApi.RunGroupsRetrieveRequest,
    requestOptions?: RunGroupsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicRunGroup>> {
    const resolvedConfig = this.getResolvedConfig(this.retrieveConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/api/public/v1/run-groups/{group_id}/')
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
        schema: publicRunGroupResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 406, 429])
      .addPathParam({
        key: 'group_id',
        value: request.group_id,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicRunGroup>(_request);
  }

  /**
 * Request cancellation of eligible runs. Finished and otherwise ineligible runs remain unchanged.
Minimum key scope is **Read/Run**.
 * @param {TremiApi.RunGroupsCancelCreateRequest} request
 * @param {RunGroupsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicRunGroupAction>} - 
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
 *     await client.runGroups.cancelCreate({
 *         group_id: "group_id"
 *     })
 */
  cancelCreate(
    request: TremiApi.RunGroupsCancelCreateRequest,
    requestOptions?: RunGroupsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicRunGroupAction> {
    return HttpResponsePromise.fromPromise(this.__cancelCreate(request, requestOptions));
  }
  private async __cancelCreate(
    request: TremiApi.RunGroupsCancelCreateRequest,
    requestOptions?: RunGroupsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicRunGroupAction>> {
    const resolvedConfig = this.getResolvedConfig(this.cancelCreateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/run-groups/{group_id}/cancel/')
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
        schema: publicRunGroupActionResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 406, 429])
      .addPathParam({
        key: 'group_id',
        value: request.group_id,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicRunGroupAction>(_request);
  }

  /**
 * Set caller-chosen metadata keys on this run group at any stage, including after completion. Each supplied value replaces its previous value in full. Omitted keys keep their values, and JSON null is stored as a value. Omitting metadata or sending an empty object returns the current metadata without changes.
Minimum key scope is **Read/Run**.
 * @param {TremiApi.RunGroupsMetadataPartialUpdateRequest} request
 * @param {RunGroupsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.RunMetadataPatch>} - 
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
 *     await client.runGroups.metadataPartialUpdate({
 *         group_id: "group_id",
 *         body: {}
 *     })
 */
  metadataPartialUpdate(
    request: TremiApi.RunGroupsMetadataPartialUpdateRequest,
    requestOptions?: RunGroupsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.RunMetadataPatch> {
    return HttpResponsePromise.fromPromise(this.__metadataPartialUpdate(request, requestOptions));
  }
  private async __metadataPartialUpdate(
    request: TremiApi.RunGroupsMetadataPartialUpdateRequest,
    requestOptions?: RunGroupsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.RunMetadataPatch>> {
    const resolvedConfig = this.getResolvedConfig(this.metadataPartialUpdateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = await (async () => {
      let _requestBuilder = new RequestBuilder()
        .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
        .setBaseUrl(resolvedBaseUrl)
        .setMethod('PATCH')
        .setPath('/api/public/v1/run-groups/{group_id}/metadata/')
        .setRequestSchema(patchedRunMetadataPatchRequest)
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
          schema: runMetadataPatchResponse,
          contentType: ContentType.Json,
          status: 200,
        })
        .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 415, 429])
        .addPathParam({
          key: 'group_id',
          value: request.group_id,
        });
      if (request.body !== undefined) {
        _requestBuilder = _requestBuilder
          .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
          .addBody(request.body);
      }
      return _requestBuilder.build();
    })();
    return this.client.callWithRawResponse<TremiApi.RunMetadataPatch>(_request);
  }

  /**
 * Pause remaining scheduled and active workflows.
Minimum key scope is **Read/Run**.
 * @param {TremiApi.RunGroupsPauseCreateRequest} request
 * @param {RunGroupsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicRunGroupAction>} - 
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
 *     await client.runGroups.pauseCreate({
 *         group_id: "group_id"
 *     })
 */
  pauseCreate(
    request: TremiApi.RunGroupsPauseCreateRequest,
    requestOptions?: RunGroupsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicRunGroupAction> {
    return HttpResponsePromise.fromPromise(this.__pauseCreate(request, requestOptions));
  }
  private async __pauseCreate(
    request: TremiApi.RunGroupsPauseCreateRequest,
    requestOptions?: RunGroupsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicRunGroupAction>> {
    const resolvedConfig = this.getResolvedConfig(this.pauseCreateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/run-groups/{group_id}/pause/')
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
        schema: publicRunGroupActionResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 406, 429])
      .addPathParam({
        key: 'group_id',
        value: request.group_id,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicRunGroupAction>(_request);
  }

  /**
 * Resume paused workflows while preserving their due times.
Minimum key scope is **Read/Run**.
 * @param {TremiApi.RunGroupsResumeCreateRequest} request
 * @param {RunGroupsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicRunGroupAction>} - 
 *
 * @throws {@link TremiApi.UnauthorizedError}
 * @throws {@link TremiApi.ForbiddenError}
 * @throws {@link TremiApi.NotFoundError}
 * @throws {@link TremiApi.NotAcceptableError}
 * @throws {@link TremiApi.ConflictError}
 * @throws {@link TremiApi.TooManyRequestsError}
 * @throws {@link errors.TremiApiError}
 * @throws {@link errors.TremiApiTimeoutError}
 *
 * @example
 *     await client.runGroups.resumeCreate({
 *         group_id: "group_id"
 *     })
 */
  resumeCreate(
    request: TremiApi.RunGroupsResumeCreateRequest,
    requestOptions?: RunGroupsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicRunGroupAction> {
    return HttpResponsePromise.fromPromise(this.__resumeCreate(request, requestOptions));
  }
  private async __resumeCreate(
    request: TremiApi.RunGroupsResumeCreateRequest,
    requestOptions?: RunGroupsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicRunGroupAction>> {
    const resolvedConfig = this.getResolvedConfig(this.resumeCreateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/run-groups/{group_id}/resume/')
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
        schema: publicRunGroupActionResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 406, 409, 429])
      .addPathParam({
        key: 'group_id',
        value: request.group_id,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicRunGroupAction>(_request);
  }

  /**
 * List accepted rows in batch order. Each entry maps the caller's row_id to a run_id. Use the run ID to retrieve current status, analysis or actions.
Minimum key scope is **Read**.
 * @param {TremiApi.RunGroupsRowsListRequest} request
 * @param {RunGroupsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PaginatedPublicRunGroupRowList>} - 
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
 *     await client.runGroups.rowsList({
 *         group_id: "group_id"
 *     })
 */
  rowsList(
    request: TremiApi.RunGroupsRowsListRequest,
    requestOptions?: RunGroupsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PaginatedPublicRunGroupRowList> {
    return HttpResponsePromise.fromPromise(this.__rowsList(request, requestOptions));
  }
  private async __rowsList(
    request: TremiApi.RunGroupsRowsListRequest,
    requestOptions?: RunGroupsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PaginatedPublicRunGroupRowList>> {
    const resolvedConfig = this.getResolvedConfig(this.rowsListConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/api/public/v1/run-groups/{group_id}/rows/')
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
        schema: paginatedPublicRunGroupRowListResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 406, 429])
      .addPathParam({
        key: 'group_id',
        value: request.group_id,
      })
      .addQueryParam({
        key: 'limit',
        value: request.limit,
      })
      .addQueryParam({
        key: 'offset',
        value: request.offset,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PaginatedPublicRunGroupRowList>(_request);
  }
}
