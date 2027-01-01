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
  PaginatedPublicAutomationSummaryList,
  paginatedPublicAutomationSummaryListResponse,
} from '../../../types/PaginatedPublicAutomationSummaryList';
import { AutomationsListBadRequestResponse } from '../types/AutomationsListBadRequestResponse';
import { ApiErrorDetail } from '../../../types/ApiErrorDetail';
import { AutomationsListForbiddenResponse } from '../types/AutomationsListForbiddenResponse';
import {
  AutomationsActivationPreflightRetrieveRequest,
  AutomationsBulkRunsCreateRequest,
  AutomationsBulkRunsValidateCreateRequest,
  AutomationsConfigurationRetrieveRequest,
  AutomationsConfigurationVersionsRetrieveRequest,
  AutomationsDisableCreateRequest,
  AutomationsListRequest,
  AutomationsMetadataPartialUpdateRequest,
  AutomationsRetrieveRequest,
  ConfigurationDraftToken,
  ConfigurationPublicationRequest,
  PatchedPublicAutomationMetadataRequest,
  PublicAutomationRunRequest,
  StrategyActivationRequest,
  StrategyConfigurationSaveRequest,
  StrategyTestDispatch,
  StrategyTestPreview,
} from './requests';
import {
  PublicAutomationCreateRequest,
  publicAutomationCreateRequestRequest,
} from '../types/PublicAutomationCreateRequest';
import {
  PublicAutomationSummary,
  publicAutomationSummaryResponse,
} from '../../../types/PublicAutomationSummary';
import { AutomationsCreateBadRequestResponse } from '../types/AutomationsCreateBadRequestResponse';
import { AutomationsCreateForbiddenResponse } from '../types/AutomationsCreateForbiddenResponse';
import {
  PublicAutomationDetail,
  publicAutomationDetailResponse,
} from '../../../types/PublicAutomationDetail';
import { PublicApiSuspensionError } from '../../../types/PublicApiSuspensionError';
import { patchedPublicAutomationMetadataRequestRequest } from '../types/PatchedPublicAutomationMetadataRequest';
import {
  PublicAutomationMetadata,
  publicAutomationMetadataResponse,
} from '../../../types/PublicAutomationMetadata';
import { AutomationsPartialUpdateBadRequestResponse } from '../types/AutomationsPartialUpdateBadRequestResponse';
import { AutomationsPartialUpdateForbiddenResponse } from '../types/AutomationsPartialUpdateForbiddenResponse';
import {
  StrategyActivationPreflight,
  strategyActivationPreflightResponse,
} from '../../../types/StrategyActivationPreflight';
import { AutomationsActivationPreflightRetrieveBadRequestResponse } from '../types/AutomationsActivationPreflightRetrieveBadRequestResponse';
import { AutomationsActivationPreflightRetrieveForbiddenResponse } from '../types/AutomationsActivationPreflightRetrieveForbiddenResponse';
import {
  PublicBulkRunRequest,
  publicBulkRunRequestRequest,
} from '../../../types/PublicBulkRunRequest';
import {
  PublicBulkRunResult,
  publicBulkRunResultResponse,
} from '../../../types/PublicBulkRunResult';
import { AutomationsBulkRunsCreateBadRequestResponse } from '../types/AutomationsBulkRunsCreateBadRequestResponse';
import { AutomationsBulkRunsCreateForbiddenResponse } from '../types/AutomationsBulkRunsCreateForbiddenResponse';
import {
  PublicBulkRunPreview,
  publicBulkRunPreviewResponse,
} from '../../../types/PublicBulkRunPreview';
import { AutomationsBulkRunsValidateCreateBadRequestResponse } from '../types/AutomationsBulkRunsValidateCreateBadRequestResponse';
import { AutomationsBulkRunsValidateCreateForbiddenResponse } from '../types/AutomationsBulkRunsValidateCreateForbiddenResponse';
import {
  StrategyConfigurationState,
  strategyConfigurationStateResponse,
} from '../../../types/StrategyConfigurationState';
import { AutomationsConfigurationRetrieveForbiddenResponse } from '../types/AutomationsConfigurationRetrieveForbiddenResponse';
import { strategyConfigurationSaveRequestRequest } from '../types/StrategyConfigurationSaveRequest';
import { AutomationsConfigurationUpdateBadRequestResponse } from '../types/AutomationsConfigurationUpdateBadRequestResponse';
import { AutomationsConfigurationUpdateForbiddenResponse } from '../types/AutomationsConfigurationUpdateForbiddenResponse';
import { configurationDraftTokenRequest } from '../types/ConfigurationDraftToken';
import {
  ConfigurationPreflight,
  configurationPreflightResponse,
} from '../../../types/ConfigurationPreflight';
import { AutomationsConfigurationPreflightCreateBadRequestResponse } from '../types/AutomationsConfigurationPreflightCreateBadRequestResponse';
import { AutomationsConfigurationPreflightCreateForbiddenResponse } from '../types/AutomationsConfigurationPreflightCreateForbiddenResponse';
import { configurationPublicationRequestRequest } from '../types/ConfigurationPublicationRequest';
import { AutomationsConfigurationPublishCreateBadRequestResponse } from '../types/AutomationsConfigurationPublishCreateBadRequestResponse';
import { AutomationsConfigurationPublishCreateForbiddenResponse } from '../types/AutomationsConfigurationPublishCreateForbiddenResponse';
import {
  StrategyConfigurationVersion,
  strategyConfigurationVersionResponse,
} from '../../../types/StrategyConfigurationVersion';
import { AutomationsConfigurationVersionsRetrieveForbiddenResponse } from '../types/AutomationsConfigurationVersionsRetrieveForbiddenResponse';
import { AutomationsDisableCreateBadRequestResponse } from '../types/AutomationsDisableCreateBadRequestResponse';
import { AutomationsDisableCreateForbiddenResponse } from '../types/AutomationsDisableCreateForbiddenResponse';
import { strategyActivationRequestRequest } from '../types/StrategyActivationRequest';
import { AutomationsEnableCreateBadRequestResponse } from '../types/AutomationsEnableCreateBadRequestResponse';
import { AutomationsEnableCreateForbiddenResponse } from '../types/AutomationsEnableCreateForbiddenResponse';
import {
  PatchedRunMetadataPatch,
  patchedRunMetadataPatchRequest,
} from '../../../types/PatchedRunMetadataPatch';
import { RunMetadataPatch, runMetadataPatchResponse } from '../../../types/RunMetadataPatch';
import { AutomationsMetadataPartialUpdateBadRequestResponse } from '../types/AutomationsMetadataPartialUpdateBadRequestResponse';
import { AutomationsMetadataPartialUpdateForbiddenResponse } from '../types/AutomationsMetadataPartialUpdateForbiddenResponse';
import { publicAutomationRunRequestRequest } from '../types/PublicAutomationRunRequest';
import {
  PublicAutomationRunReceipt,
  publicAutomationRunReceiptResponse,
} from '../../../types/PublicAutomationRunReceipt';
import { AutomationsRunsCreateBadRequestResponse } from '../types/AutomationsRunsCreateBadRequestResponse';
import { AutomationsRunsCreateForbiddenResponse } from '../types/AutomationsRunsCreateForbiddenResponse';
import { strategyTestDispatchRequest } from '../types/StrategyTestDispatch';
import {
  PublicTestDispatchReceipt,
  publicTestDispatchReceiptResponse,
} from '../../../types/PublicTestDispatchReceipt';
import { AutomationsTestDispatchCreateBadRequestResponse } from '../types/AutomationsTestDispatchCreateBadRequestResponse';
import { AutomationsTestDispatchCreateForbiddenResponse } from '../types/AutomationsTestDispatchCreateForbiddenResponse';
import { strategyTestPreviewRequest } from '../types/StrategyTestPreview';
import {
  PublicTestPreviewResult,
  publicTestPreviewResultResponse,
} from '../../../types/PublicTestPreviewResult';
import { AutomationsTestPreviewCreateBadRequestResponse } from '../types/AutomationsTestPreviewCreateBadRequestResponse';
import { AutomationsTestPreviewCreateForbiddenResponse } from '../types/AutomationsTestPreviewCreateForbiddenResponse';
import { DraftSetupOptions, draftSetupOptionsRequest } from '../types/DraftSetupOptions';
import {
  PublicDraftSetupOption,
  publicDraftSetupOptionResponse,
} from '../../../types/PublicDraftSetupOption';
import { AutomationsSetupOptionsCreateBadRequestResponse } from '../types/AutomationsSetupOptionsCreateBadRequestResponse';
import { AutomationsSetupOptionsCreateForbiddenResponse } from '../types/AutomationsSetupOptionsCreateForbiddenResponse';
import {
  StrategyValidationRequest,
  strategyValidationRequestRequest,
} from '../types/StrategyValidationRequest';
import {
  StrategyValidationResponse,
  strategyValidationResponseResponse,
} from '../../../types/StrategyValidationResponse';
import { AutomationsValidateCreateBadRequestResponse } from '../types/AutomationsValidateCreateBadRequestResponse';
import { AutomationsValidateCreateForbiddenResponse } from '../types/AutomationsValidateCreateForbiddenResponse';

