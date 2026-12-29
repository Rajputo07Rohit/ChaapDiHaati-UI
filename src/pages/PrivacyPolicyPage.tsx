import { Link } from 'react-router';
import { LegalPage } from '@/components/common/LegalPage';
import { Seo } from '@/components/seo/Seo';
import { CONTACT, isApiConfigured, SITE } from '@/utils/constants';

export default function PrivacyPolicyPage() {
  const apiEnabled = isApiConfigured();

  return (
    <>
      <Seo
        title="Privacy Policy"
        description="How the Desi Chaap Di Hatti website handles information you share with us, including franchise enquiries."
        path="/privacy-policy"
      />
      <LegalPage
        title="Privacy Policy"
        intro="This policy explains what information this website handles, why, and the choices you have. We keep it short because we collect very little."
      >
        <h2>Who we are</h2>
        <p>
          This website is operated by {SITE.name} (“we”, “us”). You can contact us at{' '}
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or {CONTACT.phoneDisplay}.
        </p>

        <h2>Information you choose to share</h2>
        <p>
          You can browse this website without telling us who you are. We only receive personal
          information when you choose to send it, for example through the{' '}
          <Link to="/franchise">franchise enquiry form</Link>, by phone, by email or on WhatsApp.
        </p>
        <p>The franchise enquiry form asks for:</p>
        <ul>
          <li>your name, contact number and WhatsApp number;</li>
          <li>your email address (optional);</li>
          <li>the city and state where you would like to open a franchise; and</li>
          <li>any message you choose to add (optional).</li>
        </ul>
        <p>
          {apiEnabled
            ? 'When you submit the form, these details are sent securely to our enquiry system so our franchise team can respond.'
            : 'When you submit the form, the website prepares a WhatsApp message containing these details. Nothing is sent until you choose to send that message in WhatsApp, which is then handled under WhatsApp’s own terms and privacy policy.'}
        </p>

        <h2>How we use it</h2>
        <ul>
          <li>to respond to your enquiry and discuss franchise opportunities with you;</li>
          <li>to keep a record of our conversation with you; and</li>
          <li>to meet our legal obligations.</li>
        </ul>
        <p>We do not sell your personal information or use it for unrelated marketing.</p>

        <h2>Cookies and analytics</h2>
        <p>
          This website does not set its own cookies and does not use advertising or analytics
          trackers.
        </p>

        <h2>Third-party services</h2>
        <p>
          Some features rely on services run by other companies, each with its own privacy policy:
        </p>
        <ul>
          <li>
            <strong>Google Fonts</strong> — our typefaces are loaded from Google’s servers, which
            receive your IP address.
          </li>
          <li>
            <strong>Google Maps</strong> — the map on our Locations and Contact pages is loaded from
            Google when you scroll to it, so Google receives your IP address and may set cookies.
          </li>
          <li>
            <strong>YouTube</strong> — videos load only after you press the play button (preview
            images are fetched from YouTube’s image servers). Once a video is loaded, Google may set
            cookies.
          </li>
          <li>
            <strong>Zomato, Swiggy, Toing, WhatsApp and Instagram</strong> — links to these services
            take you to their websites or apps, where their policies apply.
          </li>
        </ul>

        <h2>How long we keep it</h2>
        <p>
          We keep enquiry details only for as long as needed to respond to you and manage any
          resulting franchise relationship, or as required by law.
        </p>

        <h2>Your choices</h2>
        <p>
          You can ask us to access, correct or delete the personal information you have shared, or
          withdraw your consent to be contacted, by emailing{' '}
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>. We will respond within a
          reasonable time and in line with applicable Indian law, including the Digital Personal
          Data Protection Act, 2023.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          If we change how we handle information, we will update this page and the “last updated”
          date above.
        </p>
      </LegalPage>
    </>
  );
}
