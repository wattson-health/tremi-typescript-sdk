import {
  CapabilitiesComponentsRetrieveRequestKind,
  capabilitiesComponentsRetrieveRequestKind,
} from '../../types/CapabilitiesComponentsRetrieveRequestKind';

export interface CapabilitiesComponentsRetrieveRequest {
  /**
   * * `event` - event
   * * `action` - action
   */
  kind: CapabilitiesComponentsRetrieveRequestKind;
  /** Registered Strategy capability adapter key. */
  provider: string;
  /** Filter component discovery to the app with this provider catalog key. */
  app_key?: string;
  /** Filter or resolve provider options using this organization-owned connection UUID. */
  connection?: string;
  /** Search text used to match the relevant automation, group, or app names. */
  search?: string;
}
