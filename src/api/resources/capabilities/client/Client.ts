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
  StrategyCapabilityAppListProjection,
  strategyCapabilityAppListProjectionResponse,
} from '../../../types/StrategyCapabilityAppListProjection';
import { CapabilitiesAppsRetrieveBadRequestResponse } from '../types/CapabilitiesAppsRetrieveBadRequestResponse';
import { ApiErrorDetail } from '../../../types/ApiErrorDetail';
import { CapabilitiesAppsRetrieveForbiddenResponse } from '../types/CapabilitiesAppsRetrieveForbiddenResponse';
import {
  CapabilitiesAppsRetrieveRequest,
  CapabilitiesComponentsConfigurationBundleRetrieveRequest,
  CapabilitiesComponentsConfigurationRetrieveRequest,
  CapabilitiesComponentsPropertiesOptionsRetrieveRequest,
  CapabilitiesComponentsRetrieveRequest,
} from './requests';
import {
  StrategyCapabilityListProjection,
  strategyCapabilityListProjectionResponse,
} from '../../../types/StrategyCapabilityListProjection';
import { CapabilitiesComponentsRetrieveBadRequestResponse } from '../types/CapabilitiesComponentsRetrieveBadRequestResponse';
import { CapabilitiesComponentsRetrieveForbiddenResponse } from '../types/CapabilitiesComponentsRetrieveForbiddenResponse';
import {
  StrategyCapabilityPropertyListProjection,
  strategyCapabilityPropertyListProjectionResponse,
} from '../../../types/StrategyCapabilityPropertyListProjection';
import { CapabilitiesComponentsConfigurationRetrieveBadRequestResponse } from '../types/CapabilitiesComponentsConfigurationRetrieveBadRequestResponse';
import { CapabilitiesComponentsConfigurationRetrieveForbiddenResponse } from '../types/CapabilitiesComponentsConfigurationRetrieveForbiddenResponse';
import {
  StrategyCapabilityConfigurationBundleProjection,
  strategyCapabilityConfigurationBundleProjectionResponse,
} from '../../../types/StrategyCapabilityConfigurationBundleProjection';
import { CapabilitiesComponentsConfigurationBundleRetrieveBadRequestResponse } from '../types/CapabilitiesComponentsConfigurationBundleRetrieveBadRequestResponse';
import { CapabilitiesComponentsConfigurationBundleRetrieveForbiddenResponse } from '../types/CapabilitiesComponentsConfigurationBundleRetrieveForbiddenResponse';
import {
  StrategyCapabilityOptionListProjection,
  strategyCapabilityOptionListProjectionResponse,
} from '../../../types/StrategyCapabilityOptionListProjection';
import { CapabilitiesComponentsPropertiesOptionsRetrieveBadRequestResponse } from '../types/CapabilitiesComponentsPropertiesOptionsRetrieveBadRequestResponse';
import { CapabilitiesComponentsPropertiesOptionsRetrieveForbiddenResponse } from '../types/CapabilitiesComponentsPropertiesOptionsRetrieveForbiddenResponse';
import {
  StrategyCapabilityProviderListProjection,
  strategyCapabilityProviderListProjectionResponse,
} from '../../../types/StrategyCapabilityProviderListProjection';
import { CapabilitiesProvidersRetrieveForbiddenResponse } from '../types/CapabilitiesProvidersRetrieveForbiddenResponse';

