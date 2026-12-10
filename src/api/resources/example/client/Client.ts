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
  SyntheticSdkProbeResponse,
  syntheticSdkProbeResponseResponse,
} from '../types/SyntheticSdkProbeResponse';

export declare namespace ExampleClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Example operations.
 * Provides methods to interact with Example-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ExampleClient extends BaseService {
  protected syntheticSdkProbeConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for syntheticSdkProbe.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSyntheticSdkProbeConfig(config: Partial<BaseClientOptions>): this {
    this.syntheticSdkProbeConfig = config;
    return this;
  }

  /**
   *
   * @param {ExampleClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<TremiApi.SyntheticSdkProbeResponse>} - Synthetic success.
   *
   * @throws {@link errors.TremiApiError}
   * @throws {@link errors.TremiApiTimeoutError}
   *
   * @example
   *     await client.example.syntheticSdkProbe()
   */
  syntheticSdkProbe(
    requestOptions?: ExampleClient.RequestOptions,
  ): HttpResponsePromise<TremiApi.SyntheticSdkProbeResponse> {
    return HttpResponsePromise.fromPromise(this.__syntheticSdkProbe(requestOptions));
  }
  private async __syntheticSdkProbe(
    requestOptions?: ExampleClient.RequestOptions,
  ): Promise<WithRawResponse<TremiApi.SyntheticSdkProbeResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.syntheticSdkProbeConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/__tremi_sdk_example__/')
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
        schema: syntheticSdkProbeResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .build();
    return this.client.callWithRawResponse<TremiApi.SyntheticSdkProbeResponse>(_request);
  }
}
