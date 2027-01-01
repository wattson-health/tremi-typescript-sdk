import * as core from '../../core';

export const ControlTypeEnum = {
  Input: 'input',
  Text: 'text',
  Textarea: 'textarea',
  Select: 'select',
  Checkbox: 'checkbox',
  Radio: 'radio',
  Number: 'number',
  Date: 'date',
  Time: 'time',
  DatetimeLocal: 'datetime-local',
  Email: 'email',
  Tel: 'tel',
  Url: 'url',
  Search: 'search',
  Range: 'range',
  Color: 'color',
  Month: 'month',
  Week: 'week',
  Combobox: 'combobox',
  Switch: 'switch',
  Contenteditable: 'contenteditable',
  Other: 'other',
} as const;

export type ControlTypeEnum = (typeof ControlTypeEnum)[keyof typeof ControlTypeEnum];

export const controlTypeEnum = core.cast.identity<ControlTypeEnum>();
