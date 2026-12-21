const policies = __STAKEHOLDER_PREVIEW__ ? [
  [
    "Deposit Requirement",
    "The original website states that all new and existing clients require a $157.50 non-refundable deposit, applied toward treatment."
  ],
  [
    "Appointment Availability",
    "Appointments are only confirmed when the deposit is received; quoted availability can change."
  ],
  [
    "Cancellation Policy",
    "At least 48 hours’ notice is required; cancellations within that window forfeit the deposit."
  ],
  [
    "Rescheduling Policy",
    "One reschedule is permitted without forfeiting the deposit when requested at least 48 hours in advance. A second reschedule forfeits the deposit."
  ],
  [
    "Late / No-Show Policy",
    "The original site provides a 15-minute grace period and describes deposit forfeiture for arrivals after 15 minutes. Specific handling of arrivals within the grace period depends on the next client’s arrival."
  ],
  [
    "Refund Policy",
    "The original site states that treatments and products are final sale and non-refundable. Contact the clinic to arrange a follow-up if you have concerns about your clinical outcomes."
  ]
] : [];

export function BookingPolicies() {
  if (!__STAKEHOLDER_PREVIEW__) return null;
  return (
    <section className="shared-booking-policies">
      <div className="content-section">
        <h2>Booking Policies</h2>
        <div className="shared-policy-grid">
          {policies.map(([title, description]) => <article key={title} className="content-prose"><h3>{title}</h3><p>{description}</p></article>)}
        </div>
        <p className="preview-note">Policies and deposit amount pending clinic approval.</p>
      </div>
    </section>
  );
}
