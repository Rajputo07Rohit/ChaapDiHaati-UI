import { Link } from 'react-router';
import { LegalPage } from '@/components/common/LegalPage';
import { Seo } from '@/components/seo/Seo';
import { CONTACT, SITE } from '@/utils/constants';

export default function TermsPage() {
  return (
    <>
      <Seo
        title="Terms of Use"
        description="Terms that apply when you use the Desi Chaap Di Hatti website."
        path="/terms"
      />
      <LegalPage
        title="Terms of Use"
        intro={`These terms apply to your use of the ${SITE.name} website. By using the site, you agree to them.`}
      >
        <h2>About this website</h2>
        <p>
          This website provides information about {SITE.name}, our menu, our outlets and franchise
          opportunities. We do not take orders or payments on this website.
        </p>

        <h2>Menu and outlet information</h2>
        <p>
          The menu on this website is for general information. Dishes, prices and availability can
          vary by outlet and may change without notice. Please confirm details with the outlet or on
          the ordering platform before you order. Photographs are for illustration.
        </p>

        <h2>Ordering through third parties</h2>
        <p>
          Online orders are placed through third-party platforms such as Zomato, Swiggy and Toing.
          Those orders — including pricing, payment, delivery, cancellations and refunds — are
          governed by the terms of the platform you use.
        </p>

        <h2>Franchise enquiries</h2>
        <p>
          Submitting a franchise enquiry does not create any agreement, offer or obligation for
          either party. Any franchise arrangement is subject to a separate written agreement. See
          our <Link to="/privacy-policy">Privacy Policy</Link> for how enquiry details are handled.
        </p>

        <h2>Brand and content</h2>
        <p>
          The {SITE.name}™ name, logo, photographs and written content on this website belong to
          their owner. Please do not copy or reuse them without written permission.
        </p>

        <h2>Links to other websites</h2>
        <p>
          We link to other websites and apps for convenience. We are not responsible for their
          content, availability or practices.
        </p>

        <h2>Accuracy and availability</h2>
        <p>
          We work to keep this website accurate and available, but it is provided “as is” and we
          cannot guarantee it will always be complete, current or uninterrupted.
        </p>

        <h2>Governing law</h2>
        <p>These terms are governed by the laws of India.</p>

        <h2>Contact</h2>
        <p>
          Questions about these terms? Email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>{' '}
          or call {CONTACT.phoneDisplay}.
        </p>
      </LegalPage>
    </>
  );
}
