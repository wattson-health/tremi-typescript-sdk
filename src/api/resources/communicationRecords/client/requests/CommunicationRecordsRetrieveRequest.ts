export interface CommunicationRecordsRetrieveRequest {
  /** UUID of this individual communication attempt. Use it to read the transcript or message content for that attempt. */
  communication_record_id: string;
  /** Return the call's stored, permitted mixed recording link when true. Does not affect transcript availability. This option also applies through MCP, where the requesting client receives the link in the tool result. */
  include_recording?: boolean;
}
