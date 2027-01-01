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
import { StrategyRecipeList, strategyRecipeListResponse } from '../../../types/StrategyRecipeList';
import { ApiErrorDetail } from '../../../types/ApiErrorDetail';
import { PublicApiSuspensionError } from '../../../types/PublicApiSuspensionError';
import { StrategyRecipe, strategyRecipeResponse } from '../../../types/StrategyRecipe';
import {
  RecipeSlotOptionsRequest,
  StrategyRecipeCopy,
  StrategyRecipePrepare,
  StrategyRecipeRetrieveRequest,
} from './requests';
import { strategyRecipeCopyRequest } from '../types/StrategyRecipeCopy';
import {
  PublicAutomationDetail,
  publicAutomationDetailResponse,
} from '../../../types/PublicAutomationDetail';
import { RecipesCreateBadRequestResponse } from '../types/RecipesCreateBadRequestResponse';
import { RecipesCreateForbiddenResponse } from '../types/RecipesCreateForbiddenResponse';
import { strategyRecipePrepareRequest } from '../types/StrategyRecipePrepare';
import { RecipePrepared, recipePreparedResponse } from '../../../types/RecipePrepared';
import { RecipesPrepareCreateBadRequestResponse } from '../types/RecipesPrepareCreateBadRequestResponse';
import { RecipesPrepareCreateForbiddenResponse } from '../types/RecipesPrepareCreateForbiddenResponse';
import { recipeSlotOptionsRequestRequest } from '../types/RecipeSlotOptionsRequest';
import { RecipeSlotOption, recipeSlotOptionResponse } from '../../../types/RecipeSlotOption';
import { RecipesSlotOptionsCreateBadRequestResponse } from '../types/RecipesSlotOptionsCreateBadRequestResponse';
import { RecipesSlotOptionsCreateForbiddenResponse } from '../types/RecipesSlotOptionsCreateForbiddenResponse';

