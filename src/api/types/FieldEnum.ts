import * as core from '../../core';

export const FieldEnum = {
  ExecutionDepth: 'execution_depth',
  LinkingLimit: 'linking_limit',
  IsLastWorkflow: 'is_last_workflow',
  AgentName: 'agent_name',
  KnowledgeBase: 'knowledge_base',
  TransferPhoneNumber: 'transfer_phone_number',
  UserResponded: 'user_responded',
  CallAnswered: 'call_answered',
  ReachedVoicemail: 'reached_voicemail',
  ChatEnded: 'chat_ended',
  OutreachStoppedByInbound: 'outreach_stopped_by_inbound',
  ReplacementWorkflowStarted: 'replacement_workflow_started',
} as const;

export type FieldEnum = (typeof FieldEnum)[keyof typeof FieldEnum];

export const fieldEnum = core.cast.identity<FieldEnum>();
