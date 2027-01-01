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
import { AiCancellation, aiCancellationResponse } from '../../../types/AiCancellation';
import { ApiErrorDetail } from '../../../types/ApiErrorDetail';
import { AiCancelForbiddenResponse } from '../types/AiCancelForbiddenResponse';
import { AiCancelNotFoundResponse } from '../types/AiCancelNotFoundResponse';
import { AiFailure } from '../../../types/AiFailure';
import { AiCancelRequest } from './requests';
import {
  ActionDesignOperationRequest,
  actionDesignOperationRequestRequest,
} from '../types/ActionDesignOperationRequest';
import {
  ActionDesignOperationResponse,
  actionDesignOperationResponseResponse,
} from '../../../types/ActionDesignOperationResponse';
import { AiOperationActionDesignForbiddenResponse } from '../types/AiOperationActionDesignForbiddenResponse';
import { AiOperationActionDesignNotFoundResponse } from '../types/AiOperationActionDesignNotFoundResponse';
import {
  AnalysisOperationRequest,
  analysisOperationRequestRequest,
} from '../types/AnalysisOperationRequest';
import {
  AnalysisOperationResponse,
  analysisOperationResponseResponse,
} from '../../../types/AnalysisOperationResponse';
import { AiOperationAnalysisForbiddenResponse } from '../types/AiOperationAnalysisForbiddenResponse';
import { AiOperationAnalysisNotFoundResponse } from '../types/AiOperationAnalysisNotFoundResponse';
import {
  AuthorOperationRequest,
  authorOperationRequestRequest,
} from '../types/AuthorOperationRequest';
import {
  AuthorOperationResponse,
  authorOperationResponseResponse,
} from '../../../types/AuthorOperationResponse';
import { AiOperationAuthorForbiddenResponse } from '../types/AiOperationAuthorForbiddenResponse';
import { AiOperationAuthorNotFoundResponse } from '../types/AiOperationAuthorNotFoundResponse';
import {
  CommunicationDesignOperationRequest,
  communicationDesignOperationRequestRequest,
} from '../types/CommunicationDesignOperationRequest';
import {
  CommunicationDesignOperationResponse,
  communicationDesignOperationResponseResponse,
} from '../../../types/CommunicationDesignOperationResponse';
import { AiOperationCommunicationDesignForbiddenResponse } from '../types/AiOperationCommunicationDesignForbiddenResponse';
import { AiOperationCommunicationDesignNotFoundResponse } from '../types/AiOperationCommunicationDesignNotFoundResponse';
import {
  OperationConfiguration,
  operationConfigurationResponse,
} from '../../../types/OperationConfiguration';
import { PublicApiSuspensionError } from '../../../types/PublicApiSuspensionError';
import {
  DiscoverOperationRequest,
  discoverOperationRequestRequest,
} from '../types/DiscoverOperationRequest';
import {
  DiscoverOperationSuccess,
  discoverOperationSuccessResponse,
} from '../../../types/DiscoverOperationSuccess';
import { AiOperationDiscoverForbiddenResponse } from '../types/AiOperationDiscoverForbiddenResponse';
import { AiOperationDiscoverNotFoundResponse } from '../types/AiOperationDiscoverNotFoundResponse';
import {
  DiscoverRecordsOperationRequest,
  discoverRecordsOperationRequestRequest,
} from '../types/DiscoverRecordsOperationRequest';
import {
  DiscoverRecordsOperationSuccess,
  discoverRecordsOperationSuccessResponse,
} from '../../../types/DiscoverRecordsOperationSuccess';
import { AiOperationDiscoverRecordsForbiddenResponse } from '../types/AiOperationDiscoverRecordsForbiddenResponse';
import { AiOperationDiscoverRecordsNotFoundResponse } from '../types/AiOperationDiscoverRecordsNotFoundResponse';
import {
  FindingsOperationRequest,
  findingsOperationRequestRequest,
} from '../types/FindingsOperationRequest';
import {
  FindingsOperationSuccess,
  findingsOperationSuccessResponse,
} from '../../../types/FindingsOperationSuccess';
import { AiOperationFindingsForbiddenResponse } from '../types/AiOperationFindingsForbiddenResponse';
import { AiOperationFindingsNotFoundResponse } from '../types/AiOperationFindingsNotFoundResponse';
import {
  MatchOperationRequest,
  matchOperationRequestRequest,
} from '../types/MatchOperationRequest';
import {
  MatchOperationSuccess,
  matchOperationSuccessResponse,
} from '../../../types/MatchOperationSuccess';
import { AiOperationMatchForbiddenResponse } from '../types/AiOperationMatchForbiddenResponse';
import { AiOperationMatchNotFoundResponse } from '../types/AiOperationMatchNotFoundResponse';
import {
  OutputMappingsOperationRequest,
  outputMappingsOperationRequestRequest,
} from '../types/OutputMappingsOperationRequest';
import {
  OutputMappingsOperationSuccess,
  outputMappingsOperationSuccessResponse,
} from '../../../types/OutputMappingsOperationSuccess';
import { AiOperationOutputMappingsForbiddenResponse } from '../types/AiOperationOutputMappingsForbiddenResponse';
import { AiOperationOutputMappingsNotFoundResponse } from '../types/AiOperationOutputMappingsNotFoundResponse';
import {
  PopulateOperationRequest,
  populateOperationRequestRequest,
} from '../types/PopulateOperationRequest';
import {
  PopulateOperationSuccess,
  populateOperationSuccessResponse,
} from '../../../types/PopulateOperationSuccess';
import { AiOperationPopulateForbiddenResponse } from '../types/AiOperationPopulateForbiddenResponse';
import { AiOperationPopulateNotFoundResponse } from '../types/AiOperationPopulateNotFoundResponse';
import {
  PrepareOperationRequest,
  prepareOperationRequestRequest,
} from '../types/PrepareOperationRequest';
import {
  PrepareOperationResponse,
  prepareOperationResponseResponse,
} from '../../../types/PrepareOperationResponse';
import { AiOperationPrepareForbiddenResponse } from '../types/AiOperationPrepareForbiddenResponse';
import { AiOperationPrepareNotFoundResponse } from '../types/AiOperationPrepareNotFoundResponse';
import {
  RecommendOperationRequest,
  recommendOperationRequestRequest,
} from '../types/RecommendOperationRequest';
import {
  RecommendOperationSuccess,
  recommendOperationSuccessResponse,
} from '../../../types/RecommendOperationSuccess';
import { AiOperationRecommendForbiddenResponse } from '../types/AiOperationRecommendForbiddenResponse';
import { AiOperationRecommendNotFoundResponse } from '../types/AiOperationRecommendNotFoundResponse';

