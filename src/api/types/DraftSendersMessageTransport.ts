import * as core from '../../core';
import {
  StrategyWattsonMessageTransportSchema as _StrategyWattsonMessageTransportSchema,
  strategyWattsonMessageTransportSchema,
  strategyWattsonMessageTransportSchemaRequest,
  strategyWattsonMessageTransportSchemaResponse,
} from './StrategyWattsonMessageTransportSchema';
import {
  DraftTwilioTransport as _DraftTwilioTransport,
  draftTwilioTransport,
  draftTwilioTransportRequest,
  draftTwilioTransportResponse,
} from './DraftTwilioTransport';

/**
 * Cast schema for the DraftSendersMessageTransport model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const draftSendersMessageTransport = core.cast.identity<DraftSendersMessageTransport>();

export type DraftSendersMessageTransport =
  | DraftSendersMessageTransport.Wattson
  | DraftSendersMessageTransport.Twilio;

export namespace DraftSendersMessageTransport {
  export interface Wattson extends _StrategyWattsonMessageTransportSchema {
    provider: 'wattson';
  }
  export interface Twilio extends _DraftTwilioTransport {
    provider: 'twilio';
  }
}

export const draftSendersMessageTransportResponse =
  core.cast.identity<DraftSendersMessageTransport>();

export const draftSendersMessageTransportRequest =
  core.cast.identity<DraftSendersMessageTransport>();
