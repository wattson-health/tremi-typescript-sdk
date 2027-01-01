import * as core from '../../core';

export const SelectedFieldKindEnum = {
  Boolean: 'boolean',
  Checkbox: 'checkbox',
  Date: 'date',
  Datetime: 'datetime',
  Email: 'email',
  Enum: 'enum',
  Input: 'input',
  Integer: 'integer',
  Number: 'number',
  PhoneNumber: 'phone_number',
  Select: 'select',
  String: 'string',
  StringList: 'string_list',
  Textarea: 'textarea',
  Timezone: 'timezone',
  Url: 'url',
} as const;

export type SelectedFieldKindEnum =
  (typeof SelectedFieldKindEnum)[keyof typeof SelectedFieldKindEnum];

export const selectedFieldKindEnum = core.cast.identity<SelectedFieldKindEnum>();
