export const READ_SCOPE = 'hesabfa:read';
export const WRITE_SCOPE = 'hesabfa:write';
export const SCOPES = Object.freeze([READ_SCOPE, WRITE_SCOPE]);
export const FULL_SCOPE = SCOPES.join(' ');
export const WORKER_GRANT_HEADER = 'x-paliz-worker-grant';

export function normalizeScope(value = READ_SCOPE) {
  if (typeof value !== 'string') throw new Error('Invalid OAuth scope.');
  if (!value.trim()) return READ_SCOPE;
  const scopes = new Set(value.trim().split(/\s+/));
  if (!scopes.has(READ_SCOPE) || [...scopes].some(scope => !SCOPES.includes(scope))) {
    throw new Error('Unsupported OAuth scope.');
  }
  return scopes.has(WRITE_SCOPE) ? FULL_SCOPE : READ_SCOPE;
}

export function consentScope(requested, choice) {
  const scope = normalizeScope(requested);
  if (choice === undefined || choice === 'read') return READ_SCOPE;
  if (choice === 'write' && scope === FULL_SCOPE) return FULL_SCOPE;
  throw new Error('This authorization request does not include the selected permission.');
}

export function refreshScope(granted, requested) {
  const original = normalizeScope(granted);
  if (requested === undefined) return original;
  const selected = normalizeScope(requested);
  if (selected === FULL_SCOPE && original !== FULL_SCOPE) {
    throw new Error('A new authorization is required for write access.');
  }
  return selected;
}

export class WriteConsentRequired extends Error {
  constructor() {
    super('Authorize writing in the Hesabfa Paliz connection to use this action.');
  }
}