export declare namespace CapabilitiesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Capabilities operations.
 * Provides methods to interact with Capabilities-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class CapabilitiesClient extends BaseService {
  protected appsRetrieveConfig?: Partial<BaseClientOptions>;

  protected componentsRetrieveConfig?: Partial<BaseClientOptions>;

  protected componentsConfigurationRetrieveConfig?: Partial<BaseClientOptions>;

  protected componentsConfigurationBundleRetrieveConfig?: Partial<BaseClientOptions>;

  protected componentsPropertiesOptionsRetrieveConfig?: Partial<BaseClientOptions>;

  protected providersRetrieveConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for appsRetrieve.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setAppsRetrieveConfig(config: Partial<BaseClientOptions>): this {
    this.appsRetrieveConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for componentsRetrieve.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setComponentsRetrieveConfig(config: Partial<BaseClientOptions>): this {
    this.componentsRetrieveConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for componentsConfigurationRetrieve.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setComponentsConfigurationRetrieveConfig(config: Partial<BaseClientOptions>): this {
    this.componentsConfigurationRetrieveConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for componentsConfigurationBundleRetrieve.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setComponentsConfigurationBundleRetrieveConfig(
    config: Partial<BaseClientOptions>,
  ): this {
    this.componentsConfigurationBundleRetrieveConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for componentsPropertiesOptionsRetrieve.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setComponentsPropertiesOptionsRetrieveConfig(config: Partial<BaseClientOptions>): this {
    this.componentsPropertiesOptionsRetrieveConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for providersRetrieve.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setProvidersRetrieveConfig(config: Partial<BaseClientOptions>): this {
    this.providersRetrieveConfig = config;
    return this;
  }

  /**
 * Return one bounded provider application page.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.CapabilitiesAppsRetrieveRequest} request
 * @param {CapabilitiesClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.StrategyCapabilityAppListProjection>} - 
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
 *     await client.capabilities.appsRetrieve({
 *         provider: "provider"
 *     })
 */
  appsRetrieve(
    request: TremiApi.CapabilitiesAppsRetrieveRequest,
    requestOptions?: CapabilitiesClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.StrategyCapabilityAppListProjection> {
    return HttpResponsePromise.fromPromise(this.__appsRetrieve(request, requestOptions));
  }
  private async __appsRetrieve(
    request: TremiApi.CapabilitiesAppsRetrieveRequest,
    requestOptions?: CapabilitiesClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.StrategyCapabilityAppListProjection>> {
    const resolvedConfig = this.getResolvedConfig(this.appsRetrieveConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/api/public/v1/capabilities/apps/')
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
        schema: strategyCapabilityAppListProjectionResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 429, 503])
      .addQueryParam({
        key: 'connection',
        value: request.connection,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .addQueryParam({
        key: 'limit',
        value: request.limit,
      })
      .addQueryParam({
        key: 'provider',
        value: request.provider,
      })
      .addQueryParam({
        key: 'search',
        value: request.search,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.StrategyCapabilityAppListProjection>(_request);
  }

  /**
 * Return component choices filtered by direction and application.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.CapabilitiesComponentsRetrieveRequest} request
 * @param {CapabilitiesClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.StrategyCapabilityListProjection>} - 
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
 *     await client.capabilities.componentsRetrieve({
 *         kind: "event",
 *         provider: "provider"
 *     })
 */
  componentsRetrieve(
    request: TremiApi.CapabilitiesComponentsRetrieveRequest,
    requestOptions?: CapabilitiesClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.StrategyCapabilityListProjection> {
    return HttpResponsePromise.fromPromise(this.__componentsRetrieve(request, requestOptions));
  }
  private async __componentsRetrieve(
    request: TremiApi.CapabilitiesComponentsRetrieveRequest,
    requestOptions?: CapabilitiesClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.StrategyCapabilityListProjection>> {
    const resolvedConfig = this.getResolvedConfig(this.componentsRetrieveConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/api/public/v1/capabilities/components/')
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
        schema: strategyCapabilityListProjectionResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 429, 503])
      .addQueryParam({
        key: 'app_key',
        value: request.app_key,
      })
      .addQueryParam({
        key: 'connection',
        value: request.connection,
      })
      .addQueryParam({
        key: 'kind',
        value: request.kind,
      })
      .addQueryParam({
        key: 'provider',
        value: request.provider,
      })
      .addQueryParam({
        key: 'search',
        value: request.search,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.StrategyCapabilityListProjection>(_request);
  }

  /**
 * Return property metadata used to build the component form.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.CapabilitiesComponentsConfigurationRetrieveRequest} request
 * @param {CapabilitiesClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.StrategyCapabilityPropertyListProjection>} - 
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
 *     await client.capabilities.componentsConfigurationRetrieve({
 *         component_key: "component_key",
 *         provider: "provider",
 *         version: "version"
 *     })
 */
  componentsConfigurationRetrieve(
    request: TremiApi.CapabilitiesComponentsConfigurationRetrieveRequest,
    requestOptions?: CapabilitiesClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.StrategyCapabilityPropertyListProjection> {
    return HttpResponsePromise.fromPromise(
      this.__componentsConfigurationRetrieve(request, requestOptions),
    );
  }
  private async __componentsConfigurationRetrieve(
    request: TremiApi.CapabilitiesComponentsConfigurationRetrieveRequest,
    requestOptions?: CapabilitiesClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.StrategyCapabilityPropertyListProjection>> {
    const resolvedConfig = this.getResolvedConfig(
      this.componentsConfigurationRetrieveConfig,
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
      .setPath('/api/public/v1/capabilities/components/{component_key}/configuration/')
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
        schema: strategyCapabilityPropertyListProjectionResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 429, 503])
      .addPathParam({
        key: 'component_key',
        value: request.component_key,
      })
      .addQueryParam({
        key: 'connection',
        value: request.connection,
      })
      .addQueryParam({
        key: 'provider',
        value: request.provider,
      })
      .addQueryParam({
        key: 'version',
        value: request.version,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.StrategyCapabilityPropertyListProjection>(
      _request,
    );
  }

  /**
 * Build one read-only component configuration response.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.CapabilitiesComponentsConfigurationBundleRetrieveRequest} request
 * @param {CapabilitiesClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.StrategyCapabilityConfigurationBundleProjection>} - 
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
 *     await client.capabilities.componentsConfigurationBundleRetrieve({
 *         component_key: "component_key",
 *         connection: "connection",
 *         provider: "provider",
 *         version: "version"
 *     })
 */
  componentsConfigurationBundleRetrieve(
    request: TremiApi.CapabilitiesComponentsConfigurationBundleRetrieveRequest,
    requestOptions?: CapabilitiesClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.StrategyCapabilityConfigurationBundleProjection> {
    return HttpResponsePromise.fromPromise(
      this.__componentsConfigurationBundleRetrieve(request, requestOptions),
    );
  }
  private async __componentsConfigurationBundleRetrieve(
    request: TremiApi.CapabilitiesComponentsConfigurationBundleRetrieveRequest,
    requestOptions?: CapabilitiesClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.StrategyCapabilityConfigurationBundleProjection>> {
    const resolvedConfig = this.getResolvedConfig(
      this.componentsConfigurationBundleRetrieveConfig,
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
      .setPath('/api/public/v1/capabilities/components/{component_key}/configuration-bundle/')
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
        schema: strategyCapabilityConfigurationBundleProjectionResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 429, 503])
      .addPathParam({
        key: 'component_key',
        value: request.component_key,
      })
      .addQueryParam({
        key: 'configuration_state_id',
        value: request.configuration_state_id,
      })
      .addQueryParam({
        key: 'configured_properties',
        value: request.configured_properties,
      })
      .addQueryParam({
        key: 'connection',
        value: request.connection,
      })
      .addQueryParam({
        key: 'provider',
        value: request.provider,
      })
      .addQueryParam({
        key: 'version',
        value: request.version,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.StrategyCapabilityConfigurationBundleProjection>(
      _request,
    );
  }

  /**
 * Return property choices using current upstream property selections.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.CapabilitiesComponentsPropertiesOptionsRetrieveRequest} request
 * @param {CapabilitiesClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.StrategyCapabilityOptionListProjection>} - 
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
 *     await client.capabilities.componentsPropertiesOptionsRetrieve({
 *         component_key: "component_key",
 *         property_key: "property_key",
 *         provider: "provider",
 *         version: "version"
 *     })
 */
  componentsPropertiesOptionsRetrieve(
    request: TremiApi.CapabilitiesComponentsPropertiesOptionsRetrieveRequest,
    requestOptions?: CapabilitiesClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.StrategyCapabilityOptionListProjection> {
    return HttpResponsePromise.fromPromise(
      this.__componentsPropertiesOptionsRetrieve(request, requestOptions),
    );
  }
  private async __componentsPropertiesOptionsRetrieve(
    request: TremiApi.CapabilitiesComponentsPropertiesOptionsRetrieveRequest,
    requestOptions?: CapabilitiesClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.StrategyCapabilityOptionListProjection>> {
    const resolvedConfig = this.getResolvedConfig(
      this.componentsPropertiesOptionsRetrieveConfig,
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
      .setPath(
        '/api/public/v1/capabilities/components/{component_key}/properties/{property_key}/options/',
      )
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
        schema: strategyCapabilityOptionListProjectionResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 429, 503])
      .addPathParam({
        key: 'component_key',
        value: request.component_key,
      })
      .addPathParam({
        key: 'property_key',
        value: request.property_key,
      })
      .addQueryParam({
        key: 'configuration_state_id',
        value: request.configuration_state_id,
      })
      .addQueryParam({
        key: 'configured_properties',
        value: request.configured_properties,
      })
      .addQueryParam({
        key: 'connection',
        value: request.connection,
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
        key: 'version',
        value: request.version,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.StrategyCapabilityOptionListProjection>(
      _request,
    );
  }

  /**
 * Return safe provider metadata without requiring a provider account.
Minimum key scope is **Read/Run/Create**.
 * @param {CapabilitiesClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.StrategyCapabilityProviderListProjection>} - 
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
 *     await client.capabilities.providersRetrieve()
 */
  providersRetrieve(
    requestOptions?: CapabilitiesClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.StrategyCapabilityProviderListProjection> {
    return HttpResponsePromise.fromPromise(this.__providersRetrieve(requestOptions));
  }
  private async __providersRetrieve(
    requestOptions?: CapabilitiesClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.StrategyCapabilityProviderListProjection>> {
    const resolvedConfig = this.getResolvedConfig(this.providersRetrieveConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/api/public/v1/capabilities/providers/')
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
        schema: strategyCapabilityProviderListProjectionResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 406, 429])
      .build();
    return this.client.callWithRawResponse<TremiApi.StrategyCapabilityProviderListProjection>(
      _request,
    );
  }
}
