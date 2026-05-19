/* ──────────────────────────────────────────────────────────────────────
   PII formatters and masks for Portuguese identifiers.

   Default UX rule: list views render the *masked* form. Full values are
   only shown after an explicit reveal action that should be auditable.
   ────────────────────────────────────────────────────────────────────── */

const BULLET = "•";

function digitsOnly(value: string): string {
  return value.replace(/\D+/g, "");
}

/** Generic "show last N digits, mask the rest" helper. */
export function maskTrailing(value: string, visible = 4): string {
  const d = digitsOnly(value);
  if (d.length <= visible) return d;
  return BULLET.repeat(d.length - visible) + d.slice(-visible);
}

/* ─── Número de Utente (SNS) — 9 digits ─────────────────────────────── */

export function formatUtente(value: string): string {
  const d = digitsOnly(value);
  if (d.length !== 9) return d;
  return `${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6)}`;
}

export function maskUtente(value: string): string {
  const d = digitsOnly(value);
  if (d.length !== 9) return maskTrailing(d, 3);
  return `${BULLET.repeat(3)} ${BULLET.repeat(3)} ${d.slice(6)}`;
}

/* ─── NIF — 9 digits ────────────────────────────────────────────────── */

export function formatNif(value: string): string {
  const d = digitsOnly(value);
  if (d.length !== 9) return d;
  return `${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6)}`;
}

export function maskNif(value: string): string {
  const d = digitsOnly(value);
  if (d.length !== 9) return maskTrailing(d, 3);
  return `${BULLET.repeat(3)} ${BULLET.repeat(3)} ${d.slice(6)}`;
}

/* ─── Phone — PT mobile / landline ──────────────────────────────────── */

/** "+3519XXXXXXXX" → "+351 9XX XXX XXX". */
export function formatPhone(value: string): string {
  const d = digitsOnly(value);
  if (d.length === 12 && d.startsWith("351")) {
    const local = d.slice(3);
    return `+351 ${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6)}`;
  }
  if (d.length === 9) {
    return `+351 ${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6)}`;
  }
  return value;
}

export function maskPhone(value: string): string {
  const d = digitsOnly(value);
  const local = d.length === 12 && d.startsWith("351") ? d.slice(3) : d;
  if (local.length !== 9) return `+351 ${BULLET.repeat(3)} ${BULLET.repeat(3)} ${maskTrailing(local, 3)}`;
  return `+351 ${local.slice(0, 1)}${BULLET.repeat(2)} ${BULLET.repeat(3)} ${BULLET.repeat(2)}${local.slice(-1)}`;
}

/* ─── Postal code — XXXX-XXX ────────────────────────────────────────── */

export function formatPostalCode(value: string): string {
  const d = digitsOnly(value);
  if (d.length !== 7) return value;
  return `${d.slice(0, 4)}-${d.slice(4)}`;
}

/** Postal codes identify a street/block — treat as quasi-identifier. */
export function maskPostalCode(value: string): string {
  const d = digitsOnly(value);
  if (d.length !== 7) return value;
  return `${d.slice(0, 4)}-${BULLET.repeat(3)}`;
}

/* ─── Email ─────────────────────────────────────────────────────────── */

export function maskEmail(value: string): string {
  const [local, domain] = value.split("@");
  if (!domain) return value;
  if (local.length <= 2) return `${local[0] ?? ""}${BULLET.repeat(3)}@${domain}`;
  return `${local.slice(0, 2)}${BULLET.repeat(Math.max(3, local.length - 2))}@${domain}`;
}

/* ─── DOB ───────────────────────────────────────────────────────────── */

export function formatDob(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("pt-PT", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

/** Reveal only the year — useful for cohort views. */
export function maskDob(iso: string): string {
  const d = new Date(iso);
  return `${BULLET.repeat(2)}/${BULLET.repeat(2)}/${d.getFullYear()}`;
}
