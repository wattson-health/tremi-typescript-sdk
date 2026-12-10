import * as core from '../../core';

export const BulkRunSpacingModeEnum = {
  Normal: 'normal',
  Range: 'range',
  Interval: 'interval',
} as const;

export type BulkRunSpacingModeEnum =
  (typeof BulkRunSpacingModeEnum)[keyof typeof BulkRunSpacingModeEnum];

export const bulkRunSpacingModeEnum = core.cast.identity<BulkRunSpacingModeEnum>();