export declare namespace AiClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Ai operations.
 * Provides methods to interact with Ai-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class AiClient extends BaseService {
  protected cancelConfig?: Partial<BaseClientOptions>;

  protected operationActionDesignConfig?: Partial<BaseClientOptions>;

  protected operationAnalysisConfig?: Partial<BaseClientOptions>;

  protected operationAuthorConfig?: Partial<BaseClientOptions>;

  protected operationCommunicationDesignConfig?: Partial<BaseClientOptions>;

  protected operationsConfigurationConfig?: Partial<BaseClientOptions>;

  protected operationDiscoverConfig?: Partial<BaseClientOptions>;

  protected operationDiscoverRecordsConfig?: Partial<BaseClientOptions>;

  protected operationFindingsConfig?: Partial<BaseClientOptions>;

  protected operationMatchConfig?: Partial<BaseClientOptions>;

  protected operationOutputMappingsConfig?: Partial<BaseClientOptions>;

  protected operationPopulateConfig?: Partial<BaseClientOptions>;

  protected operationPrepareConfig?: Partial<BaseClientOptions>;

  protected operationRecommendConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for cancel.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCancelConfig(config: Partial<BaseClientOptions>): this {
    this.cancelConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for operationActionDesign.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setOperationActionDesignConfig(config: Partial<BaseClientOptions>): this {
    this.operationActionDesignConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for operationAnalysis.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setOperationAnalysisConfig(config: Partial<BaseClientOptions>): this {
    this.operationAnalysisConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for operationAuthor.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setOperationAuthorConfig(config: Partial<BaseClientOptions>): this {
    this.operationAuthorConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for operationCommunicationDesign.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setOperationCommunicationDesignConfig(config: Partial<BaseClientOptions>): this {
    this.operationCommunicationDesignConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for operationsConfiguration.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setOperationsConfigurationConfig(config: Partial<BaseClientOptions>): this {
    this.operationsConfigurationConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for operationDiscover.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setOperationDiscoverConfig(config: Partial<BaseClientOptions>): this {
    this.operationDiscoverConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for operationDiscoverRecords.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setOperationDiscoverRecordsConfig(config: Partial<BaseClientOptions>): this {
    this.operationDiscoverRecordsConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for operationFindings.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setOperationFindingsConfig(config: Partial<BaseClientOptions>): this {
    this.operationFindingsConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for operationMatch.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setOperationMatchConfig(config: Partial<BaseClientOptions>): this {
    this.operationMatchConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for operationOutputMappings.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setOperationOutputMappingsConfig(config: Partial<BaseClientOptions>): this {
    this.operationOutputMappingsConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for operationPopulate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setOperationPopulateConfig(config: Partial<BaseClientOptions>): this {
    this.operationPopulateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for operationPrepare.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setOperationPrepareConfig(config: Partial<BaseClientOptions>): this {
    this.operationPrepareConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for operationRecommend.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setOperationRecommendConfig(config: Partial<BaseClientOptions>): this {
    this.operationRecommendConfig = config;
    return this;
  }

  /**
 * Cancel the caller's own running request. An in-flight provider call may still be metered. If already finished, return its terminal outcome. Repeat safely.
Minimum key scope is **Read/Run**.
 * @param {TremiApi.AiCancelRequest} request
 * @param {AiClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.AiCancellation>} - 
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
 *     await client.ai.cancel({
 *         request_id: "request_id"
 *     })
 */
  cancel(
    request: TremiApi.AiCancelRequest,
    requestOptions?: AiClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.AiCancellation> {
    return HttpResponsePromise.fromPromise(this.__cancel(request, requestOptions));
  }
  private async __cancel(
    request: TremiApi.AiCancelRequest,
    requestOptions?: AiClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.AiCancellation>> {
    const resolvedConfig = this.getResolvedConfig(this.cancelConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/ai/{request_id}/cancel/')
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
        schema: aiCancellationResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 406, 429, 503])
      .addPathParam({
        key: 'request_id',
        value: request.request_id,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.AiCancellation>(_request);
  }

  /**
 * Propose one completion action for the supplied working draft or saved target. Omit action_key when adding. Refinement or replacement requires a selected action key.
Submit the case with `trigger` set to `explicit` for a deliberate user action or `automatic` for a background action.
Review the result before making any change. No workspace writes, deliveries or page edits occur.
Use a new UUID for each operation, including a clarification follow-up. For transport retries
reuse the original request ID and body. A duplicate never starts new inference. Results are
not stored or replayed. Omit unknown evidence and optional fields. Supply only authorized
observations. Send JSON or one gzip member using Content-Encoding: gzip. The effective deployment limit applies independently to the transmitted and decoded body (default 2 MiB, absolute maximum 4 MiB). Include at most 20 pages. Total page evidence defaults to 16,384 nodes and 1 MiB of compact UTF-8 JSON, with absolute maxima of 32,768 nodes and 2 MiB. The configuration response supplies any deployment overrides in page_capture. The server accepts either encoding within the effective limits.

Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.ActionDesignOperationRequest} request
 * @param {AiClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.ActionDesignOperationResponse>} - 
 *
 * @throws {@link TremiApi.BadRequestError}
 * @throws {@link TremiApi.UnauthorizedError}
 * @throws {@link TremiApi.ForbiddenError}
 * @throws {@link TremiApi.NotFoundError}
 * @throws {@link TremiApi.NotAcceptableError}
 * @throws {@link TremiApi.ConflictError}
 * @throws {@link TremiApi.ContentTooLargeError}
 * @throws {@link TremiApi.UnsupportedMediaTypeError}
 * @throws {@link TremiApi.UnprocessableEntityError}
 * @throws {@link TremiApi.TooManyRequestsError}
 * @throws {@link TremiApi.ServiceUnavailableError}
 * @throws {@link TremiApi.GatewayTimeoutError}
 * @throws {@link errors.TremiApiError}
 * @throws {@link errors.TremiApiTimeoutError}
 *
 * @example
 *     await client.ai.operationActionDesign({
 *         request_id: "request_id",
 *         case: {
 *             trigger: "automatic",
 *             automation_context: {},
 *             user_intent: {
 *                 goal: "goal",
 *                 action_kind: "send_sms"
 *             }
 *         }
 *     })
 */
  operationActionDesign(
    request: TremiApi.ActionDesignOperationRequest,
    requestOptions?: AiClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.ActionDesignOperationResponse> {
    return HttpResponsePromise.fromPromise(this.__operationActionDesign(request, requestOptions));
  }
  private async __operationActionDesign(
    request: TremiApi.ActionDesignOperationRequest,
    requestOptions?: AiClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.ActionDesignOperationResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.operationActionDesignConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/ai/operations/action-design/')
      .setRequestSchema(actionDesignOperationRequestRequest)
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
        schema: actionDesignOperationResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<TremiApi.ActionDesignOperationResponse>(_request);
  }

  /**
 * Ask a question about one saved automation in the workspace. Omit run_ids to consider relevant authorized runs. An empty list selects no runs. Attempt-only restrictions are unsupported. The answer cites inspected runs and communication attempts.
Submit the case with `trigger` set to `explicit` for a deliberate user action or `automatic` for a background action.
Review the result before making any change. No workspace writes, deliveries or page edits occur.
Use a new UUID for each operation, including a clarification follow-up. For transport retries
reuse the original request ID and body. A duplicate never starts new inference. Results are
not stored or replayed. Omit unknown evidence and optional fields. Supply only authorized
observations. Send JSON or one gzip member using Content-Encoding: gzip. The effective deployment limit applies independently to the transmitted and decoded body (default 2 MiB, absolute maximum 4 MiB). Include at most 20 pages. Total page evidence defaults to 16,384 nodes and 1 MiB of compact UTF-8 JSON, with absolute maxima of 32,768 nodes and 2 MiB. The configuration response supplies any deployment overrides in page_capture. The server accepts either encoding within the effective limits.

Minimum key scope is **Read/Run**.
 * @param {TremiApi.AnalysisOperationRequest} request
 * @param {AiClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.AnalysisOperationResponse>} - 
 *
 * @throws {@link TremiApi.BadRequestError}
 * @throws {@link TremiApi.UnauthorizedError}
 * @throws {@link TremiApi.ForbiddenError}
 * @throws {@link TremiApi.NotFoundError}
 * @throws {@link TremiApi.NotAcceptableError}
 * @throws {@link TremiApi.ConflictError}
 * @throws {@link TremiApi.ContentTooLargeError}
 * @throws {@link TremiApi.UnsupportedMediaTypeError}
 * @throws {@link TremiApi.UnprocessableEntityError}
 * @throws {@link TremiApi.TooManyRequestsError}
 * @throws {@link TremiApi.ServiceUnavailableError}
 * @throws {@link TremiApi.GatewayTimeoutError}
 * @throws {@link errors.TremiApiError}
 * @throws {@link errors.TremiApiTimeoutError}
 *
 * @example
 *     await client.ai.operationAnalysis({
 *         request_id: "request_id",
 *         case: {
 *             trigger: "automatic",
 *             automation_context: {
 *                 automation_id: "automation_id"
 *             },
 *             user_intent: {
 *                 goal: "goal"
 *             }
 *         }
 *     })
 */
  operationAnalysis(
    request: TremiApi.AnalysisOperationRequest,
    requestOptions?: AiClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.AnalysisOperationResponse> {
    return HttpResponsePromise.fromPromise(this.__operationAnalysis(request, requestOptions));
  }
  private async __operationAnalysis(
    request: TremiApi.AnalysisOperationRequest,
    requestOptions?: AiClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.AnalysisOperationResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.operationAnalysisConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/ai/operations/analysis/')
      .setRequestSchema(analysisOperationRequestRequest)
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
        schema: analysisOperationResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<TremiApi.AnalysisOperationResponse>(_request);
  }

  /**
 * Propose a complete automation from user_intent.goal. Supply the current working_draft for refinement. For saved automations include the target automation ID, version and draft revision to detect stale work. Omit interaction_context until the user shares observations or answers.
Submit the case with `trigger` set to `explicit` for a deliberate user action or `automatic` for a background action.
Review the result before making any change. No workspace writes, deliveries or page edits occur.
Use a new UUID for each operation, including a clarification follow-up. For transport retries
reuse the original request ID and body. A duplicate never starts new inference. Results are
not stored or replayed. Omit unknown evidence and optional fields. Supply only authorized
observations. Send JSON or one gzip member using Content-Encoding: gzip. The effective deployment limit applies independently to the transmitted and decoded body (default 2 MiB, absolute maximum 4 MiB). Include at most 20 pages. Total page evidence defaults to 16,384 nodes and 1 MiB of compact UTF-8 JSON, with absolute maxima of 32,768 nodes and 2 MiB. The configuration response supplies any deployment overrides in page_capture. The server accepts either encoding within the effective limits.

Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.AuthorOperationRequest} request
 * @param {AiClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.AuthorOperationResponse>} - 
 *
 * @throws {@link TremiApi.BadRequestError}
 * @throws {@link TremiApi.UnauthorizedError}
 * @throws {@link TremiApi.ForbiddenError}
 * @throws {@link TremiApi.NotFoundError}
 * @throws {@link TremiApi.NotAcceptableError}
 * @throws {@link TremiApi.ConflictError}
 * @throws {@link TremiApi.ContentTooLargeError}
 * @throws {@link TremiApi.UnsupportedMediaTypeError}
 * @throws {@link TremiApi.UnprocessableEntityError}
 * @throws {@link TremiApi.TooManyRequestsError}
 * @throws {@link TremiApi.ServiceUnavailableError}
 * @throws {@link TremiApi.GatewayTimeoutError}
 * @throws {@link errors.TremiApiError}
 * @throws {@link errors.TremiApiTimeoutError}
 *
 * @example
 *     await client.ai.operationAuthor({
 *         request_id: "request_id",
 *         case: {
 *             trigger: "automatic",
 *             user_intent: {
 *                 goal: "goal"
 *             }
 *         }
 *     })
 */
  operationAuthor(
    request: TremiApi.AuthorOperationRequest,
    requestOptions?: AiClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.AuthorOperationResponse> {
    return HttpResponsePromise.fromPromise(this.__operationAuthor(request, requestOptions));
  }
  private async __operationAuthor(
    request: TremiApi.AuthorOperationRequest,
    requestOptions?: AiClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.AuthorOperationResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.operationAuthorConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/ai/operations/author/')
      .setRequestSchema(authorOperationRequestRequest)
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
        schema: authorOperationResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<TremiApi.AuthorOperationResponse>(_request);
  }

  /**
 * Propose an email, SMS, call or AI chat. Add a new step without a step key. Refinement and replacement require a selected step key and a working draft or saved target. Omit edit to infer the scope from the step selection.
Submit the case with `trigger` set to `explicit` for a deliberate user action or `automatic` for a background action.
Review the result before making any change. No workspace writes, deliveries or page edits occur.
Use a new UUID for each operation, including a clarification follow-up. For transport retries
reuse the original request ID and body. A duplicate never starts new inference. Results are
not stored or replayed. Omit unknown evidence and optional fields. Supply only authorized
observations. Send JSON or one gzip member using Content-Encoding: gzip. The effective deployment limit applies independently to the transmitted and decoded body (default 2 MiB, absolute maximum 4 MiB). Include at most 20 pages. Total page evidence defaults to 16,384 nodes and 1 MiB of compact UTF-8 JSON, with absolute maxima of 32,768 nodes and 2 MiB. The configuration response supplies any deployment overrides in page_capture. The server accepts either encoding within the effective limits.

Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.CommunicationDesignOperationRequest} request
 * @param {AiClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.CommunicationDesignOperationResponse>} - 
 *
 * @throws {@link TremiApi.BadRequestError}
 * @throws {@link TremiApi.UnauthorizedError}
 * @throws {@link TremiApi.ForbiddenError}
 * @throws {@link TremiApi.NotFoundError}
 * @throws {@link TremiApi.NotAcceptableError}
 * @throws {@link TremiApi.ConflictError}
 * @throws {@link TremiApi.ContentTooLargeError}
 * @throws {@link TremiApi.UnsupportedMediaTypeError}
 * @throws {@link TremiApi.UnprocessableEntityError}
 * @throws {@link TremiApi.TooManyRequestsError}
 * @throws {@link TremiApi.ServiceUnavailableError}
 * @throws {@link TremiApi.GatewayTimeoutError}
 * @throws {@link errors.TremiApiError}
 * @throws {@link errors.TremiApiTimeoutError}
 *
 * @example
 *     await client.ai.operationCommunicationDesign({
 *         request_id: "request_id",
 *         case: {
 *             trigger: "automatic",
 *             user_intent: {
 *                 goal: "goal",
 *                 channel: "call"
 *             }
 *         }
 *     })
 */
  operationCommunicationDesign(
    request: TremiApi.CommunicationDesignOperationRequest,
    requestOptions?: AiClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.CommunicationDesignOperationResponse> {
    return HttpResponsePromise.fromPromise(
      this.__operationCommunicationDesign(request, requestOptions),
    );
  }
  private async __operationCommunicationDesign(
    request: TremiApi.CommunicationDesignOperationRequest,
    requestOptions?: AiClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.CommunicationDesignOperationResponse>> {
    const resolvedConfig = this.getResolvedConfig(
      this.operationCommunicationDesignConfig,
      requestOptions,
    );
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/ai/operations/communication-design/')
      .setRequestSchema(communicationDesignOperationRequestRequest)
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
        schema: communicationDesignOperationResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<TremiApi.CommunicationDesignOperationResponse>(_request);
  }

  /**
 * Check support for business contract two, available operations, local features and optional deployment capture and transport limits. Omitted limits use the built-in defaults. Check the required scope separately for each operation.
Minimum key scope is **Read**.
 * @param {AiClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.OperationConfiguration>} - 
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
 *     await client.ai.operationsConfiguration()
 */
  operationsConfiguration(
    requestOptions?: AiClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.OperationConfiguration> {
    return HttpResponsePromise.fromPromise(this.__operationsConfiguration(requestOptions));
  }
  private async __operationsConfiguration(
    requestOptions?: AiClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.OperationConfiguration>> {
    const resolvedConfig = this.getResolvedConfig(
      this.operationsConfigurationConfig,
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
      .setPath('/api/public/v1/ai/operations/configuration/')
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
        schema: operationConfigurationResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 406, 429, 503])
      .build();
    return this.client.callWithRawResponse<TremiApi.OperationConfiguration>(_request);
  }

  /**
 * Find published automations and suggest reusable ideas. Supply a goal, page evidence or relevant facts where available. An optional automation_ids list restricts the whole eligible catalog.
Submit the case with `trigger` set to `explicit` for a deliberate user action or `automatic` for a background action.
Review the result before making any change. No workspace writes, deliveries or page edits occur.
Use a new UUID for each operation, including a clarification follow-up. For transport retries
reuse the original request ID and body. A duplicate never starts new inference. Results are
not stored or replayed. Omit unknown evidence and optional fields. Supply only authorized
observations. Send JSON or one gzip member using Content-Encoding: gzip. The effective deployment limit applies independently to the transmitted and decoded body (default 2 MiB, absolute maximum 4 MiB). Include at most 20 pages. Total page evidence defaults to 16,384 nodes and 1 MiB of compact UTF-8 JSON, with absolute maxima of 32,768 nodes and 2 MiB. The configuration response supplies any deployment overrides in page_capture. The server accepts either encoding within the effective limits.

Minimum key scope is **Read/Run**.
 * @param {TremiApi.DiscoverOperationRequest} request
 * @param {AiClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.DiscoverOperationSuccess>} - 
 *
 * @throws {@link TremiApi.BadRequestError}
 * @throws {@link TremiApi.UnauthorizedError}
 * @throws {@link TremiApi.ForbiddenError}
 * @throws {@link TremiApi.NotFoundError}
 * @throws {@link TremiApi.NotAcceptableError}
 * @throws {@link TremiApi.ConflictError}
 * @throws {@link TremiApi.ContentTooLargeError}
 * @throws {@link TremiApi.UnsupportedMediaTypeError}
 * @throws {@link TremiApi.UnprocessableEntityError}
 * @throws {@link TremiApi.TooManyRequestsError}
 * @throws {@link TremiApi.ServiceUnavailableError}
 * @throws {@link TremiApi.GatewayTimeoutError}
 * @throws {@link errors.TremiApiError}
 * @throws {@link errors.TremiApiTimeoutError}
 *
 * @example
 *     await client.ai.operationDiscover({
 *         request_id: "request_id",
 *         case: {
 *             trigger: "automatic"
 *         }
 *     })
 */
  operationDiscover(
    request: TremiApi.DiscoverOperationRequest,
    requestOptions?: AiClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.DiscoverOperationSuccess> {
    return HttpResponsePromise.fromPromise(this.__operationDiscover(request, requestOptions));
  }
  private async __operationDiscover(
    request: TremiApi.DiscoverOperationRequest,
    requestOptions?: AiClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.DiscoverOperationSuccess>> {
    const resolvedConfig = this.getResolvedConfig(this.operationDiscoverConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/ai/operations/discover/')
      .setRequestSchema(discoverOperationRequestRequest)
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
        schema: discoverOperationSuccessResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<TremiApi.DiscoverOperationSuccess>(_request);
  }

  /**
 * Use an explicit Add from page action with a Read/Run key. Supply authorized graph observations in reading order and keep captured values local. Each returned binding joins one collection source to an exact observed node for the given record. Resolve values locally and review them before use. Missing fields have no binding. Only shareable sources are eligible for remote input matching. A successful empty result means no collections were found.
Submit the case with `trigger` set to `explicit` for a deliberate user action or `automatic` for a background action.
Review the result before making any change. No workspace writes, deliveries or page edits occur.
Use a new UUID for each operation, including a clarification follow-up. For transport retries
reuse the original request ID and body. A duplicate never starts new inference. Results are
not stored or replayed. Omit unknown evidence and optional fields. Supply only authorized
observations. Send JSON or one gzip member using Content-Encoding: gzip. The effective deployment limit applies independently to the transmitted and decoded body (default 2 MiB, absolute maximum 4 MiB). Include at most 20 pages. Total page evidence defaults to 16,384 nodes and 1 MiB of compact UTF-8 JSON, with absolute maxima of 32,768 nodes and 2 MiB. The configuration response supplies any deployment overrides in page_capture. The server accepts either encoding within the effective limits.

Minimum key scope is **Read/Run**.
 * @param {TremiApi.DiscoverRecordsOperationRequest} request
 * @param {AiClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.DiscoverRecordsOperationSuccess>} - 
 *
 * @throws {@link TremiApi.BadRequestError}
 * @throws {@link TremiApi.UnauthorizedError}
 * @throws {@link TremiApi.ForbiddenError}
 * @throws {@link TremiApi.NotFoundError}
 * @throws {@link TremiApi.NotAcceptableError}
 * @throws {@link TremiApi.ConflictError}
 * @throws {@link TremiApi.ContentTooLargeError}
 * @throws {@link TremiApi.UnsupportedMediaTypeError}
 * @throws {@link TremiApi.UnprocessableEntityError}
 * @throws {@link TremiApi.TooManyRequestsError}
 * @throws {@link TremiApi.ServiceUnavailableError}
 * @throws {@link TremiApi.GatewayTimeoutError}
 * @throws {@link errors.TremiApiError}
 * @throws {@link errors.TremiApiTimeoutError}
 *
 * @example
 *     await client.ai.operationDiscoverRecords({
 *         request_id: "request_id",
 *         case: {
 *             trigger: "explicit",
 *             page_context: {
 *                 pages: [{}]
 *             }
 *         }
 *     })
 */
  operationDiscoverRecords(
    request: TremiApi.DiscoverRecordsOperationRequest,
    requestOptions?: AiClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.DiscoverRecordsOperationSuccess> {
    return HttpResponsePromise.fromPromise(
      this.__operationDiscoverRecords(request, requestOptions),
    );
  }
  private async __operationDiscoverRecords(
    request: TremiApi.DiscoverRecordsOperationRequest,
    requestOptions?: AiClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.DiscoverRecordsOperationSuccess>> {
    const resolvedConfig = this.getResolvedConfig(
      this.operationDiscoverRecordsConfig,
      requestOptions,
    );
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/ai/operations/discover-records/')
      .setRequestSchema(discoverRecordsOperationRequestRequest)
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
        schema: discoverRecordsOperationSuccessResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<TremiApi.DiscoverRecordsOperationSuccess>(_request);
  }

  /**
 * Suggest additional phone or chat findings. Include previously reviewed definitions in existing and declined keys or labels in excluded_findings. If selecting an existing step, provide the working draft or saved target that owns it.
Submit the case with `trigger` set to `explicit` for a deliberate user action or `automatic` for a background action.
Review the result before making any change. No workspace writes, deliveries or page edits occur.
Use a new UUID for each operation, including a clarification follow-up. For transport retries
reuse the original request ID and body. A duplicate never starts new inference. Results are
not stored or replayed. Omit unknown evidence and optional fields. Supply only authorized
observations. Send JSON or one gzip member using Content-Encoding: gzip. The effective deployment limit applies independently to the transmitted and decoded body (default 2 MiB, absolute maximum 4 MiB). Include at most 20 pages. Total page evidence defaults to 16,384 nodes and 1 MiB of compact UTF-8 JSON, with absolute maxima of 32,768 nodes and 2 MiB. The configuration response supplies any deployment overrides in page_capture. The server accepts either encoding within the effective limits.

Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.FindingsOperationRequest} request
 * @param {AiClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.FindingsOperationSuccess>} - 
 *
 * @throws {@link TremiApi.BadRequestError}
 * @throws {@link TremiApi.UnauthorizedError}
 * @throws {@link TremiApi.ForbiddenError}
 * @throws {@link TremiApi.NotFoundError}
 * @throws {@link TremiApi.NotAcceptableError}
 * @throws {@link TremiApi.ConflictError}
 * @throws {@link TremiApi.ContentTooLargeError}
 * @throws {@link TremiApi.UnsupportedMediaTypeError}
 * @throws {@link TremiApi.UnprocessableEntityError}
 * @throws {@link TremiApi.TooManyRequestsError}
 * @throws {@link TremiApi.ServiceUnavailableError}
 * @throws {@link TremiApi.GatewayTimeoutError}
 * @throws {@link errors.TremiApiError}
 * @throws {@link errors.TremiApiTimeoutError}
 *
 * @example
 *     await client.ai.operationFindings({
 *         request_id: "request_id",
 *         case: {
 *             trigger: "automatic",
 *             user_intent: {
 *                 goal: "goal",
 *                 channel: "call"
 *             }
 *         }
 *     })
 */
  operationFindings(
    request: TremiApi.FindingsOperationRequest,
    requestOptions?: AiClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.FindingsOperationSuccess> {
    return HttpResponsePromise.fromPromise(this.__operationFindings(request, requestOptions));
  }
  private async __operationFindings(
    request: TremiApi.FindingsOperationRequest,
    requestOptions?: AiClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.FindingsOperationSuccess>> {
    const resolvedConfig = this.getResolvedConfig(this.operationFindingsConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/ai/operations/findings/')
      .setRequestSchema(findingsOperationRequestRequest)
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
        schema: findingsOperationSuccessResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<TremiApi.FindingsOperationSuccess>(_request);
  }

  /**
 * Supply either automation_context.fields for an unsaved form or automation_id, published_version and ordered input_keys together for a published form. Use page evidence, authorized facts or an explicit source_descriptors offer. A descriptor offer excludes supplied facts, can accompany the page that qualifies its references, and limits eligible sources even if other nodes are present. An empty offer permits no sources. Omit hints unless explicitly shared.
Submit the case with `trigger` set to `explicit` for a deliberate user action or `automatic` for a background action.
Review the result before making any change. No workspace writes, deliveries or page edits occur.
Use a new UUID for each operation, including a clarification follow-up. For transport retries
reuse the original request ID and body. A duplicate never starts new inference. Results are
not stored or replayed. Omit unknown evidence and optional fields. Supply only authorized
observations. Send JSON or one gzip member using Content-Encoding: gzip. The effective deployment limit applies independently to the transmitted and decoded body (default 2 MiB, absolute maximum 4 MiB). Include at most 20 pages. Total page evidence defaults to 16,384 nodes and 1 MiB of compact UTF-8 JSON, with absolute maxima of 32,768 nodes and 2 MiB. The configuration response supplies any deployment overrides in page_capture. The server accepts either encoding within the effective limits.

Minimum key scope is **Read/Run**.
 * @param {TremiApi.MatchOperationRequest} request
 * @param {AiClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.MatchOperationSuccess>} - 
 *
 * @throws {@link TremiApi.BadRequestError}
 * @throws {@link TremiApi.UnauthorizedError}
 * @throws {@link TremiApi.ForbiddenError}
 * @throws {@link TremiApi.NotFoundError}
 * @throws {@link TremiApi.NotAcceptableError}
 * @throws {@link TremiApi.ConflictError}
 * @throws {@link TremiApi.ContentTooLargeError}
 * @throws {@link TremiApi.UnsupportedMediaTypeError}
 * @throws {@link TremiApi.UnprocessableEntityError}
 * @throws {@link TremiApi.TooManyRequestsError}
 * @throws {@link TremiApi.ServiceUnavailableError}
 * @throws {@link TremiApi.GatewayTimeoutError}
 * @throws {@link errors.TremiApiError}
 * @throws {@link errors.TremiApiTimeoutError}
 *
 * @example
 *     await client.ai.operationMatch({
 *         request_id: "request_id",
 *         case: {
 *             trigger: "automatic",
 *             automation_context: {}
 *         }
 *     })
 */
  operationMatch(
    request: TremiApi.MatchOperationRequest,
    requestOptions?: AiClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.MatchOperationSuccess> {
    return HttpResponsePromise.fromPromise(this.__operationMatch(request, requestOptions));
  }
  private async __operationMatch(
    request: TremiApi.MatchOperationRequest,
    requestOptions?: AiClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.MatchOperationSuccess>> {
    const resolvedConfig = this.getResolvedConfig(this.operationMatchConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/ai/operations/match/')
      .setRequestSchema(matchOperationRequestRequest)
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
        schema: matchOperationSuccessResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<TremiApi.MatchOperationSuccess>(_request);
  }

  /**
 * Provide approved finding descriptors without result values. Where a finding key repeats, qualify each descriptor with a distinct origin. Include the active page for destination suggestions. Automatic requests reuse only confirmed associations.
Submit the case with `trigger` set to `explicit` for a deliberate user action or `automatic` for a background action.
Review the result before making any change. No workspace writes, deliveries or page edits occur.
Use a new UUID for each operation, including a clarification follow-up. For transport retries
reuse the original request ID and body. A duplicate never starts new inference. Results are
not stored or replayed. Omit unknown evidence and optional fields. Supply only authorized
observations. Send JSON or one gzip member using Content-Encoding: gzip. The effective deployment limit applies independently to the transmitted and decoded body (default 2 MiB, absolute maximum 4 MiB). Include at most 20 pages. Total page evidence defaults to 16,384 nodes and 1 MiB of compact UTF-8 JSON, with absolute maxima of 32,768 nodes and 2 MiB. The configuration response supplies any deployment overrides in page_capture. The server accepts either encoding within the effective limits.

Minimum key scope is **Read/Run**.
 * @param {TremiApi.OutputMappingsOperationRequest} request
 * @param {AiClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.OutputMappingsOperationSuccess>} - 
 *
 * @throws {@link TremiApi.BadRequestError}
 * @throws {@link TremiApi.UnauthorizedError}
 * @throws {@link TremiApi.ForbiddenError}
 * @throws {@link TremiApi.NotFoundError}
 * @throws {@link TremiApi.NotAcceptableError}
 * @throws {@link TremiApi.ConflictError}
 * @throws {@link TremiApi.ContentTooLargeError}
 * @throws {@link TremiApi.UnsupportedMediaTypeError}
 * @throws {@link TremiApi.UnprocessableEntityError}
 * @throws {@link TremiApi.TooManyRequestsError}
 * @throws {@link TremiApi.ServiceUnavailableError}
 * @throws {@link TremiApi.GatewayTimeoutError}
 * @throws {@link errors.TremiApiError}
 * @throws {@link errors.TremiApiTimeoutError}
 *
 * @example
 *     await client.ai.operationOutputMappings({
 *         request_id: "request_id",
 *         case: {
 *             trigger: "automatic",
 *             interaction_context: {
 *                 findings: [{}]
 *             }
 *         }
 *     })
 */
  operationOutputMappings(
    request: TremiApi.OutputMappingsOperationRequest,
    requestOptions?: AiClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.OutputMappingsOperationSuccess> {
    return HttpResponsePromise.fromPromise(this.__operationOutputMappings(request, requestOptions));
  }
  private async __operationOutputMappings(
    request: TremiApi.OutputMappingsOperationRequest,
    requestOptions?: AiClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.OutputMappingsOperationSuccess>> {
    const resolvedConfig = this.getResolvedConfig(
      this.operationOutputMappingsConfig,
      requestOptions,
    );
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/ai/operations/output-mappings/')
      .setRequestSchema(outputMappingsOperationRequestRequest)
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
        schema: outputMappingsOperationSuccessResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<TremiApi.OutputMappingsOperationSuccess>(_request);
  }

  /**
 * Supply a pinned published form or unsaved input definitions, then choose either form rows or a collection scope. Empty sources exclude all sources. Keep captured values local and send descriptors and compatibility only. An explicit user action may request a fill or a suggestion.
Submit the case with `trigger` set to `explicit` for a deliberate user action or `automatic` for a background action.
Review the result before making any change. No workspace writes, deliveries or page edits occur.
Use a new UUID for each operation, including a clarification follow-up. For transport retries
reuse the original request ID and body. A duplicate never starts new inference. Results are
not stored or replayed. Omit unknown evidence and optional fields. Supply only authorized
observations. Send JSON or one gzip member using Content-Encoding: gzip. The effective deployment limit applies independently to the transmitted and decoded body (default 2 MiB, absolute maximum 4 MiB). Include at most 20 pages. Total page evidence defaults to 16,384 nodes and 1 MiB of compact UTF-8 JSON, with absolute maxima of 32,768 nodes and 2 MiB. The configuration response supplies any deployment overrides in page_capture. The server accepts either encoding within the effective limits.

Minimum key scope is **Read/Run**.
 * @param {TremiApi.PopulateOperationRequest} request
 * @param {AiClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PopulateOperationSuccess>} - 
 *
 * @throws {@link TremiApi.BadRequestError}
 * @throws {@link TremiApi.UnauthorizedError}
 * @throws {@link TremiApi.ForbiddenError}
 * @throws {@link TremiApi.NotFoundError}
 * @throws {@link TremiApi.NotAcceptableError}
 * @throws {@link TremiApi.ConflictError}
 * @throws {@link TremiApi.ContentTooLargeError}
 * @throws {@link TremiApi.UnsupportedMediaTypeError}
 * @throws {@link TremiApi.UnprocessableEntityError}
 * @throws {@link TremiApi.TooManyRequestsError}
 * @throws {@link TremiApi.ServiceUnavailableError}
 * @throws {@link TremiApi.GatewayTimeoutError}
 * @throws {@link errors.TremiApiError}
 * @throws {@link errors.TremiApiTimeoutError}
 *
 * @example
 *     await client.ai.operationPopulate({
 *         request_id: "request_id",
 *         case: {
 *             trigger: "automatic",
 *             automation_context: {},
 *             interaction_context: {}
 *         }
 *     })
 */
  operationPopulate(
    request: TremiApi.PopulateOperationRequest,
    requestOptions?: AiClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PopulateOperationSuccess> {
    return HttpResponsePromise.fromPromise(this.__operationPopulate(request, requestOptions));
  }
  private async __operationPopulate(
    request: TremiApi.PopulateOperationRequest,
    requestOptions?: AiClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PopulateOperationSuccess>> {
    const resolvedConfig = this.getResolvedConfig(this.operationPopulateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/ai/operations/populate/')
      .setRequestSchema(populateOperationRequestRequest)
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
        schema: populateOperationSuccessResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<TremiApi.PopulateOperationSuccess>(_request);
  }

  /**
 * Prepare text using the first supplied evidence in this order: output_text, selected_text, run_id. Blank text deliberately withholds evidence and prevents fallback to a run. Omit page_context for manual placement.
Submit the case with `trigger` set to `explicit` for a deliberate user action or `automatic` for a background action.
Review the result before making any change. No workspace writes, deliveries or page edits occur.
Use a new UUID for each operation, including a clarification follow-up. For transport retries
reuse the original request ID and body. A duplicate never starts new inference. Results are
not stored or replayed. Omit unknown evidence and optional fields. Supply only authorized
observations. Send JSON or one gzip member using Content-Encoding: gzip. The effective deployment limit applies independently to the transmitted and decoded body (default 2 MiB, absolute maximum 4 MiB). Include at most 20 pages. Total page evidence defaults to 16,384 nodes and 1 MiB of compact UTF-8 JSON, with absolute maxima of 32,768 nodes and 2 MiB. The configuration response supplies any deployment overrides in page_capture. The server accepts either encoding within the effective limits.

Minimum key scope is **Read/Run**.
 * @param {TremiApi.PrepareOperationRequest} request
 * @param {AiClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PrepareOperationResponse>} - 
 *
 * @throws {@link TremiApi.BadRequestError}
 * @throws {@link TremiApi.UnauthorizedError}
 * @throws {@link TremiApi.ForbiddenError}
 * @throws {@link TremiApi.NotFoundError}
 * @throws {@link TremiApi.NotAcceptableError}
 * @throws {@link TremiApi.ConflictError}
 * @throws {@link TremiApi.ContentTooLargeError}
 * @throws {@link TremiApi.UnsupportedMediaTypeError}
 * @throws {@link TremiApi.UnprocessableEntityError}
 * @throws {@link TremiApi.TooManyRequestsError}
 * @throws {@link TremiApi.ServiceUnavailableError}
 * @throws {@link TremiApi.GatewayTimeoutError}
 * @throws {@link errors.TremiApiError}
 * @throws {@link errors.TremiApiTimeoutError}
 *
 * @example
 *     await client.ai.operationPrepare({
 *         request_id: "request_id",
 *         case: {
 *             trigger: "automatic",
 *             user_intent: {
 *                 goal: "goal"
 *             }
 *         }
 *     })
 */
  operationPrepare(
    request: TremiApi.PrepareOperationRequest,
    requestOptions?: AiClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PrepareOperationResponse> {
    return HttpResponsePromise.fromPromise(this.__operationPrepare(request, requestOptions));
  }
  private async __operationPrepare(
    request: TremiApi.PrepareOperationRequest,
    requestOptions?: AiClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PrepareOperationResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.operationPrepareConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/ai/operations/prepare/')
      .setRequestSchema(prepareOperationRequestRequest)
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
        schema: prepareOperationResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<TremiApi.PrepareOperationResponse>(_request);
  }

  /**
 * Rank authorized published automations. Omit automation_context to use the full workspace catalog. An empty automation_ids list offers none. Page observations and confirmed relationships are optional.
Submit the case with `trigger` set to `explicit` for a deliberate user action or `automatic` for a background action.
Review the result before making any change. No workspace writes, deliveries or page edits occur.
Use a new UUID for each operation, including a clarification follow-up. For transport retries
reuse the original request ID and body. A duplicate never starts new inference. Results are
not stored or replayed. Omit unknown evidence and optional fields. Supply only authorized
observations. Send JSON or one gzip member using Content-Encoding: gzip. The effective deployment limit applies independently to the transmitted and decoded body (default 2 MiB, absolute maximum 4 MiB). Include at most 20 pages. Total page evidence defaults to 16,384 nodes and 1 MiB of compact UTF-8 JSON, with absolute maxima of 32,768 nodes and 2 MiB. The configuration response supplies any deployment overrides in page_capture. The server accepts either encoding within the effective limits.

Minimum key scope is **Read/Run**.
 * @param {TremiApi.RecommendOperationRequest} request
 * @param {AiClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.RecommendOperationSuccess>} - 
 *
 * @throws {@link TremiApi.BadRequestError}
 * @throws {@link TremiApi.UnauthorizedError}
 * @throws {@link TremiApi.ForbiddenError}
 * @throws {@link TremiApi.NotFoundError}
 * @throws {@link TremiApi.NotAcceptableError}
 * @throws {@link TremiApi.ConflictError}
 * @throws {@link TremiApi.ContentTooLargeError}
 * @throws {@link TremiApi.UnsupportedMediaTypeError}
 * @throws {@link TremiApi.UnprocessableEntityError}
 * @throws {@link TremiApi.TooManyRequestsError}
 * @throws {@link TremiApi.ServiceUnavailableError}
 * @throws {@link TremiApi.GatewayTimeoutError}
 * @throws {@link errors.TremiApiError}
 * @throws {@link errors.TremiApiTimeoutError}
 *
 * @example
 *     await client.ai.operationRecommend({
 *         request_id: "request_id",
 *         case: {
 *             trigger: "automatic"
 *         }
 *     })
 */
  operationRecommend(
    request: TremiApi.RecommendOperationRequest,
    requestOptions?: AiClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.RecommendOperationSuccess> {
    return HttpResponsePromise.fromPromise(this.__operationRecommend(request, requestOptions));
  }
  private async __operationRecommend(
    request: TremiApi.RecommendOperationRequest,
    requestOptions?: AiClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.RecommendOperationSuccess>> {
    const resolvedConfig = this.getResolvedConfig(this.operationRecommendConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/ai/operations/recommend/')
      .setRequestSchema(recommendOperationRequestRequest)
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
        schema: recommendOperationSuccessResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<TremiApi.RecommendOperationSuccess>(_request);
  }
}
