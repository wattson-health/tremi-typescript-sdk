import * as core from '../../core';

export const ConversionsEnum = {
  FirstName: 'firstName',
  LastName: 'lastName',
} as const;

export type ConversionsEnum = (typeof ConversionsEnum)[keyof typeof ConversionsEnum];

export const conversionsEnum = core.cast.identity<ConversionsEnum>();
