import { Link } from 'react-router'
import { LegalPage, type LegalSection } from '../components/LegalPage'
import { company, routes } from '../content/site'

export const MILEAGE_DELETE_ACCOUNT_EFFECTIVE_DATE = 'November 29, 2026'

const requestSubject = 'Mileage account deletion request'
const requestHref = `mailto:${company.email}?subject=${encodeURIComponent(requestSubject)}`

const sections: LegalSection[] = [
  {
    id: 'in-app',
    title: 'Delete your account in the app',
    body: (
      <>
        <p>If you still have Mileage installed, this is the fastest way:</p>
        <ol>
          <li>Open Mileage and go to Settings → Delete account.</li>
          <li>Confirm, then type DELETE when asked.</li>
          <li>If you have not signed in recently, sign in again when the app asks.</li>
        </ol>
        <p>
          Mileage deletes your account right away and erases everything it stored on your
          phone.
        </p>
      </>
    ),
  },
  {
    id: 'request',
    title: "Request deletion if you don't have the app",
    body: (
      <>
        <p>
          If you no longer have Mileage, or can't sign in, email{' '}
          <a href={requestHref}>{company.email}</a> with the subject "{requestSubject}."
          Send it from the email address you use to sign in to Mileage, so we can find your
          account. We may ask you to confirm the request from that address before we delete
          anything.
        </p>
        <p>
          We will delete your account and confirm by email within 30 days of receiving your
          request.
        </p>
        <p>
          We can't reach the trips on your phone, because they are never sent to us. To
          erase them, uninstall Mileage.
        </p>
      </>
    ),
  },
  {
    id: 'deleted',
    title: 'What is deleted',
    body: (
      <ul>
        <li>
          <strong>Your sign-in account:</strong> the Firebase Authentication account,
          including your email address and Firebase user ID.
        </li>
        <li>
          <strong>Your account profile:</strong> the record stored in Cloud Firestore under
          your user ID, with your email address, name, plan, seats, when the account was
          created and last used, and your driver type.
        </li>
        <li>
          <strong>Your trips, routes, places, vehicle, and odometer readings:</strong> these
          are stored only on your phone. Deleting your account in the app erases them, and so
          does uninstalling Mileage.
        </li>
      </ul>
    ),
  },
  {
    id: 'kept',
    title: 'What is kept',
    body: (
      <>
        <p>
          Once your account is deleted, we keep nothing tied to it, with two exceptions:
          anything the law requires us to keep, and your deletion request email if you sent
          one.
        </p>
        <ul>
          <li>
            <strong>Battery and performance diagnostics:</strong> these are anonymous and
            tied to a random app-instance identifier, not to your account, so deleting your
            account does not remove them. They are kept for the period set in Google
            Analytics and then deleted.
          </li>
          <li>
            <strong>Your deletion request email:</strong> if you asked by email, we keep your
            request and our reply. They include your email address, so they are linked to
            the deleted account. We keep them only as a record that we handled your request,
            for as long as we need that record to meet our legal obligations, and then
            delete them. See the <Link to={routes.privacy.path}>Privacy Policy</Link>.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'questions',
    title: 'Questions',
    body: (
      <p>
        Read the <Link to={routes.privacy.path}>Privacy Policy</Link> for how Mileage handles
        data, or email <a href={`mailto:${company.email}`}>{company.email}</a>.
      </p>
    ),
  },
]

export function MileageDeleteAccount() {
  return (
    <LegalPage
      meta={routes.mileageDeleteAccount}
      heading="Delete your Mileage account"
      effectiveDate={MILEAGE_DELETE_ACCOUNT_EFFECTIVE_DATE}
      intro={
        <p className="lede">
          Mileage is a business mileage log by {company.legalName}. It needs an account to
          use. You can delete your account and its data at any time, in the app or by email.
        </p>
      }
      sections={sections}
    />
  )
}
