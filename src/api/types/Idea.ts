import * as core from '../../core';

/**
 * A new reusable automation idea.
 */
export interface Idea {
  /** Short reusable workflow name. */
  title: string;
  /** Business goal for authoring this automation. */
  goal: string;
}

/**
 * Cast schema for the Idea model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const idea = core.cast.identity<Idea>();

/**
 * Cast schema for mapping API responses to the Idea application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const ideaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['title', 'goal']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, title: raw['title'], goal: raw['goal'] };
  },
  ['title', 'goal'],
);

/**
 * Cast schema for mapping the Idea application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const ideaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { title: raw['title'], goal: raw['goal'] };
  },
  ['title', 'goal'],
);
