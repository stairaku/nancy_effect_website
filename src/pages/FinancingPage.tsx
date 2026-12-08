import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';

export function FinancingPage() {
  return (
    <>
      <PageHero
        title={__STAKEHOLDER_PREVIEW__ ? "Medicard: Finance Your Treatment" : "Financing"}
        description={__STAKEHOLDER_PREVIEW__
          ? "Explore financing options for eligible aesthetic treatments."
          : "Contact the clinic for information about payment options."}
      />
      <section className="content-section">
        {__STAKEHOLDER_PREVIEW__ ? (
          <div className="content-prose">
            <h2>Financing Made Simple</h2>
            <p>The original website describes an application and approval process through Medicard.</p>
            <ol>
              <li><strong>Apply:</strong> Submit an application to Medicard.</li>
              <li><strong>Approval:</strong> Medicard reviews your application and eligibility.</li>
              <li><strong>Choose a plan:</strong> Review available repayment terms and costs.</li>
              <li><strong>Book:</strong> Contact Nancy’s Medical Aesthetics after financing is confirmed.</li>
              <li><strong>Repay:</strong> Follow the agreed payment schedule with the lender.</li>
            </ol>
            <p><strong>Important:</strong> Rates, credit-check impact, approval timing, loan limits and financing terms must be verified directly with Medicard before publication. No application link has been added until the original URL is verified.</p>
          </div>
        ) : (
          <>
            <h2>Payment inquiries</h2>
            <p className="preview-note">Development preview · Medicard availability, terms and the application link are pending verification.</p>
          </>
        )}
        <div className="content-actions"><Link className="button-link" to="/contact">Contact the clinic</Link></div>
      </section>
    </>
  );
}
