export interface PublicConnectionSecret {
  /** UUID of the organization connection returned by connection setup or the connections list. */
  connection_id: string;
  /** Replacement credential obtained from the provider, such as a Twilio Auth Token or a SendGrid API key. This field is write-only. Sending the current value again preserves validation; changing it requires the connection to be validated again. */
  secret: string;
}
