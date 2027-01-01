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
  PaginatedPublicAutomationRunList,
  paginatedPublicAutomationRunListResponse,
} from '../../../types/PaginatedPublicAutomationRunList';
import { RunsListBadRequestResponse } from '../types/RunsListBadRequestResponse';
import { ApiErrorDetail } from '../../../types/ApiErrorDetail';
import { PublicApiSuspensionError } from '../../../types/PublicApiSuspensionError';
import {
  PatchedStrategyAnalysisCorrection,
  RunsActionsListRequest,
  RunsAnalysisRetrieveRequest,
  RunsCancelCreateRequest,
  RunsDispatchesCancelCreateRequest,
  RunsDispatchesListRequest,
  RunsListRequest,
  RunsMetadataPartialUpdateRequest,
  RunsRetrieveRequest,
  StrategyRunAcknowledge,
  StrategyRunResumeReview,
} from './requests';
import {
  PublicAutomationRun,
  publicAutomationRunResponse,
} from '../../../types/PublicAutomationRun';
import { strategyRunAcknowledgeRequest } from '../types/StrategyRunAcknowledge';
import { RunsAcknowledgeCreateBadRequestResponse } from '../types/RunsAcknowledgeCreateBadRequestResponse';
import { RunsAcknowledgeCreateForbiddenResponse } from '../types/RunsAcknowledgeCreateForbiddenResponse';
import {
  PaginatedPublicActionExecutionList,
  paginatedPublicActionExecutionListResponse,
} from '../../../types/PaginatedPublicActionExecutionList';
import {
  StrategyAnalysisReview,
  strategyAnalysisReviewResponse,
} from '../../../types/StrategyAnalysisReview';
import { patchedStrategyAnalysisCorrectionRequest } from '../types/PatchedStrategyAnalysisCorrection';
import { RunsAnalysisPartialUpdateBadRequestResponse } from '../types/RunsAnalysisPartialUpdateBadRequestResponse';
import { RunsAnalysisPartialUpdateForbiddenResponse } from '../types/RunsAnalysisPartialUpdateForbiddenResponse';
import { RunsCancelCreateForbiddenResponse } from '../types/RunsCancelCreateForbiddenResponse';
import {
  PaginatedPublicRunDispatchList,
  paginatedPublicRunDispatchListResponse,
} from '../../../types/PaginatedPublicRunDispatchList';
import {
  PublicDispatchCancellation,
  publicDispatchCancellationResponse,
} from '../../../types/PublicDispatchCancellation';
import { RunsDispatchesCancelCreateForbiddenResponse } from '../types/RunsDispatchesCancelCreateForbiddenResponse';
import {
  PatchedRunMetadataPatch,
  patchedRunMetadataPatchRequest,
} from '../../../types/PatchedRunMetadataPatch';
import { RunMetadataPatch, runMetadataPatchResponse } from '../../../types/RunMetadataPatch';
import { RunsMetadataPartialUpdateBadRequestResponse } from '../types/RunsMetadataPartialUpdateBadRequestResponse';
import { RunsMetadataPartialUpdateForbiddenResponse } from '../types/RunsMetadataPartialUpdateForbiddenResponse';
import { strategyRunResumeReviewRequest } from '../types/StrategyRunResumeReview';
import { RunsResumeReviewCreateBadRequestResponse } from '../types/RunsResumeReviewCreateBadRequestResponse';
import { RunsResumeReviewCreateForbiddenResponse } from '../types/RunsResumeReviewCreateForbiddenResponse';

