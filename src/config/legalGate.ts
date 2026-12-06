export const legalReadiness = {
  responsibleDefined: false,
  contactConfirmed: false,
  storageProviderAndLocationDocumented: false,
  privacyPolicyApproved: false,
  privacyNoticeApproved: false,
  termsApproved: false,
  dataAuthorizationReviewed: false,
  minorsProcedureValidated: false,
  legalReviewCompleted: false,
} as const;

// Intentionally fixed in source: development environment variables cannot enable consent in production.
const explicitLegalActivationApproved = false;

export function isLegalConsentEnabled(): boolean {
  return explicitLegalActivationApproved && Object.values(legalReadiness).every(Boolean);
}
