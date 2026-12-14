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
  PublicActionExecution,
  publicActionExecutionResponse,
} from '../../../types/PublicActionExecution';
import { ApiErrorDetail } from '../../../types/ApiErrorDetail';
import { PublicApiSuspensionError } from '../../../types/PublicApiSuspensionError';
import {
  ActionSkipRequest,
  ActionsRerunCreateRequest,
  ActionsRetrieveRequest,
  ActionsSkipRetrieveRequest,
  StrategyActionExecutionResumeRequest,
} from './requests';
import { actionsRerunCreateRequestRequest } from '../types/ActionsRerunCreateRequest';
import { ActionsRerunCreateBadRequestResponse } from '../types/ActionsRerunCreateBadRequestResponse';
import { ActionsRerunCreateForbiddenResponse } from '../types/ActionsRerunCreateForbiddenResponse';
import { ActionsRerunCreateServiceUnavailableResponse } from '../types/ActionsRerunCreateServiceUnavailableResponse';
import { strategyActionExecutionResumeRequestRequest } from '../types/StrategyActionExecutionResumeRequest';
import { ActionsResumeCreateBadRequestResponse } from '../types/ActionsResumeCreateBadRequestResponse';
import { ActionsResumeCreateForbiddenResponse } from '../types/ActionsResumeCreateForbiddenResponse';
import {
  PublicActionSkipContext,
  publicActionSkipContextResponse,
} from '../../../types/PublicActionSkipContext';
import { actionSkipRequestRequest } from '../types/ActionSkipRequest';
import { ActionReplacementError } from '../../../types/ActionReplacementError';
import { ActionsSkipCreateForbiddenResponse } from '../types/ActionsSkipCreateForbiddenResponse';

