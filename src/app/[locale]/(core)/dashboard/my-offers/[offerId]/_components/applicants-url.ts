type ApplicantsParams = { offerId: string; applicant?: string; status?: string };

export function createApplicantsUrl({ offerId, applicant, status }: ApplicantsParams) {
  const params = new URLSearchParams();
  if (status) params.set('status', status);
  if (applicant) params.set('applicant', applicant);

  const pathname = `/dashboard/my-offers/${offerId}`;
  return params.size > 0 ? `${pathname}?${params}` : pathname;
}
