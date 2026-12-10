export interface CommunicationRecordsRetrieveRequest {
  /** UUID of this individual communication attempt. Use it to read the transcript or message content for that attempt. */
  communication_record_id: string;
}
