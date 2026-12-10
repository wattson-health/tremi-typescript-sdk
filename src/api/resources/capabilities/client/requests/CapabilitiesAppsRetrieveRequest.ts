export interface CapabilitiesAppsRetrieveRequest {
  /** Registered Strategy capability adapter key. */
  provider: string;
  /** Filter or resolve provider options using this organization-owned connection UUID. */
  connection?: string;
  /** Opaque token for the next page of provider results. Copy the cursor returned for the preceding page. */
  cursor?: string;
  /** Maximum number of entries to return on this page, subject to the endpoint's limit. */
  limit?: number;
  /** Search text used to match the relevant automation, group, or app names. */
  search?: string;
}
