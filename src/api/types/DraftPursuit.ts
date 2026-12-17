import * as core from '../../core';
import {
  StrategyBusinessHoursSchema,
  strategyBusinessHoursSchema,
  strategyBusinessHoursSchemaRequest,
  strategyBusinessHoursSchemaResponse,
} from './StrategyBusinessHoursSchema';
import {
  StrategyContactHoursSchema,
  strategyContactHoursSchema,
  strategyContactHoursSchemaRequest,
  strategyContactHoursSchemaResponse,
} from './StrategyContactHoursSchema';
import {
  StrategyPursuitDestinationsSchema,
  strategyPursuitDestinationsSchema,
  strategyPursuitDestinationsSchemaRequest,
  strategyPursuitDestinationsSchemaResponse,
} from './StrategyPursuitDestinationsSchema';
import {
  DraftSenders,
  draftSenders,
  draftSendersRequest,
  draftSendersResponse,
} from './DraftSenders';
import {
  DraftPursuitStepsItem,
  draftPursuitStepsItem,
  draftPursuitStepsItemRequest,
  draftPursuitStepsItemResponse,
} from './DraftPursuitStepsItem';
import {
  DraftPursuitStopConditionsItem,
  draftPursuitStopConditionsItem,
  draftPursuitStopConditionsItemRequest,
  draftPursuitStopConditionsItemResponse,
} from './DraftPursuitStopConditionsItem';
import { DraftPursuitSteps } from './DraftPursuitSteps';
import { DraftPursuitStopConditions } from './DraftPursuitStopConditions';

/**
 * Preserve the full cadence and pending stop events during authoring.
 */
export interface DraftPursuit {
  /** Weekly hours policy that constrains when the automation can start outreach. */
  business_hours?: StrategyBusinessHoursSchema | null;
  /** Recipient-local hours that can adjust the first eligible outreach time. */
  contact_hours?: StrategyContactHoursSchema | null;
  /** Reference the shared recipients frozen onto a Communication sequence.

Communication owns one phone recipient for Call, Chat, and Message dispatches
and one email recipient for Email dispatches. Strategy mirrors that contract
instead of allowing individual pursuit steps to select different recipients.

Fields:
  phone_number_input: Required phone-number input used by every phone-based
    pursuit step, or ``None`` when the sequence has no such step.
  email_input: Required email input used by every email pursuit step, or
    ``None`` when the sequence has no email step. */
  destinations: StrategyPursuitDestinationsSchema;
  /** Allow unfinished sender selections without falling back to another account. */
  senders?: DraftSenders;
  /** Ordered outreach attempts by channel. Use an empty list for an incoming-only automation and omit the outbound objective. */
  steps: DraftPursuitStepsItem[];
  /** Any matching rule can stop remaining pursuit after completion is checked. Already-started attempts can finish. Independent actions and completion retain their own rules. */
  stop_conditions?: DraftPursuitStopConditionsItem[];
}

export namespace DraftPursuit {
  export type Steps = DraftPursuitSteps;
  export namespace Steps {
    export type Item = DraftPursuitStepsItem;
  }
  export type StopConditions = DraftPursuitStopConditions;
  export namespace StopConditions {
    export type Item = DraftPursuitStopConditionsItem;
  }
}

/**
 * Cast schema for the DraftPursuit model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const draftPursuit = core.cast.identity<DraftPursuit>();

/**
 * Cast schema for mapping API responses to the DraftPursuit application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const draftPursuitResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'business_hours',
      'contact_hours',
      'destinations',
      'senders',
      'steps',
      'stop_conditions',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      business_hours:
        raw['business_hours'] == null
          ? raw['business_hours']
          : strategyBusinessHoursSchemaResponse.parse(raw['business_hours']),
      contact_hours:
        raw['contact_hours'] == null
          ? raw['contact_hours']
          : strategyContactHoursSchemaResponse.parse(raw['contact_hours']),
      destinations:
        raw['destinations'] == null
          ? raw['destinations']
          : strategyPursuitDestinationsSchemaResponse.parse(raw['destinations']),
      senders: raw['senders'] == null ? raw['senders'] : draftSendersResponse.parse(raw['senders']),
      steps: raw['steps'],
      stop_conditions: raw['stop_conditions'],
    };
  },
  ['destinations', 'steps'],
);

/**
 * Cast schema for mapping the DraftPursuit application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const draftPursuitRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      business_hours:
        raw['business_hours'] == null
          ? raw['business_hours']
          : strategyBusinessHoursSchemaRequest.parse(raw['business_hours']),
      contact_hours:
        raw['contact_hours'] == null
          ? raw['contact_hours']
          : strategyContactHoursSchemaRequest.parse(raw['contact_hours']),
      destinations:
        raw['destinations'] == null
          ? raw['destinations']
          : strategyPursuitDestinationsSchemaRequest.parse(raw['destinations']),
      senders: raw['senders'] == null ? raw['senders'] : draftSendersRequest.parse(raw['senders']),
      steps: raw['steps'],
      stop_conditions: raw['stop_conditions'],
    };
  },
  ['destinations', 'steps'],
);
