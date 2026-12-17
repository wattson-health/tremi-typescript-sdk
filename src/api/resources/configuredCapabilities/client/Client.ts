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
  PaginatedPublicConfiguredCapabilityList,
  paginatedPublicConfiguredCapabilityListResponse,
} from '../../../types/PaginatedPublicConfiguredCapabilityList';
import { ConfiguredCapabilitiesListBadRequestResponse } from '../types/ConfiguredCapabilitiesListBadRequestResponse';
import { ApiErrorDetail } from '../../../types/ApiErrorDetail';
import { ConfiguredCapabilitiesListForbiddenResponse } from '../types/ConfiguredCapabilitiesListForbiddenResponse';
import {
  ConfiguredCapabilitiesListRequest,
  ConfiguredCapabilitiesRetrieveRequest,
  PatchedPublicConfiguredCapabilityRequest,
  StrategyConfiguredCapabilityDeployRequest,
} from './requests';
import {
  PublicConfiguredCapabilityRequest,
  publicConfiguredCapabilityRequestRequest,
} from '../types/PublicConfiguredCapabilityRequest';
import {
  PublicConfiguredCapability,
  publicConfiguredCapabilityResponse,
} from '../../../types/PublicConfiguredCapability';
import { ConfiguredCapabilitiesCreateBadRequestResponse } from '../types/ConfiguredCapabilitiesCreateBadRequestResponse';
import { ConfiguredCapabilitiesCreateForbiddenResponse } from '../types/ConfiguredCapabilitiesCreateForbiddenResponse';
import {
  PublicConfiguredCapabilityDetail,
  publicConfiguredCapabilityDetailResponse,
} from '../../../types/PublicConfiguredCapabilityDetail';
import { ConfiguredCapabilitiesRetrieveBadRequestResponse } from '../types/ConfiguredCapabilitiesRetrieveBadRequestResponse';
import { ConfiguredCapabilitiesRetrieveForbiddenResponse } from '../types/ConfiguredCapabilitiesRetrieveForbiddenResponse';
import { patchedPublicConfiguredCapabilityRequestRequest } from '../types/PatchedPublicConfiguredCapabilityRequest';
import { ConfiguredCapabilitiesPartialUpdateBadRequestResponse } from '../types/ConfiguredCapabilitiesPartialUpdateBadRequestResponse';
import { ConfiguredCapabilitiesPartialUpdateForbiddenResponse } from '../types/ConfiguredCapabilitiesPartialUpdateForbiddenResponse';
import { strategyConfiguredCapabilityDeployRequestRequest } from '../types/StrategyConfiguredCapabilityDeployRequest';
import { ConfiguredCapabilitiesDeployCreateBadRequestResponse } from '../types/ConfiguredCapabilitiesDeployCreateBadRequestResponse';
import { ConfiguredCapabilitiesDeployCreateForbiddenResponse } from '../types/ConfiguredCapabilitiesDeployCreateForbiddenResponse';
import { StrategyConfiguredCapabilityDeploymentError } from '../../../types/StrategyConfiguredCapabilityDeploymentError';

export declare namespace ConfiguredCapabilitiesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for ConfiguredCapabilities operations.
 * Provides methods to interact with ConfiguredCapabilities-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ConfiguredCapabilitiesClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected retrieveConfig?: Partial<BaseClientOptions>;

  protected partialUpdateConfig?: Partial<BaseClientOptions>;

  protected deployCreateConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for partialUpdate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setPartialUpdateConfig(config: Partial<BaseClientOptions>): this {
    this.partialUpdateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for deployCreate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeployCreateConfig(config: Partial<BaseClientOptions>): this {
    this.deployCreateConfig = config;
    return this;
  }

  /**
 * List reusable actions and triggers configured for this organization.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.ConfiguredCapabilitiesListRequest} request
 * @param {ConfiguredCapabilitiesClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PaginatedPublicConfiguredCapabilityList>} - 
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
 *     await client.configuredCapabilities.list()
 */
  list(
    request: TremiApi.ConfiguredCapabilitiesListRequest = {},
    requestOptions?: ConfiguredCapabilitiesClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PaginatedPublicConfiguredCapabilityList> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: TremiApi.ConfiguredCapabilitiesListRequest = {},
    requestOptions?: ConfiguredCapabilitiesClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PaginatedPublicConfiguredCapabilityList>> {
    const resolvedConfig = this.getResolvedConfig(this.listConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/api/public/v1/configured-capabilities/')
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
        schema: paginatedPublicConfiguredCapabilityListResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 429])
      .addQueryParam({
        key: 'app_key',
        value: request.app_key,
      })
      .addQueryParam({
        key: 'component_key',
        value: request.component_key,
      })
      .addQueryParam({
        key: 'connection',
        value: request.connection,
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
        key: 'kind',
        value: request.kind,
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
      .addQueryParam({
        key: 'strategy',
        value: request.strategy,
      })
      .addQueryParam({
        key: 'strategy_run',
        value: request.strategy_run,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PaginatedPublicConfiguredCapabilityList>(
      _request,
    );
  }

  /**
 * Save a new draft using the selected provider component, version, connection and property values. Deploy it when the settings are ready to be used by an automation.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.PublicConfiguredCapabilityRequest} request
 * @param {ConfiguredCapabilitiesClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicConfiguredCapability>} - 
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
 *     await client.configuredCapabilities.create({
 *         connection: "connection",
 *         name: "name",
 *         kind: "event",
 *         app_key: "app_key",
 *         app_name: "app_name",
 *         component_key: "component_key",
 *         component_name: "component_name",
 *         component_version: "component_version"
 *     })
 */
  create(
    request: TremiApi.PublicConfiguredCapabilityRequest,
    requestOptions?: ConfiguredCapabilitiesClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicConfiguredCapability> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: TremiApi.PublicConfiguredCapabilityRequest,
    requestOptions?: ConfiguredCapabilitiesClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicConfiguredCapability>> {
    const resolvedConfig = this.getResolvedConfig(this.createConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/configured-capabilities/')
      .setRequestSchema(publicConfiguredCapabilityRequestRequest)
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
        schema: publicConfiguredCapabilityResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 415, 429])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicConfiguredCapability>(_request);
  }

  /**
 * Read a saved component selection. Request include_input_contract to discover the exact input fields, including dynamic fields for the saved account and configured selectors. Use the returned keys as mapping destinations and match each field's value type.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.ConfiguredCapabilitiesRetrieveRequest} request
 * @param {ConfiguredCapabilitiesClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicConfiguredCapabilityDetail>} - 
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
 *     await client.configuredCapabilities.retrieve({
 *         configured_capability_id: "configured_capability_id"
 *     })
 */
  retrieve(
    request: TremiApi.ConfiguredCapabilitiesRetrieveRequest,
    requestOptions?: ConfiguredCapabilitiesClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicConfiguredCapabilityDetail> {
    return HttpResponsePromise.fromPromise(this.__retrieve(request, requestOptions));
  }
  private async __retrieve(
    request: TremiApi.ConfiguredCapabilitiesRetrieveRequest,
    requestOptions?: ConfiguredCapabilitiesClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicConfiguredCapabilityDetail>> {
    const resolvedConfig = this.getResolvedConfig(this.retrieveConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/api/public/v1/configured-capabilities/{configured_capability_id}/')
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
        schema: publicConfiguredCapabilityDetailResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 429, 503])
      .addPathParam({
        key: 'configured_capability_id',
        value: request.configured_capability_id,
      })
      .addQueryParam({
        key: 'include_input_contract',
        value: request.include_input_contract,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicConfiguredCapabilityDetail>(_request);
  }

  /**
 * Save changes to this configured action or trigger's draft settings.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.PatchedPublicConfiguredCapabilityRequest} request
 * @param {ConfiguredCapabilitiesClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicConfiguredCapability>} - 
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
 *     await client.configuredCapabilities.partialUpdate({
 *         configured_capability_id: "configured_capability_id"
 *     })
 */
  partialUpdate(
    request: TremiApi.PatchedPublicConfiguredCapabilityRequest,
    requestOptions?: ConfiguredCapabilitiesClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicConfiguredCapability> {
    return HttpResponsePromise.fromPromise(this.__partialUpdate(request, requestOptions));
  }
  private async __partialUpdate(
    request: TremiApi.PatchedPublicConfiguredCapabilityRequest,
    requestOptions?: ConfiguredCapabilitiesClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicConfiguredCapability>> {
    const resolvedConfig = this.getResolvedConfig(this.partialUpdateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('PATCH')
      .setPath('/api/public/v1/configured-capabilities/{configured_capability_id}/')
      .setRequestSchema(patchedPublicConfiguredCapabilityRequestRequest)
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
        schema: publicConfiguredCapabilityResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 415, 429])
      .addPathParam({
        key: 'configured_capability_id',
        value: request.configured_capability_id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        connection: request.connection,
        name: request.name,
        description: request.description,
        kind: request.kind,
        app_key: request.app_key,
        app_name: request.app_name,
        component_key: request.component_key,
        component_name: request.component_name,
        component_version: request.component_version,
        configured_properties: request.configured_properties,
        configured_property_labels: request.configured_property_labels,
        configuration_state_id: request.configuration_state_id,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicConfiguredCapability>(_request);
  }

  /**
 * Activate only the dependency version the user confirmed.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.StrategyConfiguredCapabilityDeployRequest} request
 * @param {ConfiguredCapabilitiesClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicConfiguredCapability>} - 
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
 *     await client.configuredCapabilities.deployCreate({
 *         configured_capability_id: "configured_capability_id"
 *     })
 */
  deployCreate(
    request: TremiApi.StrategyConfiguredCapabilityDeployRequest,
    requestOptions?: ConfiguredCapabilitiesClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicConfiguredCapability> {
    return HttpResponsePromise.fromPromise(this.__deployCreate(request, requestOptions));
  }
  private async __deployCreate(
    request: TremiApi.StrategyConfiguredCapabilityDeployRequest,
    requestOptions?: ConfiguredCapabilitiesClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicConfiguredCapability>> {
    const resolvedConfig = this.getResolvedConfig(this.deployCreateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/configured-capabilities/{configured_capability_id}/deploy/')
      .setRequestSchema(strategyConfiguredCapabilityDeployRequestRequest)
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
        schema: publicConfiguredCapabilityResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 415, 429, 503])
      .addPathParam({
        key: 'configured_capability_id',
        value: request.configured_capability_id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ expected_version: request.expected_version })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicConfiguredCapability>(_request);
  }
}