export declare namespace RecipesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Recipes operations.
 * Provides methods to interact with Recipes-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class RecipesClient extends BaseService {
  protected strategyRecipeListConfig?: Partial<BaseClientOptions>;

  protected strategyRecipeRetrieveConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected prepareCreateConfig?: Partial<BaseClientOptions>;

  protected slotOptionsCreateConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for strategyRecipeList.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setStrategyRecipeListConfig(config: Partial<BaseClientOptions>): this {
    this.strategyRecipeListConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for strategyRecipeRetrieve.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setStrategyRecipeRetrieveConfig(config: Partial<BaseClientOptions>): this {
    this.strategyRecipeRetrieveConfig = config;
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
   * Sets method-level configuration for prepareCreate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setPrepareCreateConfig(config: Partial<BaseClientOptions>): this {
    this.prepareCreateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for slotOptionsCreate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSlotOptionsCreateConfig(config: Partial<BaseClientOptions>): this {
    this.slotOptionsCreateConfig = config;
    return this;
  }

  /**
 * Browse published recipes your organization can use to build an automation.
Minimum key scope is **Read**.
 * @param {RecipesClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.StrategyRecipeList>} - 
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
 *     await client.recipes.strategyRecipeList()
 */
  strategyRecipeList(
    requestOptions?: RecipesClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.StrategyRecipeList> {
    return HttpResponsePromise.fromPromise(this.__strategyRecipeList(requestOptions));
  }
  private async __strategyRecipeList(
    requestOptions?: RecipesClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.StrategyRecipeList>> {
    const resolvedConfig = this.getResolvedConfig(this.strategyRecipeListConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/api/public/v1/recipes/')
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
        schema: strategyRecipeListResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 406, 429])
      .build();
    return this.client.callWithRawResponse<TremiApi.StrategyRecipeList>(_request);
  }

  /**
 * Read the current published version of a recipe available to your organization. The response includes its key, version, name, category and a `document` with the automation template, setup slots and provenance. Use the key and version when finding compatible resources, previewing bindings or creating a draft.
Minimum key scope is **Read**.
 * @param {TremiApi.StrategyRecipeRetrieveRequest} request
 * @param {RecipesClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.StrategyRecipe>} - 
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
 *     await client.recipes.strategyRecipeRetrieve({
 *         recipe_key: "recipe_key"
 *     })
 */
  strategyRecipeRetrieve(
    request: TremiApi.StrategyRecipeRetrieveRequest,
    requestOptions?: RecipesClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.StrategyRecipe> {
    return HttpResponsePromise.fromPromise(this.__strategyRecipeRetrieve(request, requestOptions));
  }
  private async __strategyRecipeRetrieve(
    request: TremiApi.StrategyRecipeRetrieveRequest,
    requestOptions?: RecipesClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.StrategyRecipe>> {
    const resolvedConfig = this.getResolvedConfig(
      this.strategyRecipeRetrieveConfig,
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
      .setPath('/api/public/v1/recipes/{recipe_key}/')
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
        schema: strategyRecipeResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 406, 429])
      .addPathParam({
        key: 'recipe_key',
        value: request.recipe_key,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.StrategyRecipe>(_request);
  }

  /**
 * Create an independent organization draft after binding validation.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.StrategyRecipeCopy} request
 * @param {RecipesClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.PublicAutomationDetail>} - 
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
 *     await client.recipes.create({
 *         recipe_key: "recipe_key",
 *         version: 1
 *     })
 */
  create(
    request: TremiApi.StrategyRecipeCopy,
    requestOptions?: RecipesClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.PublicAutomationDetail> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: TremiApi.StrategyRecipeCopy,
    requestOptions?: RecipesClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.PublicAutomationDetail>> {
    const resolvedConfig = this.getResolvedConfig(this.createConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/recipes/{recipe_key}/')
      .setRequestSchema(strategyRecipeCopyRequest)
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
        status: 201,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 409, 415, 429, 503])
      .addPathParam({
        key: 'recipe_key',
        value: request.recipe_key,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        version: request.version,
        bindings: request.bindings,
        setup: request.setup,
        creation_key: request.creation_key,
        name: request.name,
        description: request.description,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.PublicAutomationDetail>(_request);
  }

  /**
 * Validate the selected version and every organization-owned binding.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.StrategyRecipePrepare} request
 * @param {RecipesClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.RecipePrepared>} - 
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
 *     await client.recipes.prepareCreate({
 *         recipe_key: "recipe_key",
 *         version: 1
 *     })
 */
  prepareCreate(
    request: TremiApi.StrategyRecipePrepare,
    requestOptions?: RecipesClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.RecipePrepared> {
    return HttpResponsePromise.fromPromise(this.__prepareCreate(request, requestOptions));
  }
  private async __prepareCreate(
    request: TremiApi.StrategyRecipePrepare,
    requestOptions?: RecipesClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.RecipePrepared>> {
    const resolvedConfig = this.getResolvedConfig(this.prepareCreateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/recipes/{recipe_key}/prepare/')
      .setRequestSchema(strategyRecipePrepareRequest)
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
        schema: recipePreparedResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 409, 415, 429, 503])
      .addPathParam({
        key: 'recipe_key',
        value: request.recipe_key,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ version: request.version, bindings: request.bindings, setup: request.setup })
      .build();
    return this.client.callWithRawResponse<TremiApi.RecipePrepared>(_request);
  }

  /**
 * Resolve dependencies using the same scoped choices as preparation.
Minimum key scope is **Read/Run/Create**.
 * @param {TremiApi.RecipeSlotOptionsRequest} request
 * @param {RecipesClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<TremiApi.RecipeSlotOption[]>} - 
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
 *     await client.recipes.slotOptionsCreate({
 *         recipe_key: "recipe_key",
 *         version: 1,
 *         slot: "slot"
 *     })
 */
  slotOptionsCreate(
    request: TremiApi.RecipeSlotOptionsRequest,
    requestOptions?: RecipesClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.RecipeSlotOption[]> {
    return HttpResponsePromise.fromPromise(this.__slotOptionsCreate(request, requestOptions));
  }
  private async __slotOptionsCreate(
    request: TremiApi.RecipeSlotOptionsRequest,
    requestOptions?: RecipesClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.RecipeSlotOption[]>> {
    const resolvedConfig = this.getResolvedConfig(this.slotOptionsCreateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/api/public/v1/recipes/{recipe_key}/slot-options/')
      .setRequestSchema(recipeSlotOptionsRequestRequest)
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
        schema: core.cast.list(recipeSlotOptionResponse),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 406, 409, 415, 429, 503])
      .addPathParam({
        key: 'recipe_key',
        value: request.recipe_key,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ version: request.version, slot: request.slot, bindings: request.bindings })
      .build();
    return this.client.callWithRawResponse<TremiApi.RecipeSlotOption[]>(_request);
  }
}