export declare namespace RunsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Runs operations.
 * Provides methods to interact with Runs-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class RunsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected retrieveConfig?: Partial<BaseClientOptions>;

  protected acknowledgeCreateConfig?: Partial<BaseClientOptions>;

  protected actionsListConfig?: Partial<BaseClientOptions>;

  protected analysisRetrieveConfig?: Partial<BaseClientOptions>;

  protected analysisPartialUpdateConfig?: Partial<BaseClientOptions>;

  protected cancelCreateConfig?: Partial<BaseClientOptions>;

  protected dispatchesListConfig?: Partial<BaseClientOptions>;

  protected dispatchesCancelCreateConfig?: Partial<BaseClientOptions>;

  protected metadataPartialUpdateConfig?: Partial<BaseClientOptions>;

  protected resumeReviewCreateConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for acknowledgeCreate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setAcknowledgeCreateConfig(config: Partial<BaseClientOptions>): this {
    this.acknowledgeCreateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for actionsList.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setActionsListConfig(config: Partial<BaseClientOptions>): this {
    this.actionsListConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for analysisRetrieve.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setAnalysisRetrieveConfig(config: Partial<BaseClientOptions>): this {
    this.analysisRetrieveConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for analysisPartialUpdate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setAnalysisPartialUpdateConfig(config: Partial<BaseClientOptions>): this {
    this.analysisPartialUpdateConfig = config;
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
   * Sets method-level configuration for dispatchesList.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDispatchesListConfig(config: Partial<BaseClientOptions>): this {
    this.dispatchesListConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for dispatchesCancelCreate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDispatchesCancelCreateConfig(config: Partial<BaseClientOptions>): this {
    this.dispatchesCancelCreateConfig = config;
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
   * Sets method-level configuration for resumeReviewCreate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setResumeReviewCreateConfig(config: Partial<BaseClientOptions>): this {
    this.resumeReviewCreateConfig = config;
    return this;
  }

  /**
 * Return the organization's automation runs, newest first by default. Search by an exact run UUID, the current automation name or description, or a communication recipient. Matching applies before paging, including to runs in batches. Other filters further narrow the results. The communication_run field identifies the linked run in Tremi when available. The recipient projection provides visible destinations, saved contact names, and an eligible configured fallback.
Minimum key scope is **Read**.
 * @param {TremiApi.RunsListRequest} request
 * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PaginatedPublicAutomationRunList>} - 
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
 *     await client.runs.list()
 */
  list(
    request: TremiApi.RunsListRequest = {},
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PaginatedPublicAutomationRunList> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: TremiApi.RunsListRequest = {},
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PaginatedPublicAutomationRunList>> {
    const resolvedConfig = this.getResolvedConfig(this.listConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/api/public/v1/runs/')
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
        schema: paginatedPublicAutomationRunListResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 429])
      .addQueryParam({
        key: 'automation',
        value: request.automation,
      })
      .addQueryParam({
        key: 'group',
        value: request.group,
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
    return this.client.callWithRawResponse<TremiApi.PaginatedPublicAutomationRunList>(_request);
  }

  /**
 * Check the run's progress and outcome. Use its id for Automation API requests and its communication_run identifier to open the linked run in Tremi when available. The same recipient projection as the run list identifies eligible contacts and destinations.
Minimum key scope is **Read**.
 * @param {TremiApi.RunsRetrieveRequest} request
 * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicAutomationRun>} - 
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
 *     await client.runs.retrieve({
 *         run_id: "run_id"
 *     })
 */
  retrieve(
    request: TremiApi.RunsRetrieveRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicAutomationRun> {
    return HttpResponsePromise.fromPromise(this.__retrieve(request, requestOptions));
  }
  private async __retrieve(
    request: TremiApi.RunsRetrieveRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicAutomationRun>> {
    const resolvedConfig = this.getResolvedConfig(this.retrieveConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/api/public/v1/runs/{run_id}/')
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
        schema: publicAutomationRunResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 406, 429])
      .addPathParam({
        key: 'run_id',
        value: request.run_id,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicAutomationRun>(_request);
  }

  /**
 * Release the displayed follow-up actions. If a previously acknowledged stage was paused by organization suspension, this continues its pending or scheduled work. Earlier failures keep their recorded outcomes. Confirm possible duplicate effects only when the run's acknowledgment state requires it for a retry.
Minimum key scope is **Read/Run**.
 * @param {TremiApi.StrategyRunAcknowledge} request
 * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicAutomationRun>} - 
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
 *     await client.runs.acknowledgeCreate({
 *         run_id: "run_id",
 *         acknowledgment_revision: 1
 *     })
 */
  acknowledgeCreate(
    request: TremiApi.StrategyRunAcknowledge,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicAutomationRun> {
    return HttpResponsePromise.fromPromise(this.__acknowledgeCreate(request, requestOptions));
  }
  private async __acknowledgeCreate(
    request: TremiApi.StrategyRunAcknowledge,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicAutomationRun>> {
    const resolvedConfig = this.getResolvedConfig(this.acknowledgeCreateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/runs/{run_id}/acknowledge/')
      .setRequestSchema(strategyRunAcknowledgeRequest)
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
        schema: publicAutomationRunResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 409, 415, 429])
      .addPathParam({
        key: 'run_id',
        value: request.run_id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        acknowledgment_revision: request.acknowledgment_revision,
        analysis_revision: request.analysis_revision,
        confirm_possible_duplicate: request.confirm_possible_duplicate,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicAutomationRun>(_request);
  }

  /**
 * View the status and available controls for manual and completion actions in a run.
Minimum key scope is **Read**.
 * @param {TremiApi.RunsActionsListRequest} request
 * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PaginatedPublicActionExecutionList>} - 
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
 *     await client.runs.actionsList({
 *         run_id: "run_id"
 *     })
 */
  actionsList(
    request: TremiApi.RunsActionsListRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PaginatedPublicActionExecutionList> {
    return HttpResponsePromise.fromPromise(this.__actionsList(request, requestOptions));
  }
  private async __actionsList(
    request: TremiApi.RunsActionsListRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PaginatedPublicActionExecutionList>> {
    const resolvedConfig = this.getResolvedConfig(this.actionsListConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/api/public/v1/runs/{run_id}/actions/')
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
        schema: paginatedPublicActionExecutionListResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 406, 429])
      .addPathParam({
        key: 'run_id',
        value: request.run_id,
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
    return this.client.callWithRawResponse<TremiApi.PaginatedPublicActionExecutionList>(_request);
  }

  /**
 * Read the run's analysis results, including current corrections and computed values.
Minimum key scope is **Read**.
 * @param {TremiApi.RunsAnalysisRetrieveRequest} request
 * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.StrategyAnalysisReview>} - 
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
 *     await client.runs.analysisRetrieve({
 *         run_id: "run_id"
 *     })
 */
  analysisRetrieve(
    request: TremiApi.RunsAnalysisRetrieveRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.StrategyAnalysisReview> {
    return HttpResponsePromise.fromPromise(this.__analysisRetrieve(request, requestOptions));
  }
  private async __analysisRetrieve(
    request: TremiApi.RunsAnalysisRetrieveRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.StrategyAnalysisReview>> {
    const resolvedConfig = this.getResolvedConfig(this.analysisRetrieveConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/api/public/v1/runs/{run_id}/analysis/')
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
        schema: strategyAnalysisReviewResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 406, 429])
      .addPathParam({
        key: 'run_id',
        value: request.run_id,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.StrategyAnalysisReview>(_request);
  }

  /**
 * Save a writer's correction batch, or reject a stale revision with 409.
Minimum key scope is **Read/Run**.
 * @param {TremiApi.PatchedStrategyAnalysisCorrection} request
 * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.StrategyAnalysisReview>} - 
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
 *     await client.runs.analysisPartialUpdate({
 *         run_id: "run_id"
 *     })
 */
  analysisPartialUpdate(
    request: TremiApi.PatchedStrategyAnalysisCorrection,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.StrategyAnalysisReview> {
    return HttpResponsePromise.fromPromise(this.__analysisPartialUpdate(request, requestOptions));
  }
  private async __analysisPartialUpdate(
    request: TremiApi.PatchedStrategyAnalysisCorrection,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.StrategyAnalysisReview>> {
    const resolvedConfig = this.getResolvedConfig(this.analysisPartialUpdateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('PATCH')
      .setPath('/api/public/v1/runs/{run_id}/analysis/')
      .setRequestSchema(patchedStrategyAnalysisCorrectionRequest)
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
        schema: strategyAnalysisReviewResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 409, 415, 429])
      .addPathParam({
        key: 'run_id',
        value: request.run_id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        analysis_revision: request.analysis_revision,
        acknowledgment_revision: request.acknowledgment_revision,
        changes: request.changes,
        additions: request.additions,
        merged_changes: request.merged_changes,
        merged_additions: request.merged_additions,
        computed_changes: request.computed_changes,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.StrategyAnalysisReview>(_request);
  }

  /**
 * Cancel an active run while preserving already-started attempts.
Minimum key scope is **Read/Run**.
 * @param {TremiApi.RunsCancelCreateRequest} request
 * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicAutomationRun>} - 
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
 *     await client.runs.cancelCreate({
 *         run_id: "run_id"
 *     })
 */
  cancelCreate(
    request: TremiApi.RunsCancelCreateRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicAutomationRun> {
    return HttpResponsePromise.fromPromise(this.__cancelCreate(request, requestOptions));
  }
  private async __cancelCreate(
    request: TremiApi.RunsCancelCreateRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicAutomationRun>> {
    const resolvedConfig = this.getResolvedConfig(this.cancelCreateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/runs/{run_id}/cancel/')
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
        schema: publicAutomationRunResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 406, 429])
      .addPathParam({
        key: 'run_id',
        value: request.run_id,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicAutomationRun>(_request);
  }

  /**
 * Return outreach steps in execution order. Scheduled and paused steps appear before execution with a null dispatch ID and no attempts. Plans cancelled before dispatch and runs without outreach return an empty list. When dispatches are created, each step includes its recorded attempts in attempt order.
Minimum key scope is **Read**.
 * @param {TremiApi.RunsDispatchesListRequest} request
 * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PaginatedPublicRunDispatchList>} - 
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
 *     await client.runs.dispatchesList({
 *         run_id: "run_id"
 *     })
 */
  dispatchesList(
    request: TremiApi.RunsDispatchesListRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PaginatedPublicRunDispatchList> {
    return HttpResponsePromise.fromPromise(this.__dispatchesList(request, requestOptions));
  }
  private async __dispatchesList(
    request: TremiApi.RunsDispatchesListRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PaginatedPublicRunDispatchList>> {
    const resolvedConfig = this.getResolvedConfig(this.dispatchesListConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/api/public/v1/runs/{run_id}/dispatches/')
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
        schema: paginatedPublicRunDispatchListResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 406, 429])
      .addPathParam({
        key: 'run_id',
        value: request.run_id,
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
    return this.client.callWithRawResponse<TremiApi.PaginatedPublicRunDispatchList>(_request);
  }

  /**
 * Use a persisted dispatch_id from the run's dispatch list. Null IDs represent planned work and cannot be cancelled individually. Scheduled, queued and paused dispatches can be cancelled. Repeating cancellation returns the cancelled status. Work that has started or reached another terminal state returns HTTP 409. Refresh the dispatch list to see the actual outcome. This targets only the selected communication.
Minimum key scope is **Read/Run**.
 * @param {TremiApi.RunsDispatchesCancelCreateRequest} request
 * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicDispatchCancellation>} - 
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
 *     await client.runs.dispatchesCancelCreate({
 *         run_id: "run_id",
 *         dispatch_id: "dispatch_id"
 *     })
 */
  dispatchesCancelCreate(
    request: TremiApi.RunsDispatchesCancelCreateRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicDispatchCancellation> {
    return HttpResponsePromise.fromPromise(this.__dispatchesCancelCreate(request, requestOptions));
  }
  private async __dispatchesCancelCreate(
    request: TremiApi.RunsDispatchesCancelCreateRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicDispatchCancellation>> {
    const resolvedConfig = this.getResolvedConfig(
      this.dispatchesCancelCreateConfig,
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
      .setPath('/api/public/v1/runs/{run_id}/dispatches/{dispatch_id}/cancel/')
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
        schema: publicDispatchCancellationResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 406, 409, 429])
      .addPathParam({
        key: 'run_id',
        value: request.run_id,
      })
      .addPathParam({
        key: 'dispatch_id',
        value: request.dispatch_id,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicDispatchCancellation>(_request);
  }

  /**
 * Set caller-chosen metadata keys on this run at any stage, including after completion. Each supplied value replaces its previous value in full. Omitted keys keep their values, and JSON null is stored as a value. Omitting metadata or sending an empty object returns the current metadata without changes.
Minimum key scope is **Read/Run**.
 * @param {TremiApi.RunsMetadataPartialUpdateRequest} request
 * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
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
 *     await client.runs.metadataPartialUpdate({
 *         run_id: "run_id",
 *         body: {}
 *     })
 */
  metadataPartialUpdate(
    request: TremiApi.RunsMetadataPartialUpdateRequest,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.RunMetadataPatch> {
    return HttpResponsePromise.fromPromise(this.__metadataPartialUpdate(request, requestOptions));
  }
  private async __metadataPartialUpdate(
    request: TremiApi.RunsMetadataPartialUpdateRequest,
    requestOptions?: RunsClient.RequestOptions,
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
        .setPath('/api/public/v1/runs/{run_id}/metadata/')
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
          key: 'run_id',
          value: request.run_id,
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
 * Resume the displayed gate without retrying earlier actions.
Minimum key scope is **Read/Run**.
 * @param {TremiApi.StrategyRunResumeReview} request
 * @param {RunsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicAutomationRun>} - 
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
 *     await client.runs.resumeReviewCreate({
 *         run_id: "run_id",
 *         acknowledgment_revision: 1,
 *         analysis_revision: 1,
 *         review_action_id: "review_action_id"
 *     })
 */
  resumeReviewCreate(
    request: TremiApi.StrategyRunResumeReview,
    requestOptions?: RunsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicAutomationRun> {
    return HttpResponsePromise.fromPromise(this.__resumeReviewCreate(request, requestOptions));
  }
  private async __resumeReviewCreate(
    request: TremiApi.StrategyRunResumeReview,
    requestOptions?: RunsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicAutomationRun>> {
    const resolvedConfig = this.getResolvedConfig(this.resumeReviewCreateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/runs/{run_id}/resume-review/')
      .setRequestSchema(strategyRunResumeReviewRequest)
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
        schema: publicAutomationRunResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 409, 415, 429])
      .addPathParam({
        key: 'run_id',
        value: request.run_id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        acknowledgment_revision: request.acknowledgment_revision,
        analysis_revision: request.analysis_revision,
        review_action_id: request.review_action_id,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicAutomationRun>(_request);
  }
}
