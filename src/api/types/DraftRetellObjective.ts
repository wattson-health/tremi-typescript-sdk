import * as core from '../../core';
import {
  DraftRetellObjectiveConnectionId,
  draftRetellObjectiveConnectionId,
  draftRetellObjectiveConnectionIdRequest,
  draftRetellObjectiveConnectionIdResponse,
} from './DraftRetellObjectiveConnectionId';
import {
  DraftRetellObjectiveAgentId,
  draftRetellObjectiveAgentId,
  draftRetellObjectiveAgentIdRequest,
  draftRetellObjectiveAgentIdResponse,
} from './DraftRetellObjectiveAgentId';
import {
  DraftRetellObjectiveAgentVersion,
  draftRetellObjectiveAgentVersion,
  draftRetellObjectiveAgentVersionRequest,
  draftRetellObjectiveAgentVersionResponse,
} from './DraftRetellObjectiveAgentVersion';
import {
  DraftRetellObjectiveAgentTag,
  draftRetellObjectiveAgentTag,
  draftRetellObjectiveAgentTagRequest,
  draftRetellObjectiveAgentTagResponse,
} from './DraftRetellObjectiveAgentTag';

/**
 * Retain customer-owned agent selections that have not been resolved yet.
 */
export interface DraftRetellObjective {
  /** UUID of the saved provider connection that authorizes this operation. */
  connection_id: DraftRetellObjectiveConnectionId;
  /** Provider identifier for the Retell agent that will handle the selected channel. */
  agent_id: DraftRetellObjectiveAgentId;
  /** Numbered Retell agent version, when an explicit version is selected or recorded. */
  agent_version?: DraftRetellObjectiveAgentVersion | null;
  /** Retell agent release tag to use when resolving a deployed version. */
  agent_tag?: DraftRetellObjectiveAgentTag | null;
}

export namespace DraftRetellObjective {
  export type ConnectionId = DraftRetellObjectiveConnectionId;
  export type AgentId = DraftRetellObjectiveAgentId;
  export type AgentVersion = DraftRetellObjectiveAgentVersion;
  export type AgentTag = DraftRetellObjectiveAgentTag;
}

/**
 * Cast schema for the DraftRetellObjective model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const draftRetellObjective = core.cast.identity<DraftRetellObjective>();

/**
 * Cast schema for mapping API responses to the DraftRetellObjective application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const draftRetellObjectiveResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'connection_id',
      'agent_id',
      'agent_version',
      'agent_tag',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      connection_id: raw['connection_id'],
      agent_id: raw['agent_id'],
      agent_version: raw['agent_version'],
      agent_tag: raw['agent_tag'],
    };
  },
  ['connection_id', 'agent_id'],
);

/**
 * Cast schema for mapping the DraftRetellObjective application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const draftRetellObjectiveRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      connection_id: raw['connection_id'],
      agent_id: raw['agent_id'],
      agent_version: raw['agent_version'],
      agent_tag: raw['agent_tag'],
    };
  },
  ['connection_id', 'agent_id'],
);
