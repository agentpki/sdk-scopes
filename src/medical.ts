// Medical / healthcare capability scope templates.
// Constrained scopes for HIPAA-adjacent AI agents — telehealth
// scheduling, clinical triage, medical records summarization. Sites should
// require Tier-2 (KYB-verified) issuers for any of these scopes.

export const READ_PUBLIC_HEALTH_INFO = 'read:public-health-info' as const;
export const READ_DRUG_DATABASE      = 'read:drug-database' as const;
export const READ_PROVIDER_DIRECTORY = 'read:provider-directory' as const;

// PHI-touching scopes — REQUIRE Tier-2 issuer at minimum.
export const READ_OWN_RECORDS    = 'read:phi:own-records' as const;
export const SCHEDULE_VISIT      = 'schedule:visit' as const;
export const RESCHEDULE_VISIT    = 'reschedule:visit' as const;
export const CANCEL_VISIT        = 'cancel:visit' as const;
export const SUBMIT_INTAKE_FORM  = 'submit:intake-form' as const;
export const READ_LAB_RESULTS    = 'read:phi:lab-results' as const;

/** Triage bot pack: agent can read public health info + drug db + provider
 *  directory. No PHI. Safe default for symptom-checker style bots. */
export const triage = [
  READ_PUBLIC_HEALTH_INFO,
  READ_DRUG_DATABASE,
  READ_PROVIDER_DIRECTORY,
] as const;

/** Telehealth scheduling pack: agent can schedule visits on behalf of a
 *  patient. REQUIRES Tier-2 issuer. */
export const telehealthScheduling = [
  READ_PROVIDER_DIRECTORY,
  SCHEDULE_VISIT,
  RESCHEDULE_VISIT,
  CANCEL_VISIT,
  SUBMIT_INTAKE_FORM,
] as const;

/** Patient-records-readonly pack — minimum scope to summarize a patient's
 *  records back to them. REQUIRES Tier-2 issuer + patient consent claim. */
export const patientRecordsReadonly = [
  READ_OWN_RECORDS,
  READ_LAB_RESULTS,
] as const;
