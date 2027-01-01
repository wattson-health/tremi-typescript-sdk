import * as core from '../../core';
import {
  ConversationStep as _ConversationStep,
  conversationStep,
  conversationStepRequest,
  conversationStepResponse,
} from './ConversationStep';
import {
  EmailStep as _EmailStep,
  emailStep,
  emailStepRequest,
  emailStepResponse,
} from './EmailStep';
import { SmsStep as _SmsStep, smsStep, smsStepRequest, smsStepResponse } from './SmsStep';

/**
 * Cast schema for the StepShape model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const stepShape = core.cast.identity<StepShape>();

/**
 * Only the editable content of the selected communication.
 */
export type StepShape = StepShape.AiChat | StepShape.Call | StepShape.Email | StepShape.Sms;

export namespace StepShape {
  export interface AiChat extends _ConversationStep {
    channel: 'ai_chat';
  }
  export interface Call extends _ConversationStep {
    channel: 'call';
  }
  export interface Email extends _EmailStep {
    channel: 'email';
  }
  export interface Sms extends _SmsStep {
    channel: 'sms';
  }
}

export const stepShapeResponse = core.cast.identity<StepShape>();

export const stepShapeRequest = core.cast.identity<StepShape>();
