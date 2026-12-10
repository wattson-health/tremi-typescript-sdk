import * as core from '../../core';

export const schemaVersion = core.cast.identity<SchemaVersion>();

export type SchemaVersion = 1;
