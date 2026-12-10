import * as core from '../../../../core';

export const CapabilitiesComponentsRetrieveRequestKind = {
  Event: 'event',
  Action: 'action',
} as const;

export type CapabilitiesComponentsRetrieveRequestKind =
  (typeof CapabilitiesComponentsRetrieveRequestKind)[keyof typeof CapabilitiesComponentsRetrieveRequestKind];

export const capabilitiesComponentsRetrieveRequestKind =
  core.cast.identity<CapabilitiesComponentsRetrieveRequestKind>();
