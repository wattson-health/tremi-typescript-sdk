import * as core from '../../core';

export const PageNodeKindEnum = {
  Section: 'section',
  Group: 'group',
  Heading: 'heading',
  Text: 'text',
  Status: 'status',
  Warning: 'warning',
  List: 'list',
  Item: 'item',
  Table: 'table',
  Row: 'row',
  Header: 'header',
  Cell: 'cell',
  Navigation: 'navigation',
  Link: 'link',
  Button: 'button',
  Control: 'control',
} as const;

export type PageNodeKindEnum = (typeof PageNodeKindEnum)[keyof typeof PageNodeKindEnum];

export const pageNodeKindEnum = core.cast.identity<PageNodeKindEnum>();
