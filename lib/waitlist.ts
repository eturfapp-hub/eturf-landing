// Rules for the public waitlist form. Pure functions so they can be tested without a server or a mailbox.

export const ROLES = ['player', 'owner', 'both'] as const;
export type WaitlistRole = (typeof ROLES)[number];

export type WaitlistEntry = { name: string; email: string; role: WaitlistRole; phone: string; consent: true };
export type ParseResult = { ok: true; value: WaitlistEntry } | { ok: false; message: string };

const MAX_NAME = 100;
const MAX_EMAIL = 254;
// Bangladesh numbers as people really type them: 01XXXXXXXXX, +8801XXXXXXXXX, with spaces or dashes.
const PHONE = /^\+?[0-9][0-9 -]{6,18}[0-9]$/;
// One address, no spaces, quotes, angle brackets or commas; at least one dot in the domain.
const EMAIL = /^[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/;

/** Makes text safe to put inside an HTML email. */
export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Checks the form fields. Anything that is not exactly what the form sends is refused. */
export function parseWaitlist(body: unknown): ParseResult {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) return { ok: false, message: 'Please fill in the form.' };
  const b = body as Record<string, unknown>;

  const nameRaw = typeof b.name === 'string' ? b.name.trim() : '';
  // Control characters (line breaks, tabs, NUL) have no place in a name and could break an email header: refuse, do not repair.
  if (/[\u0000-\u001f\u007f]/.test(nameRaw)) return { ok: false, message: 'Please provide your full name.' };
  const name = nameRaw.replace(/ +/g, ' ');
  if (!name || name.length > MAX_NAME) return { ok: false, message: 'Please provide your full name.' };

  const email = typeof b.email === 'string' ? b.email.trim().toLowerCase() : '';
  if (!email || email.length > MAX_EMAIL || !EMAIL.test(email)) return { ok: false, message: 'Please provide a valid email address.' };

  const role = b.role === undefined ? 'player' : b.role;
  if (typeof role !== 'string' || !(ROLES as readonly string[]).includes(role)) return { ok: false, message: 'Please choose who you are.' };

  const phoneRaw = typeof b.phone === 'string' ? b.phone.trim() : '';
  if (b.phone !== undefined && typeof b.phone !== 'string') return { ok: false, message: 'Please provide a valid phone number.' };
  if (phoneRaw && !PHONE.test(phoneRaw)) return { ok: false, message: 'Please provide a valid phone number.' };

  // ET-132: no agreement, no entry. Only the boolean true counts: "true", 1 or a missing value are all refusals.
  if (b.consent !== true) return { ok: false, message: 'Please agree to the Privacy Policy so we can contact you about the launch.' };

  return { ok: true, value: { name, email, role: role as WaitlistRole, phone: phoneRaw, consent: true } };
}

/** A small per-key limiter: at most `max` tries in each `windowMs`. Kept in memory, so on a serverless host it is a brake, not a wall. */
export function createRateLimiter(max: number, windowMs: number, now: () => number = Date.now) {
  const hits = new Map<string, number[]>();
  return function allow(key: string): boolean {
    const t = now();
    const recent = (hits.get(key) ?? []).filter((x) => t - x < windowMs);
    if (recent.length >= max) { hits.set(key, recent); return false; }
    recent.push(t);
    hits.set(key, recent);
    // Forget keys that have gone quiet so the map cannot grow without end.
    if (hits.size > 5000) for (const [k, v] of hits) if (v.every((x) => t - x >= windowMs)) hits.delete(k);
    return true;
  };
}
