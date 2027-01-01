import { TremiApiEnvironment } from './http/environment';
import {
  BaseClientOptions,
  BaseRequestOptions,
  NormalizedClientOptions,
  core,
  normalizeClientOptions,
} from './http/types';
import { Supplier } from './http/utils/supplier';
import { makePassthroughRequest } from './http/utils/passthrough-request';
import { resolveAuthHeaders } from './http/auth';
import { RUNTIME } from './http/utils/runtime';
import { ActionsClient } from './api/resources/actions';
import { AiClient } from './api/resources/ai';
import { AutomationsClient } from './api/resources/automations';
import { CapabilitiesClient } from './api/resources/capabilities';
import { CommunicationRecordsClient } from './api/resources/communicationRecords';
import { ConfiguredCapabilitiesClient } from './api/resources/configuredCapabilities';
import { ConnectionsClient } from './api/resources/connections';
import { OrganizationClient } from './api/resources/organization';
import { PipedreamClient } from './api/resources/pipedream';
import { RecipesClient } from './api/resources/recipes';
import { RunGroupsClient } from './api/resources/runGroups';
import { RunsClient } from './api/resources/runs';

export declare namespace TremiApiClient {
  export type Options = BaseClientOptions;
  export interface RequestOptions extends BaseRequestOptions {}
}

import { TremiEvents } from './events';
import { bearerToken, setRequestHeader } from './tremi-environment';
import { resolveHeaders } from './http/utils/supplier';

export class TremiApiClient {
  private _events?: TremiEvents;

  public get events(): TremiEvents {
    return (this._events ??= new TremiEvents(
      () => Supplier.get(this._options.baseUrl ?? this._options.environment),
      async () => {
        const headers = new Headers();
        for (const [name, value] of Object.entries(await resolveHeaders(this._options.headers) ?? {})) setRequestHeader(headers, name, value);
        const auth = await resolveAuthHeaders(this._options, () => Supplier.get(this._options.token), 'Bearer');
        for (const [name, value] of Object.entries(auth)) setRequestHeader(headers, name, value);
        return bearerToken(headers);
      },
    ));
  }
  protected readonly _options: NormalizedClientOptions<BaseClientOptions>;

  protected _actions: ActionsClient | undefined;

  protected _ai: AiClient | undefined;

  protected _automations: AutomationsClient | undefined;

  protected _capabilities: CapabilitiesClient | undefined;

  protected _communicationRecords: CommunicationRecordsClient | undefined;

  protected _configuredCapabilities: ConfiguredCapabilitiesClient | undefined;

  protected _connections: ConnectionsClient | undefined;

  protected _organization: OrganizationClient | undefined;

  protected _pipedream: PipedreamClient | undefined;

  protected _recipes: RecipesClient | undefined;

  protected _runGroups: RunGroupsClient | undefined;

  protected _runs: RunsClient | undefined;

  constructor(options: BaseClientOptions) {
    this._options = normalizeClientOptions(options);
  }

  public get actions(): ActionsClient {
    return (this._actions ??= new ActionsClient(this._options));
  }

  public get ai(): AiClient {
    return (this._ai ??= new AiClient(this._options));
  }

  public get automations(): AutomationsClient {
    return (this._automations ??= new AutomationsClient(this._options));
  }

  public get capabilities(): CapabilitiesClient {
    return (this._capabilities ??= new CapabilitiesClient(this._options));
  }

  public get communicationRecords(): CommunicationRecordsClient {
    return (this._communicationRecords ??= new CommunicationRecordsClient(this._options));
  }

  public get configuredCapabilities(): ConfiguredCapabilitiesClient {
    return (this._configuredCapabilities ??= new ConfiguredCapabilitiesClient(this._options));
  }

  public get connections(): ConnectionsClient {
    return (this._connections ??= new ConnectionsClient(this._options));
  }

  public get organization(): OrganizationClient {
    return (this._organization ??= new OrganizationClient(this._options));
  }

  public get pipedream(): PipedreamClient {
    return (this._pipedream ??= new PipedreamClient(this._options));
  }

  public get recipes(): RecipesClient {
    return (this._recipes ??= new RecipesClient(this._options));
  }

  public get runGroups(): RunGroupsClient {
    return (this._runGroups ??= new RunGroupsClient(this._options));
  }

  public get runs(): RunsClient {
    return (this._runs ??= new RunsClient(this._options));
  }

  /**
   * Escape hatch for calling an endpoint this SDK doesn't wrap: resolves `input` against the
   * configured baseUrl/environment, applies the SDK's default headers, auth, timeout, and retry
   * policy, and returns the raw `Response` — no request/response schema validation.
   */
  public async fetch(
    input: Request | string | URL,
    init?: RequestInit,
    requestOptions?: core.PassthroughRequest.RequestOptions,
  ): Promise<Response> {
    const resolvedAuthHeaders = await resolveAuthHeaders(
      this._options,
      async () => await Supplier.get(this._options.token),
      'Bearer',
    );
    const identityHeaders = {
      'X-Fern-Language': 'JavaScript',
      'X-Fern-SDK-Name': '@wattson-health/tremi-sdk',
      'X-Fern-SDK-Version': '0.1.0',
      'User-Agent': '@wattson-health/tremi-sdk/0.1.0',
      'X-Fern-Runtime': RUNTIME.type,
      ...(RUNTIME.version !== undefined ? { 'X-Fern-Runtime-Version': RUNTIME.version } : {}),
    };
    return makePassthroughRequest(
      input,
      init,
      {
        baseUrl: this._options.baseUrl ?? this._options.environment,
        headers: { ...identityHeaders, ...this._options.headers },
        authHeaders: {
          ...resolvedAuthHeaders,
        },
        timeoutInSeconds: this._options.timeoutInSeconds,
        maxRetries: this._options.maxRetries,
        fetch: this._options.fetch,
        logging: this._options.logging,
      },
      requestOptions,
    );
  }
}
