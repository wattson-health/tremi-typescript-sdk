import * as core from '../../core';

export const formatVersionEnum = core.cast.identity<FormatVersionEnum>();

export type FormatVersionEnum = 1 | 2;
