import * as core from '../../core';

export const StrategyInboundInputSchemaSourceEnum = {
  ContactPhoneNumber: 'contact_phone_number',
  OrganizationPhoneNumber: 'organization_phone_number',
  MessageBody: 'message_body',
  AnalysisParameter: 'analysis_parameter',
  Literal: 'literal',
} as const;

export type StrategyInboundInputSchemaSourceEnum =
  (typeof StrategyInboundInputSchemaSourceEnum)[keyof typeof StrategyInboundInputSchemaSourceEnum];

export const strategyInboundInputSchemaSourceEnum =
  core.cast.identity<StrategyInboundInputSchemaSourceEnum>();
