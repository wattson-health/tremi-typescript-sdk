// Generated from public-events-schema.json.
const resourceNames = ["actions","automation-configurations","automations","communication-records","configured-capabilities","connections","organization","run-dispatches","run-groups","runs"] as const;
export const wireTypes = {"AuthenticateFrame":"authenticate","ReadyFrame":"ready","ResourceChangedFrame":"resource.changed","ErrorFrame":"error"} as const;
export type PublicResourceName = (typeof resourceNames)[number];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasField(value: Record<string, unknown>, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(value, key);
}

export type AuthenticateFrame = {
  api_key: string;
  type: "authenticate";
};

export function isAuthenticateFrame(value: unknown): value is AuthenticateFrame {
  return isRecord(value)
    && Object.keys(value).every((key) => ["api_key","type"].includes(key))
    && hasField(value, "api_key") && typeof value.api_key === "string" && Array.from(value.api_key).length >= 1 && Array.from(value.api_key).length <= 128
    && hasField(value, "type") && typeof value.type === "string" && value.type === "authenticate"
  ;
}

export type ReadyFrame = {
  type: "ready";
  version: 1;
};

export function isReadyFrame(value: unknown): value is ReadyFrame {
  return isRecord(value)
    && Object.keys(value).every((key) => ["type","version"].includes(key))
    && hasField(value, "type") && typeof value.type === "string" && value.type === "ready"
    && hasField(value, "version") && Number.isInteger(value.version) && value.version === 1
  ;
}

export type ResourceChangedFrame = {
  id?: string;
  resource: PublicResourceName;
  type: "resource.changed";
};

export function isResourceChangedFrame(value: unknown): value is ResourceChangedFrame {
  return isRecord(value)
    && Object.keys(value).every((key) => ["id","resource","type"].includes(key))
    && (!hasField(value, "id") || (typeof value.id === "string" && Array.from(value.id).length >= 1))
    && hasField(value, "resource") && resourceNames.some((name) => name === value.resource)
    && hasField(value, "type") && typeof value.type === "string" && value.type === "resource.changed"
  ;
}

export type ErrorFrame = {
  code: "authentication_failed" | "invalid_message" | "unavailable";
  type: "error";
};

export function isErrorFrame(value: unknown): value is ErrorFrame {
  return isRecord(value)
    && Object.keys(value).every((key) => ["code","type"].includes(key))
    && hasField(value, "code") && typeof value.code === "string" && ["authentication_failed","invalid_message","unavailable"].some((item) => item === value.code)
    && hasField(value, "type") && typeof value.type === "string" && value.type === "error"
  ;
}

export type ServerFrame = ReadyFrame | ResourceChangedFrame | ErrorFrame;

export function isServerFrame(value: unknown): value is ServerFrame {
  return isReadyFrame(value) || isResourceChangedFrame(value) || isErrorFrame(value);
}
