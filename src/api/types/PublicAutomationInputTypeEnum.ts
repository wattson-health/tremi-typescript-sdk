import * as core from '../../core';

export const PublicAutomationInputTypeEnum = {
  String: 'string',
  Integer: 'integer',
  Number: 'number',
  Boolean: 'boolean',
  Date: 'date',
  Datetime: 'datetime',
  Timezone: 'timezone',
  PhoneNumber: 'phone_number',
  Email: 'email',
  Url: 'url',
  Enum: 'enum',
  StringList: 'string_list',
} as const;

export type PublicAutomationInputTypeEnum =
  (typeof PublicAutomationInputTypeEnum)[keyof typeof PublicAutomationInputTypeEnum];

export const publicAutomationInputTypeEnum = core.cast.identity<PublicAutomationInputTypeEnum>();
