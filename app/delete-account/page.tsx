import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LegalLayout, LegalSection } from "@/components/LegalLayout";
import { BreadcrumbJsonLd, BASE_URL } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Delete Your Eturf Account",
  description:
    "How to delete your Eturf account and personal data, what we delete, what we keep, and how to ask for it if you cannot open the app.",
  alternates: {
    canonical: "/delete-account",
  },
};

const p = "text-[15px] leading-7 text-muted print:text-black/80";
const h2 = "font-display text-xl font-bold text-white md:text-2xl print:text-black";
const mailto =
  "mailto:support@eturf.app?subject=Delete%20my%20Eturf%20account&body=Please%20delete%20my%20Eturf%20account.%0D%0A%0D%0AEmail%20on%20the%20account%3A%20%0D%0AName%20on%20the%20account%3A%20";

const sections: LegalSection[] = [
  {
    id: "in-the-app",
    label: "1. Delete it in the app",
    content: (
      <div className="space-y-4">
        <h2 className={h2}>1. Delete it in the app</h2>
        <p className={p}>The fastest way is in the Eturf app:</p>
        <ol className="list-decimal pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
          <li>Open the app and go to <strong>Profile</strong>.</li>
          <li>Tap <strong>Delete account</strong>.</li>
          <li>Read what will be deleted and kept, then tap <strong>Send confirmation code</strong>.</li>
          <li>We email a 6-digit code to the address on your account. Enter it and confirm.</li>
        </ol>
        <p className={p}>
          The code makes sure that only the person who owns the account can delete it. When it is done, you are signed out on every device.
        </p>
      </div>
    ),
  },
  {
    id: "by-email",
    label: "2. Cannot open the app?",
    content: (
      <div className="space-y-4">
        <h2 className={h2}>2. Cannot open the app?</h2>
        <p className={p}>
          If you cannot sign in or no longer have the app, email us from the address on your account and ask us to delete it.
        </p>
        <p className={p}>
          <a className="underline" href={mailto}>Email support@eturf.app</a> with the subject &ldquo;Delete my Eturf account&rdquo; and your name and the email on the account.
          We will reply to confirm it is really you before we delete anything. You can also call or WhatsApp 01712345678 (9am to 11pm).
        </p>
      </div>
    ),
  },
  {
    id: "what-we-delete",
    label: "3. What we delete and keep",
    content: (
      <div className="space-y-4">
        <h2 className={h2}>3. What we delete and what we keep</h2>
        <p className={p}><strong>Deleted:</strong></p>
        <ul className="list-disc pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
          <li>Your name, email address, phone number, photo, address and location</li>
          <li>Your friends, favourites and notifications</li>
          <li>Your points balance</li>
          <li>Your devices and sign-ins</li>
          <li>For venue owners: payout details</li>
        </ul>
        <p className={p}><strong>Kept, without your name on it:</strong></p>
        <ul className="list-disc pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
          <li>Booking, payment and refund records, which we must keep for accounting and tax</li>
          <li>Reviews you wrote, shown as &ldquo;Deleted user&rdquo;</li>
        </ul>
        <p className={p}>
          Once an account is deleted it cannot be restored. You can sign up again later with the same email address, as a new account.
        </p>
      </div>
    ),
  },
  {
    id: "when-not-yet",
    label: "4. When we cannot delete yet",
    content: (
      <div className="space-y-4">
        <h2 className={h2}>4. When we cannot delete it yet</h2>
        <p className={p}>We cannot delete an account while money or a booking is still open:</p>
        <ul className="list-disc pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
          <li>A booking that has not been played yet (cancel it first)</li>
          <li>A payment we are still checking, or a refund we are still sending you</li>
        </ul>
        <p className={p}>
          <strong>Venue owners:</strong> owner accounts are closed with our support team, so that bookings and payouts are settled first.
          Email <a className="underline" href={mailto}>support@eturf.app</a> or call or WhatsApp 01712345678.
        </p>
      </div>
    ),
  },
];

export default function DeleteAccountPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: BASE_URL },
          { name: "Delete Your Account", url: `${BASE_URL}/delete-account` },
        ]}
      />
      <Navbar />
      <LegalLayout
        title="Delete Your Eturf Account"
        effectiveDate="December 22, 2026"
        lastUpdated="December 22, 2026"
        sections={sections}
      />
      <Footer />
    </>
  );
}