export declare namespace AutomationsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Automations operations.
 * Provides methods to interact with Automations-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class AutomationsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected retrieveConfig?: Partial<BaseClientOptions>;

  protected partialUpdateConfig?: Partial<BaseClientOptions>;

  protected activationPreflightRetrieveConfig?: Partial<BaseClientOptions>;

  protected bulkRunsCreateConfig?: Partial<BaseClientOptions>;

  protected bulkRunsValidateCreateConfig?: Partial<BaseClientOptions>;

  protected configurationRetrieveConfig?: Partial<BaseClientOptions>;

  protected configurationUpdateConfig?: Partial<BaseClientOptions>;

  protected configurationPreflightCreateConfig?: Partial<BaseClientOptions>;

  protected configurationPublishCreateConfig?: Partial<BaseClientOptions>;

  protected configurationVersionsRetrieveConfig?: Partial<BaseClientOptions>;

  protected disableCreateConfig?: Partial<BaseClientOptions>;

  protected enableCreateConfig?: Partial<BaseClientOptions>;

  protected metadataPartialUpdateConfig?: Partial<BaseClientOptions>;

  protected runsCreateConfig?: Partial<BaseClientOptions>;

  protected testDispatchCreateConfig?: Partial<BaseClientOptions>;

  protected testPreviewCreateConfig?: Partial<BaseClientOptions>;

  protected setupOptionsCreateConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for partialUpdate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setPartialUpdateConfig(config: Partial<BaseClientOptions>): this {
    this.partialUpdateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for activationPreflightRetrieve.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setActivationPreflightRetrieveConfig(config: Partial<BaseClientOptions>): this {
    this.activationPreflightRetrieveConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for bulkRunsCreate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setBulkRunsCreateConfig(config: Partial<BaseClientOptions>): this {
    this.bulkRunsCreateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for bulkRunsValidateCreate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setBulkRunsValidateCreateConfig(config: Partial<BaseClientOptions>): this {
    this.bulkRunsValidateCreateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for configurationRetrieve.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setConfigurationRetrieveConfig(config: Partial<BaseClientOptions>): this {
    this.configurationRetrieveConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for configurationUpdate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setConfigurationUpdateConfig(config: Partial<BaseClientOptions>): this {
    this.configurationUpdateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for configurationPreflightCreate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setConfigurationPreflightCreateConfig(config: Partial<BaseClientOptions>): this {
    this.configurationPreflightCreateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for configurationPublishCreate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setConfigurationPublishCreateConfig(config: Partial<BaseClientOptions>): this {
    this.configurationPublishCreateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for configurationVersionsRetrieve.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setConfigurationVersionsRetrieveConfig(config: Partial<BaseClientOptions>): this {
    this.configurationVersionsRetrieveConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for disableCreate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDisableCreateConfig(config: Partial<BaseClientOptions>): this {
    this.disableCreateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for enableCreate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setEnableCreateConfig(config: Partial<BaseClientOptions>): this {
    this.enableCreateConfig = config;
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
   * Sets method-level configuration for runsCreate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRunsCreateConfig(config: Partial<BaseClientOptions>): this {
    this.runsCreateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for testDispatchCreate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setTestDispatchCreateConfig(config: Partial<BaseClientOptions>): this {
    this.testDispatchCreateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for testPreviewCreate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setTestPreviewCreateConfig(config: Partial<BaseClientOptions>): this {
    this.testPreviewCreateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for setupOptionsCreate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSetupOptionsCreateConfig(config: Partial<BaseClientOptions>): this {
    this.setupOptionsCreateConfig = config;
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
 * List automations and their current metadata across all lifecycle statuses in the key's organization. Each summary includes published input declarations. A null `published_version` means no publication. A numbered publication can have an empty `inputs` array. Use `metadata` to filter the results before pagination. Results are sorted by name by default. Set `ordering` to `created_at` or `updated_at` to sort by those timestamps. Prefix either field with `-` for descending order.
Minimum key scope is **Read**.
 * @param {TremiApi.AutomationsListRequest} request
 * @param {AutomationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PaginatedPublicAutomationSummaryList>} - Paginated automation summaries.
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
 *     await client.automations.list()
 */
  list(
    request: TremiApi.AutomationsListRequest = {},
    requestOptions?: AutomationsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PaginatedPublicAutomationSummaryList> {
    return HttpResponsePromise.fromPromise(this.__list(request, requestOptions));
  }
  private async __list(
    request: TremiApi.AutomationsListRequest = {},
    requestOptions?: AutomationsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PaginatedPublicAutomationSummaryList>> {
    const resolvedConfig = this.getResolvedConfig(this.listConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/api/public/v1/automations/')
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
        schema: paginatedPublicAutomationSummaryListResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 429])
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
      .build();
    return this.client.callWithRawResponse<TremiApi.PaginatedPublicAutomationSummaryList>(_request);
  }

  /**
 * Create a draft from a JSON automation configuration. Incomplete choices and stale communication references can be saved. Validate the configuration to see which findings must be resolved before publication.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.PublicAutomationCreateRequest} request
 * @param {AutomationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicAutomationSummary>} - 
 *
 * @throws {@link TremiApi.BadRequestError}
 * @throws {@link TremiApi.UnauthorizedError}
 * @throws {@link TremiApi.ForbiddenError}
 * @throws {@link TremiApi.NotFoundError}
 * @throws {@link TremiApi.NotAcceptableError}
 * @throws {@link TremiApi.ConflictError}
 * @throws {@link TremiApi.UnsupportedMediaTypeError}
 * @throws {@link TremiApi.TooManyRequestsError}
 * @throws {@link TremiApi.ServiceUnavailableError}
 * @throws {@link errors.TremiApiError}
 * @throws {@link errors.TremiApiTimeoutError}
 *
 * @example
 *     await client.automations.create({
 *         name: "name",
 *         config: {
 *             inputs: [{
 *                 key: "key",
 *                 label: "label",
 *                 type: "string"
 *             }],
 *             trigger: {},
 *             pursuit: {
 *                 destinations: {},
 *                 steps: [{}]
 *             },
 *             completion: {}
 *         }
 *     })
 */
  create(
    request: TremiApi.PublicAutomationCreateRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicAutomationSummary> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: TremiApi.PublicAutomationCreateRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicAutomationSummary>> {
    const resolvedConfig = this.getResolvedConfig(this.createConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/automations/')
      .setRequestSchema(publicAutomationCreateRequestRequest)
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
        schema: publicAutomationSummaryResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 409, 415, 429, 503])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicAutomationSummary>(_request);
  }

  /**
 * Read the published version and its input keys, types, required status, and any choices. Use these keys when starting a run or mapping the inputs of a Run Workflow action. When scheduled_at_input names an input, supply the future first outreach time through that input. Otherwise the run request can carry scheduled_at directly. Use published_steps with Read / Run or higher to identify one communication to test. An unpublished automation has no published input contract. Metadata reports the current workspace annotations regardless of the publication.
Minimum key scope is **Read**.
 * @param {TremiApi.AutomationsRetrieveRequest} request
 * @param {AutomationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicAutomationDetail>} - 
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
 *     await client.automations.retrieve({
 *         automation_id: "automation_id"
 *     })
 */
  retrieve(
    request: TremiApi.AutomationsRetrieveRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicAutomationDetail> {
    return HttpResponsePromise.fromPromise(this.__retrieve(request, requestOptions));
  }
  private async __retrieve(
    request: TremiApi.AutomationsRetrieveRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicAutomationDetail>> {
    const resolvedConfig = this.getResolvedConfig(this.retrieveConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/api/public/v1/automations/{automation_id}/')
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
        schema: publicAutomationDetailResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 406, 429])
      .addPathParam({
        key: 'automation_id',
        value: request.automation_id,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicAutomationDetail>(_request);
  }

  /**
 * Change the name or description of an automation. Omitted fields retain their current values. To change caller-owned JSON instead, [update automation metadata](https://app.tremi.ai/api/public/v1/#tag/automations/operation/automations_metadata_partial_update).
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.PatchedPublicAutomationMetadataRequest} request
 * @param {AutomationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicAutomationMetadata>} - 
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
 *     await client.automations.partialUpdate({
 *         automation_id: "automation_id"
 *     })
 */
  partialUpdate(
    request: TremiApi.PatchedPublicAutomationMetadataRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicAutomationMetadata> {
    return HttpResponsePromise.fromPromise(this.__partialUpdate(request, requestOptions));
  }
  private async __partialUpdate(
    request: TremiApi.PatchedPublicAutomationMetadataRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicAutomationMetadata>> {
    const resolvedConfig = this.getResolvedConfig(this.partialUpdateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('PATCH')
      .setPath('/api/public/v1/automations/{automation_id}/')
      .setRequestSchema(patchedPublicAutomationMetadataRequestRequest)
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
        schema: publicAutomationMetadataResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 415, 429])
      .addPathParam({
        key: 'automation_id',
        value: request.automation_id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ name: request.name, description: request.description })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicAutomationMetadata>(_request);
  }

  /**
 * Inspect the published version for issues that must be resolved before enabling it. Supply expected_draft_revision to review a draft candidate for publication and activation together. Advisory warnings stay separate from activation issues.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.AutomationsActivationPreflightRetrieveRequest} request
 * @param {AutomationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.StrategyActivationPreflight>} - 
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
 *     await client.automations.activationPreflightRetrieve({
 *         automation_id: "automation_id"
 *     })
 */
  activationPreflightRetrieve(
    request: TremiApi.AutomationsActivationPreflightRetrieveRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.StrategyActivationPreflight> {
    return HttpResponsePromise.fromPromise(
      this.__activationPreflightRetrieve(request, requestOptions),
    );
  }
  private async __activationPreflightRetrieve(
    request: TremiApi.AutomationsActivationPreflightRetrieveRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.StrategyActivationPreflight>> {
    const resolvedConfig = this.getResolvedConfig(
      this.activationPreflightRetrieveConfig,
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
      .setPath('/api/public/v1/automations/{automation_id}/activation-preflight/')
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
        schema: strategyActivationPreflightResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 429])
      .addPathParam({
        key: 'automation_id',
        value: request.automation_id,
      })
      .addQueryParam({
        key: 'expected_draft_revision',
        value: request.expected_draft_revision,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.StrategyActivationPreflight>(_request);
  }

  /**
 * Accept all selected rows together for one version of an enabled automation. [Validate the batch](https://app.tremi.ai/api/public/v1/#tag/automations/operation/automations_bulk_runs_validate_create) before submitting the reviewed version, time zone, spacing and rows. Tremi revalidates before accepting the whole batch. Use an explicit offset for local times skipped or repeated by daylight saving. Use `group_id`, when present, to [read current group progress](https://app.tremi.ai/api/public/v1/#tag/run-groups/operation/run_groups_retrieve). Top-level metadata belongs to the batch. Each row can save independent run metadata.
Keep the same `Idempotency-Key` and batch data when retrying a submission. A newly accepted batch returns HTTP 201 with `Idempotent-Replay: false`. An exact retry returns the original group ID and row-to-run mapping with HTTP 200 and `Idempotent-Replay: true`. Reusing the idempotency key for a different batch in the same scope returns HTTP 409. The scope is specific to the automation and the organization API key's identity. Rotating the existing key's secret preserves that identity. A different API key, even for the same organization, can submit a duplicate batch.

Minimum key scope is **Read/Run**.
 * @param {TremiApi.AutomationsBulkRunsCreateRequest} request
 * @param {AutomationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicBulkRunResult>} - The batch receipt includes its group ID and row-to-run mapping. A replay returns the original receipt.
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
 *     await client.automations.bulkRunsCreate({
 *         automation_id: "automation_id",
 *         "Idempotency-Key": "Idempotency-Key",
 *         body: {
 *             timezone: "timezone",
 *             spacing: {},
 *             rows: [{
 *                 row_id: "row_id",
 *                 position: 1,
 *                 inputs: {
 *                     inputs: {}
 *                 }
 *             }],
 *             automation_version: 1
 *         }
 *     })
 */
  bulkRunsCreate(
    request: TremiApi.AutomationsBulkRunsCreateRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicBulkRunResult> {
    return HttpResponsePromise.fromPromise(this.__bulkRunsCreate(request, requestOptions));
  }
  private async __bulkRunsCreate(
    request: TremiApi.AutomationsBulkRunsCreateRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicBulkRunResult>> {
    const resolvedConfig = this.getResolvedConfig(this.bulkRunsCreateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/automations/{automation_id}/bulk-runs/')
      .setRequestSchema(publicBulkRunRequestRequest)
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
        schema: publicBulkRunResultResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .addResponse({
        schema: publicBulkRunResultResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 409, 415, 429])
      .addPathParam({
        key: 'automation_id',
        value: request.automation_id,
      })
      .addHeaderParam({
        key: 'Idempotency-Key',
        value: request['Idempotency-Key'],
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request.body)
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicBulkRunResult>(_request);
  }

  /**
 * Preview selected rows and effective schedules without creating runs. Provide an IANA time zone and an explicit offset for local times skipped or repeated by a daylight saving transition. HTTP 200 can contain `valid: false`. Review the top-level and per-row errors before you [submit the same batch](https://app.tremi.ai/api/public/v1/#tag/automations/operation/automations_bulk_runs_create).
Minimum key scope is **Read/Run**.
 * @param {TremiApi.AutomationsBulkRunsValidateCreateRequest} request
 * @param {AutomationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicBulkRunPreview>} - 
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
 *     await client.automations.bulkRunsValidateCreate({
 *         automation_id: "automation_id",
 *         body: {
 *             timezone: "timezone",
 *             spacing: {},
 *             rows: [{
 *                 row_id: "row_id",
 *                 position: 1,
 *                 inputs: {
 *                     inputs: {}
 *                 }
 *             }],
 *             automation_version: 1
 *         }
 *     })
 */
  bulkRunsValidateCreate(
    request: TremiApi.AutomationsBulkRunsValidateCreateRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicBulkRunPreview> {
    return HttpResponsePromise.fromPromise(this.__bulkRunsValidateCreate(request, requestOptions));
  }
  private async __bulkRunsValidateCreate(
    request: TremiApi.AutomationsBulkRunsValidateCreateRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicBulkRunPreview>> {
    const resolvedConfig = this.getResolvedConfig(
      this.bulkRunsValidateCreateConfig,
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
      .setPath('/api/public/v1/automations/{automation_id}/bulk-runs/validate/')
      .setRequestSchema(publicBulkRunRequestRequest)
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
        schema: publicBulkRunPreviewResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 415, 429])
      .addPathParam({
        key: 'automation_id',
        value: request.automation_id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request.body)
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicBulkRunPreview>(_request);
  }

  /**
 * Read the published configuration and any saved draft. If no draft exists, `draft` is null. Copy the current `draft_revision` into `expected_draft_revision` when you save or publish an edit. Provider credentials are write-only.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.AutomationsConfigurationRetrieveRequest} request
 * @param {AutomationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.StrategyConfigurationState>} - 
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
 *     await client.automations.configurationRetrieve({
 *         automation_id: "automation_id"
 *     })
 */
  configurationRetrieve(
    request: TremiApi.AutomationsConfigurationRetrieveRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.StrategyConfigurationState> {
    return HttpResponsePromise.fromPromise(this.__configurationRetrieve(request, requestOptions));
  }
  private async __configurationRetrieve(
    request: TremiApi.AutomationsConfigurationRetrieveRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.StrategyConfigurationState>> {
    const resolvedConfig = this.getResolvedConfig(this.configurationRetrieveConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/api/public/v1/automations/{automation_id}/configuration/')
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
        schema: strategyConfigurationStateResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 406, 429])
      .addPathParam({
        key: 'automation_id',
        value: request.automation_id,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.StrategyConfigurationState>(_request);
  }

  /**
 * [Read the automation configuration](https://app.tremi.ai/api/public/v1/#tag/automations/operation/automations_configuration_retrieve) and copy its `draft_revision` into `expected_draft_revision`. Submit the reviewed draft under `configuration`. The published version stays available to live runs. If HTTP 409 reports that the draft changed, read it again and review the intervening edits before saving with the new revision.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.StrategyConfigurationSaveRequest} request
 * @param {AutomationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.StrategyConfigurationState>} - 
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
 *     await client.automations.configurationUpdate({
 *         automation_id: "automation_id",
 *         expected_draft_revision: 1,
 *         configuration: {
 *             config: {
 *                 inputs: [{
 *                     key: "key",
 *                     label: "label",
 *                     type: "string"
 *                 }],
 *                 trigger: {},
 *                 pursuit: {
 *                     destinations: {},
 *                     steps: [{}]
 *                 },
 *                 completion: {}
 *             }
 *         }
 *     })
 */
  configurationUpdate(
    request: TremiApi.StrategyConfigurationSaveRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.StrategyConfigurationState> {
    return HttpResponsePromise.fromPromise(this.__configurationUpdate(request, requestOptions));
  }
  private async __configurationUpdate(
    request: TremiApi.StrategyConfigurationSaveRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.StrategyConfigurationState>> {
    const resolvedConfig = this.getResolvedConfig(this.configurationUpdateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('PUT')
      .setPath('/api/public/v1/automations/{automation_id}/configuration/')
      .setRequestSchema(strategyConfigurationSaveRequestRequest)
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
        schema: strategyConfigurationStateResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 409, 415, 429])
      .addPathParam({
        key: 'automation_id',
        value: request.automation_id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        expected_draft_revision: request.expected_draft_revision,
        configuration: request.configuration,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.StrategyConfigurationState>(_request);
  }

  /**
 * Inspect the exact draft revision before publishing. Blocking warnings also appear in blockers. You can publish with advisory warnings when can_publish is true.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.ConfigurationDraftToken} request
 * @param {AutomationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.ConfigurationPreflight>} - 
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
 *     await client.automations.configurationPreflightCreate({
 *         automation_id: "automation_id",
 *         expected_draft_revision: 1
 *     })
 */
  configurationPreflightCreate(
    request: TremiApi.ConfigurationDraftToken,
    requestOptions?: AutomationsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.ConfigurationPreflight> {
    return HttpResponsePromise.fromPromise(
      this.__configurationPreflightCreate(request, requestOptions),
    );
  }
  private async __configurationPreflightCreate(
    request: TremiApi.ConfigurationDraftToken,
    requestOptions?: AutomationsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.ConfigurationPreflight>> {
    const resolvedConfig = this.getResolvedConfig(
      this.configurationPreflightCreateConfig,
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
      .setPath('/api/public/v1/automations/{automation_id}/configuration/preflight/')
      .setRequestSchema(configurationDraftTokenRequest)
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
        schema: configurationPreflightResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 415, 429])
      .addPathParam({
        key: 'automation_id',
        value: request.automation_id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ expected_draft_revision: request.expected_draft_revision })
      .build();
    return this.client.callWithRawResponse<TremiApi.ConfigurationPreflight>(_request);
  }

  /**
 * Publish the reviewed draft and optionally enable the automation.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.ConfigurationPublicationRequest} request
 * @param {AutomationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.StrategyConfigurationState>} - 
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
 *     await client.automations.configurationPublishCreate({
 *         automation_id: "automation_id",
 *         expected_draft_revision: 1,
 *         idempotency_key: "idempotency_key"
 *     })
 */
  configurationPublishCreate(
    request: TremiApi.ConfigurationPublicationRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.StrategyConfigurationState> {
    return HttpResponsePromise.fromPromise(
      this.__configurationPublishCreate(request, requestOptions),
    );
  }
  private async __configurationPublishCreate(
    request: TremiApi.ConfigurationPublicationRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.StrategyConfigurationState>> {
    const resolvedConfig = this.getResolvedConfig(
      this.configurationPublishCreateConfig,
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
      .setPath('/api/public/v1/automations/{automation_id}/configuration/publish/')
      .setRequestSchema(configurationPublicationRequestRequest)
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
        schema: strategyConfigurationStateResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 415, 429])
      .addPathParam({
        key: 'automation_id',
        value: request.automation_id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        expected_draft_revision: request.expected_draft_revision,
        idempotency_key: request.idempotency_key,
        activate: request.activate,
        dependency_versions: request.dependency_versions,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.StrategyConfigurationState>(_request);
  }

  /**
 * Retrieve the exact published configuration of this automation in your organization. Published versions remain available after later edits or disabling.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.AutomationsConfigurationVersionsRetrieveRequest} request
 * @param {AutomationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.StrategyConfigurationVersion>} - 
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
 *     await client.automations.configurationVersionsRetrieve({
 *         automation_id: "automation_id",
 *         version: 1
 *     })
 */
  configurationVersionsRetrieve(
    request: TremiApi.AutomationsConfigurationVersionsRetrieveRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.StrategyConfigurationVersion> {
    return HttpResponsePromise.fromPromise(
      this.__configurationVersionsRetrieve(request, requestOptions),
    );
  }
  private async __configurationVersionsRetrieve(
    request: TremiApi.AutomationsConfigurationVersionsRetrieveRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.StrategyConfigurationVersion>> {
    const resolvedConfig = this.getResolvedConfig(
      this.configurationVersionsRetrieveConfig,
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
      .setPath('/api/public/v1/automations/{automation_id}/configuration/versions/{version}/')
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
        schema: strategyConfigurationVersionResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 406, 429])
      .addPathParam({
        key: 'automation_id',
        value: request.automation_id,
      })
      .addPathParam({
        key: 'version',
        value: request.version,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.StrategyConfigurationVersion>(_request);
  }

  /**
 * Stop the automation from accepting new runs and return its updated state. Its published configuration remains available to read.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.AutomationsDisableCreateRequest} request
 * @param {AutomationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicAutomationDetail>} - 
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
 *     await client.automations.disableCreate({
 *         automation_id: "automation_id"
 *     })
 */
  disableCreate(
    request: TremiApi.AutomationsDisableCreateRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicAutomationDetail> {
    return HttpResponsePromise.fromPromise(this.__disableCreate(request, requestOptions));
  }
  private async __disableCreate(
    request: TremiApi.AutomationsDisableCreateRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicAutomationDetail>> {
    const resolvedConfig = this.getResolvedConfig(this.disableCreateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/automations/{automation_id}/disable/')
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
        schema: publicAutomationDetailResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 429])
      .addPathParam({
        key: 'automation_id',
        value: request.automation_id,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicAutomationDetail>(_request);
  }

  /**
 * Enable the reviewed published version so it can accept new runs. Resolve activation issues and confirm the expected version before submitting.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.StrategyActivationRequest} request
 * @param {AutomationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicAutomationDetail>} - 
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
 *     await client.automations.enableCreate({
 *         automation_id: "automation_id"
 *     })
 */
  enableCreate(
    request: TremiApi.StrategyActivationRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicAutomationDetail> {
    return HttpResponsePromise.fromPromise(this.__enableCreate(request, requestOptions));
  }
  private async __enableCreate(
    request: TremiApi.StrategyActivationRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicAutomationDetail>> {
    const resolvedConfig = this.getResolvedConfig(this.enableCreateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/automations/{automation_id}/enable/')
      .setRequestSchema(strategyActivationRequestRequest)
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
        schema: publicAutomationDetailResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 415, 429])
      .addPathParam({
        key: 'automation_id',
        value: request.automation_id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        expected_version: request.expected_version,
        dependency_versions: request.dependency_versions,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicAutomationDetail>(_request);
  }

  /**
 * Set caller-chosen metadata keys on this automation in any lifecycle state without changing the draft or published version. Each supplied value replaces its previous value in full. Omitted keys keep their values, and JSON null is stored as a value. Omitting metadata or sending an empty object returns the current metadata without changes.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.AutomationsMetadataPartialUpdateRequest} request
 * @param {AutomationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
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
 *     await client.automations.metadataPartialUpdate({
 *         automation_id: "automation_id",
 *         body: {}
 *     })
 */
  metadataPartialUpdate(
    request: TremiApi.AutomationsMetadataPartialUpdateRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.RunMetadataPatch> {
    return HttpResponsePromise.fromPromise(this.__metadataPartialUpdate(request, requestOptions));
  }
  private async __metadataPartialUpdate(
    request: TremiApi.AutomationsMetadataPartialUpdateRequest,
    requestOptions?: AutomationsClient.RequestOptions,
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
        .setPath('/api/public/v1/automations/{automation_id}/metadata/')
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
          key: 'automation_id',
          value: request.automation_id,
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
 * Start or schedule a run of an enabled automation. [Get the enabled automation](https://app.tremi.ai/api/public/v1/#tag/automations/operation/automations_retrieve) for its published input names, types and required values. Send those values in `inputs`. Optional metadata stores caller-chosen keys and JSON values for matching in later reads.
Keep the same `Idempotency-Key`, inputs, scheduled time, and metadata when retrying a submission. A newly accepted run returns HTTP 201 with `Idempotent-Replay: false`. An exact retry returns the original run receipt with HTTP 200 and `Idempotent-Replay: true`. Reusing the idempotency key for a different run request in the same scope returns HTTP 409. The scope is specific to the automation and the organization API key's identity. Rotating the existing key's secret preserves that identity. A different API key, even for the same organization, can start a duplicate run.

Minimum key scope is **Read/Run**.
 * @param {TremiApi.PublicAutomationRunRequest} request
 * @param {AutomationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicAutomationRunReceipt>} - The automation run receipt. A replay returns the original receipt.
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
 *     await client.automations.runsCreate({
 *         automation_id: "automation_id",
 *         "Idempotency-Key": "Idempotency-Key",
 *         inputs: {
 *             inputs: {}
 *         }
 *     })
 */
  runsCreate(
    request: TremiApi.PublicAutomationRunRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicAutomationRunReceipt> {
    return HttpResponsePromise.fromPromise(this.__runsCreate(request, requestOptions));
  }
  private async __runsCreate(
    request: TremiApi.PublicAutomationRunRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicAutomationRunReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.runsCreateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/automations/{automation_id}/runs/')
      .setRequestSchema(publicAutomationRunRequestRequest)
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
        schema: publicAutomationRunReceiptResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .addResponse({
        schema: publicAutomationRunReceiptResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 409, 415, 429])
      .addPathParam({
        key: 'automation_id',
        value: request.automation_id,
      })
      .addHeaderParam({
        key: 'Idempotency-Key',
        value: request['Idempotency-Key'],
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        inputs: request.inputs,
        metadata: request.metadata,
        scheduled_at: request.scheduled_at,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicAutomationRunReceipt>(_request);
  }

  /**
 * Use the current published version and a key from published_steps for a published test. A draft requires **Read / Run / Create**, including after an exact promotion. Use the draft revision from Get configuration. For an initial saved workflow without a shared draft or publication, also send the automation version as expected_initial_version. A replaced or discarded draft and a superseded publication return HTTP 409. Send the exact reviewed source, inputs and digest. This creates a real, immediately due provider dispatch and may incur costs. Acceptance confirms work was created. Check the run and its attempts for delivery. For an uncertain outcome, retry the identical request with the same Idempotency-Key. HTTP 201 accepts new work and HTTP 200 replays an accepted request even after an edit. Reusing the same key for a different request returns HTTP 409.
Minimum key scope is **Read/Run**.
 * @param {TremiApi.StrategyTestDispatch} request
 * @param {AutomationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicTestDispatchReceipt>} - 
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
 *     await client.automations.testDispatchCreate({
 *         automation_id: "automation_id",
 *         "Idempotency-Key": "Idempotency-Key",
 *         inputs: {
 *             inputs: {}
 *         },
 *         pursuit_step_key: "pursuit_step_key",
 *         expected_preview_digest: "expected_preview_digest"
 *     })
 */
  testDispatchCreate(
    request: TremiApi.StrategyTestDispatch,
    requestOptions?: AutomationsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicTestDispatchReceipt> {
    return HttpResponsePromise.fromPromise(this.__testDispatchCreate(request, requestOptions));
  }
  private async __testDispatchCreate(
    request: TremiApi.StrategyTestDispatch,
    requestOptions?: AutomationsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicTestDispatchReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.testDispatchCreateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/automations/{automation_id}/test-dispatch/')
      .setRequestSchema(strategyTestDispatchRequest)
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
        schema: publicTestDispatchReceiptResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .addResponse({
        schema: publicTestDispatchReceiptResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 409, 415, 429])
      .addPathParam({
        key: 'automation_id',
        value: request.automation_id,
      })
      .addHeaderParam({
        key: 'Idempotency-Key',
        value: request['Idempotency-Key'],
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        inputs: request.inputs,
        pursuit_step_key: request.pursuit_step_key,
        expected_draft_revision: request.expected_draft_revision,
        expected_published_version: request.expected_published_version,
        expected_initial_version: request.expected_initial_version,
        expected_preview_digest: request.expected_preview_digest,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicTestDispatchReceipt>(_request);
  }

  /**
 * Use the current published version and a key from published_steps for a published test. A draft requires **Read / Run / Create**, including after an exact promotion. Use the draft revision from Get configuration. For an initial saved workflow without a shared draft or publication, also send the automation version as expected_initial_version. A replaced or discarded draft and a superseded publication return HTTP 409. Omit inputs to discover the selected fields. Supply inputs to resolve sender, recipient, email copies and content using delivery rules. A preview creates no work and contacts no provider. Review the result before submitting its digest to the test dispatch operation.
Minimum key scope is **Read/Run**.
 * @param {TremiApi.StrategyTestPreview} request
 * @param {AutomationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicTestPreviewResult>} - 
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
 *     await client.automations.testPreviewCreate({
 *         automation_id: "automation_id",
 *         pursuit_step_key: "pursuit_step_key"
 *     })
 */
  testPreviewCreate(
    request: TremiApi.StrategyTestPreview,
    requestOptions?: AutomationsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicTestPreviewResult> {
    return HttpResponsePromise.fromPromise(this.__testPreviewCreate(request, requestOptions));
  }
  private async __testPreviewCreate(
    request: TremiApi.StrategyTestPreview,
    requestOptions?: AutomationsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicTestPreviewResult>> {
    const resolvedConfig = this.getResolvedConfig(this.testPreviewCreateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/automations/{automation_id}/test-preview/')
      .setRequestSchema(strategyTestPreviewRequest)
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
        schema: publicTestPreviewResultResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 409, 415, 429])
      .addPathParam({
        key: 'automation_id',
        value: request.automation_id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        inputs: request.inputs,
        pursuit_step_key: request.pursuit_step_key,
        expected_draft_revision: request.expected_draft_revision,
        expected_published_version: request.expected_published_version,
        expected_initial_version: request.expected_initial_version,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicTestPreviewResult>(_request);
  }

  /**
 * Find eligible organization resources for a draft. To discover incoming analysis fields, choose a phone_number slot with channel call or chat. Use a returned field's name as parameter_key and inbound_conversation as the condition's step_key.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.DraftSetupOptions} request
 * @param {AutomationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicDraftSetupOption[]>} - 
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
 *     await client.automations.setupOptionsCreate({
 *         slot: {
 *             key: "key",
 *             label: "label",
 *             kind: "connection"
 *         }
 *     })
 */
  setupOptionsCreate(
    request: TremiApi.DraftSetupOptions,
    requestOptions?: AutomationsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicDraftSetupOption[]> {
    return HttpResponsePromise.fromPromise(this.__setupOptionsCreate(request, requestOptions));
  }
  private async __setupOptionsCreate(
    request: TremiApi.DraftSetupOptions,
    requestOptions?: AutomationsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicDraftSetupOption[]>> {
    const resolvedConfig = this.getResolvedConfig(this.setupOptionsCreateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/automations/setup-options/')
      .setRequestSchema(draftSetupOptionsRequest)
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
        schema: core.cast.list(publicDraftSetupOptionResponse),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 415, 429, 503])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicDraftSetupOption[]>(_request);
  }

  /**
 * Check and normalize a proposed automation without saving it. To configure analysis from an incoming Call or Chat, use `inbound_conversation` as the step key and choose a finding from `incoming_analysis_fields` returned by setup options. Use a typed analysis finding to establish human participation or confirmation. A Call can be answered and reach voicemail. A valid result means the draft can be saved. Review warnings using their dot-separated field paths. Resolve each warning with blocks_publication set to true before publishing or enabling. Independent checks can report additional findings while setup is still pending. For configured actions, validation can read provider input fields using the saved capability settings without executing the action. Invalid mappings or unavailable provider metadata can produce advisory warnings, which do not prevent either operation. Repair structural errors using the returned field path, then review the normalized draft and obtain user approval.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.StrategyValidationRequest} request
 * @param {AutomationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.StrategyValidationResponse>} - 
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
 *     await client.automations.validateCreate({
 *         config: {
 *             inputs: [{
 *                 key: "key",
 *                 label: "label",
 *                 type: "string"
 *             }],
 *             trigger: {},
 *             pursuit: {
 *                 destinations: {},
 *                 steps: [{}]
 *             },
 *             completion: {}
 *         }
 *     })
 */
  validateCreate(
    request: TremiApi.StrategyValidationRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.StrategyValidationResponse> {
    return HttpResponsePromise.fromPromise(this.__validateCreate(request, requestOptions));
  }
  private async __validateCreate(
    request: TremiApi.StrategyValidationRequest,
    requestOptions?: AutomationsClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.StrategyValidationResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.validateCreateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/automations/validate/')
      .setRequestSchema(strategyValidationRequestRequest)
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
        schema: strategyValidationResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 415, 429, 503])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<TremiApi.StrategyValidationResponse>(_request);
  }
}
