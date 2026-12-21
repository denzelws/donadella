const PENDING_KEYS = [
  'TOKEN_ATTEMPT_LIMIT',
  'PHOTO_MAX_BYTES',
  'PHOTO_ALLOWED_TYPES',
  'PHOTO_RETENTION_DAYS',
  'GOOGLE_SESSION_HOURS',
  'GOOGLE_ALLOWED_EMAIL',
] as const;

export type PendingConfigKey = (typeof PENDING_KEYS)[number];

export function readPendingConfig(
  env: NodeJS.ProcessEnv = process.env,
): Record<PendingConfigKey, string | undefined> {
  return {
    TOKEN_ATTEMPT_LIMIT: env.TOKEN_ATTEMPT_LIMIT,
    PHOTO_MAX_BYTES: env.PHOTO_MAX_BYTES,
    PHOTO_ALLOWED_TYPES: env.PHOTO_ALLOWED_TYPES,
    PHOTO_RETENTION_DAYS: env.PHOTO_RETENTION_DAYS,
    GOOGLE_SESSION_HOURS: env.GOOGLE_SESSION_HOURS,
    GOOGLE_ALLOWED_EMAIL: env.GOOGLE_ALLOWED_EMAIL,
  };
}

export function pendingConfigKeys(): readonly PendingConfigKey[] {
  return PENDING_KEYS;
}
