// Scheduling capability scope templates.
// Use these for agents that book appointments, manage calendars, or
// coordinate availability across humans and other agents.

export const READ_CALENDAR        = 'read:calendar' as const;
export const READ_AVAILABILITY    = 'read:availability' as const;
export const CREATE_APPOINTMENT   = 'create:appointment' as const;
export const RESCHEDULE_APPOINTMENT = 'reschedule:appointment' as const;
export const CANCEL_APPOINTMENT   = 'cancel:appointment' as const;
export const INVITE_PARTICIPANTS  = 'invite:participants' as const;

/** Read-only scheduling: agent can see calendars but not modify. */
export const readOnly = [
  READ_CALENDAR,
  READ_AVAILABILITY,
] as const;

/** Standard scheduling pack: agent can book, reschedule, cancel. */
export const fullAccess = [
  READ_CALENDAR,
  READ_AVAILABILITY,
  CREATE_APPOINTMENT,
  RESCHEDULE_APPOINTMENT,
  CANCEL_APPOINTMENT,
  INVITE_PARTICIPANTS,
] as const;

/** Scoped scheduling pack for a specific time window.
 *  Verifiers can enforce that bookings fall within [from, to]. */
export function windowed(opts: { from: string; to: string }): string[] {
  return [
    READ_CALENDAR,
    READ_AVAILABILITY,
    `create:appointment:window=${opts.from}..${opts.to}`,
    `reschedule:appointment:window=${opts.from}..${opts.to}`,
    CANCEL_APPOINTMENT,
  ];
}
