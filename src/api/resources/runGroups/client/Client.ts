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
import {
  RunGroupsCancelCreateRequest,
  RunGroupsListRequest,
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
 * List paginated Strategy import groups.
Minimum key scope is **Read**.
 * @param {TremiApi.RunGroupsListRequest} request
 * @param {RunGroupsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PaginatedPublicRunGroupList>} - 
 *
 * @throws {@link TremiApi.BadRequestError}
 * @throws {@link TremiApi.UnauthorizedError}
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
      .setDeclaredErrorStatuses([400, 401, 404, 406, 429])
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
        style: SerializationStyle.DEEP_OBJECT,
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
 * Retrieve one group's summary; members use the existing workflows API.
Minimum key scope is **Read**.
 * @param {TremiApi.RunGroupsRetrieveRequest} request
 * @param {RunGroupsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicRunGroup>} - 
 *
 * @throws {@link TremiApi.UnauthorizedError}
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
      .setDeclaredErrorStatuses([401, 404, 406, 429])
      .addPathParam({
        key: 'group_id',
        value: request.group_id,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicRunGroup>(_request);
  }

  /**
 * Cancel remaining workflows through their owning producer.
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
      .setDeclaredErrorStatuses([401, 403, 404, 406, 429])
      .addPathParam({
        key: 'group_id',
        value: request.group_id,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicRunGroupAction>(_request);
  }

  /**
 * Use each returned run ID to retrieve its current status, analysis, or actions.
Minimum key scope is **Read**.
 * @param {TremiApi.RunGroupsRowsListRequest} request
 * @param {RunGroupsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PaginatedPublicRunGroupRowList>} - 
 *
 * @throws {@link TremiApi.UnauthorizedError}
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
      .setDeclaredErrorStatuses([401, 404, 406, 429])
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