export declare namespace ActionsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Actions operations.
 * Provides methods to interact with Actions-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ActionsClient extends BaseService {
  protected retrieveConfig?: Partial<BaseClientOptions>;

  protected rerunCreateConfig?: Partial<BaseClientOptions>;

  protected resumeCreateConfig?: Partial<BaseClientOptions>;

  protected skipRetrieveConfig?: Partial<BaseClientOptions>;

  protected skipCreateConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for rerunCreate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRerunCreateConfig(config: Partial<BaseClientOptions>): this {
    this.rerunCreateConfig = config;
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
   * Sets method-level configuration for skipRetrieve.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSkipRetrieveConfig(config: Partial<BaseClientOptions>): this {
    this.skipRetrieveConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for skipCreate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSkipCreateConfig(config: Partial<BaseClientOptions>): this {
    this.skipCreateConfig = config;
    return this;
  }

  /**
 * Retrieve one redacted manual or completion-action execution.
Minimum key scope is **Read**.
 * @param {TremiApi.ActionsRetrieveRequest} request
 * @param {ActionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicActionExecution>} - 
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
 *     await client.actions.retrieve({
 *         action_id: "action_id"
 *     })
 */
  retrieve(
    request: TremiApi.ActionsRetrieveRequest,
    requestOptions?: ActionsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicActionExecution> {
    return HttpResponsePromise.fromPromise(this.__retrieve(request, requestOptions));
  }
  private async __retrieve(
    request: TremiApi.ActionsRetrieveRequest,
    requestOptions?: ActionsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicActionExecution>> {
    const resolvedConfig = this.getResolvedConfig(this.retrieveConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/api/public/v1/actions/{action_id}/')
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
        schema: publicActionExecutionResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 406, 429])
      .addPathParam({
        key: 'action_id',
        value: request.action_id,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicActionExecution>(_request);
  }

  /**
 * Deliberately replay one eligible action with no body or an empty object. Each accepted replay can repeat the external effect.
Minimum key scope is **Read/Run**.
 * @param {TremiApi.ActionsRerunCreateRequest} request
 * @param {ActionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicActionExecution>} - The newly created replay.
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
 *     await client.actions.rerunCreate({
 *         action_id: "action_id"
 *     })
 */
  rerunCreate(
    request: TremiApi.ActionsRerunCreateRequest,
    requestOptions?: ActionsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicActionExecution> {
    return HttpResponsePromise.fromPromise(this.__rerunCreate(request, requestOptions));
  }
  private async __rerunCreate(
    request: TremiApi.ActionsRerunCreateRequest,
    requestOptions?: ActionsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicActionExecution>> {
    const resolvedConfig = this.getResolvedConfig(this.rerunCreateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/actions/{action_id}/rerun/')
      .setRequestSchema(actionsRerunCreateRequestRequest)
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
        schema: publicActionExecutionResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 415, 429, 503])
      .addPathParam({
        key: 'action_id',
        value: request.action_id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({})
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicActionExecution>(_request);
  }

  /**
 * After organization reinstatement, continue the original action using its saved request and schedule. Send its exact suspension pause timestamp. Repeating the same request returns the original execution. A separate credit hold continues to apply.
Minimum key scope is **Read/Run**.
 * @param {TremiApi.StrategyActionExecutionResumeRequest} request
 * @param {ActionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicActionExecution>} - The existing execution after resume.
 *
 * @throws {@link TremiApi.BadRequestError}
 * @throws {@link TremiApi.UnauthorizedError}
 * @throws {@link TremiApi.ForbiddenError}
 * @throws {@link TremiApi.NotFoundError}
 * @throws {@link TremiApi.NotAcceptableError}
 * @throws {@link TremiApi.ConflictError}
 * @throws {@link TremiApi.UnsupportedMediaTypeError}
 * @throws {@link TremiApi.TooManyRequestsError}
 * @throws {@link errors.TremiApiError}
 * @throws {@link errors.TremiApiTimeoutError}
 *
 * @example
 *     await client.actions.resumeCreate({
 *         action_id: "action_id",
 *         suspension_paused_at: "suspension_paused_at"
 *     })
 */
  resumeCreate(
    request: TremiApi.StrategyActionExecutionResumeRequest,
    requestOptions?: ActionsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicActionExecution> {
    return HttpResponsePromise.fromPromise(this.__resumeCreate(request, requestOptions));
  }
  private async __resumeCreate(
    request: TremiApi.StrategyActionExecutionResumeRequest,
    requestOptions?: ActionsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicActionExecution>> {
    const resolvedConfig = this.getResolvedConfig(this.resumeCreateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/actions/{action_id}/resume/')
      .setRequestSchema(strategyActionExecutionResumeRequestRequest)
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
        schema: publicActionExecutionResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 409, 415, 429])
      .addPathParam({
        key: 'action_id',
        value: request.action_id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ suspension_paused_at: request.suspension_paused_at })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicActionExecution>(_request);
  }

  /**
 * Describe frozen dependent paths without contacting any external provider.
Minimum key scope is **Read**.
 * @param {TremiApi.ActionsSkipRetrieveRequest} request
 * @param {ActionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicActionSkipContext>} - 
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
 *     await client.actions.skipRetrieve({
 *         action_id: "action_id"
 *     })
 */
  skipRetrieve(
    request: TremiApi.ActionsSkipRetrieveRequest,
    requestOptions?: ActionsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicActionSkipContext> {
    return HttpResponsePromise.fromPromise(this.__skipRetrieve(request, requestOptions));
  }
  private async __skipRetrieve(
    request: TremiApi.ActionsSkipRetrieveRequest,
    requestOptions?: ActionsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicActionSkipContext>> {
    const resolvedConfig = this.getResolvedConfig(this.skipRetrieveConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/api/public/v1/actions/{action_id}/skip/')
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
        schema: publicActionSkipContextResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 406, 429])
      .addPathParam({
        key: 'action_id',
        value: request.action_id,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicActionSkipContext>(_request);
  }

  /**
 * Skip and continue only the eligible original chain, never independent work.
Minimum key scope is **Read/Run**.
 * @param {TremiApi.ActionSkipRequest} request
 * @param {ActionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicActionExecution>} - 
 *
 * @throws {@link TremiApi.BadRequestError}
 * @throws {@link TremiApi.UnauthorizedError}
 * @throws {@link TremiApi.ForbiddenError}
 * @throws {@link TremiApi.NotFoundError}
 * @throws {@link TremiApi.NotAcceptableError}
 * @throws {@link TremiApi.ConflictError}
 * @throws {@link TremiApi.UnsupportedMediaTypeError}
 * @throws {@link TremiApi.TooManyRequestsError}
 * @throws {@link errors.TremiApiError}
 * @throws {@link errors.TremiApiTimeoutError}
 *
 * @example
 *     await client.actions.skipCreate({
 *         action_id: "action_id",
 *         analysis_revision: 1,
 *         acknowledgment_revision: 1,
 *         observed_action_version: "observed_action_version"
 *     })
 */
  skipCreate(
    request: TremiApi.ActionSkipRequest,
    requestOptions?: ActionsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicActionExecution> {
    return HttpResponsePromise.fromPromise(this.__skipCreate(request, requestOptions));
  }
  private async __skipCreate(
    request: TremiApi.ActionSkipRequest,
    requestOptions?: ActionsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicActionExecution>> {
    const resolvedConfig = this.getResolvedConfig(this.skipCreateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/actions/{action_id}/skip/')
      .setRequestSchema(actionSkipRequestRequest)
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
        schema: publicActionExecutionResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 409, 415, 429])
      .addPathParam({
        key: 'action_id',
        value: request.action_id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        analysis_revision: request.analysis_revision,
        acknowledgment_revision: request.acknowledgment_revision,
        observed_action_version: request.observed_action_version,
        replacement_result: request.replacement_result,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicActionExecution>(_request);
  }
}
