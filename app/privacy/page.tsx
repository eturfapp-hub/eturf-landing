import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LegalLayout, LegalSection } from "@/components/LegalLayout";
import { BreadcrumbJsonLd, BASE_URL } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Eturf collects, uses, and protects your personal information when you use our indoor sports venue booking platform in Bangladesh.",
  alternates: {
    canonical: "/privacy",
  },
};

const sections: LegalSection[] = [
  {
    id: "introduction",
    label: "1. Introduction",
    content: (
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">1. Introduction</h2>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          Welcome to Eturf (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;). Eturf is an indoor sports venue booking platform operated in Bangladesh. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application and related services (collectively, the &ldquo;App&rdquo;).
        </p>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          By downloading or using the App, you agree to the collection and use of information in accordance with this Privacy Policy. If you do not agree, please do not use the App.
        </p>
      </div>
    ),
  },
  {
    id: "information-collected",
    label: "2. Information We Collect",
    content: (
      <div className="space-y-6">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">2. Information We Collect</h2>
        
        <div className="space-y-3">
          <h3 className="font-display text-base font-semibold text-white/95 print:text-black">2.1 Information You Provide Directly</h3>
          <ul className="list-disc pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
            <li>Full name and profile photo</li>
            <li>Phone number (used for OTP-based authentication)</li>
            <li>Email address (optional, if provided during registration)</li>
            <li>City and location preferences</li>
            <li>Match reviews, ratings, and photos you submit</li>
            <li>Payment information (processed securely via bKash, Nagad, or other providers — we do not store full card or mobile banking credentials)</li>
          </ul>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="font-display text-base font-semibold text-white/95 print:text-black">2.2 Information We Collect Automatically</h3>
          <ul className="list-disc pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
            <li>Device information (device type, operating system, unique device identifiers)</li>
            <li>App usage data (screens visited, features used, session duration)</li>
            <li>Log data (IP address, access times, error reports)</li>
            <li>Firebase Cloud Messaging (FCM) token for push notifications</li>
          </ul>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="font-display text-base font-semibold text-white/95 print:text-black">2.3 Location Information</h3>
          <p className="text-[15px] leading-7 text-muted print:text-black/80">
            With your explicit permission, we collect your device&apos;s precise or approximate geographic location to:
          </p>
          <ul className="list-disc pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
            <li>Show nearby sports venues (&ldquo;Near Me&rdquo; feature)</li>
            <li>Provide accurate distance and directions to booked venues</li>
            <li>Improve venue discovery relevance</li>
          </ul>
          <p className="text-[15px] leading-7 text-muted print:text-black/80 mt-3">
            You can disable location access at any time through your device settings. Some features may not function properly without location access.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "use-of-information",
    label: "3. How We Use Information",
    content: (
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">3. How We Use Your Information</h2>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          We use the information we collect to:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
          <li>Create and manage your user account</li>
          <li>Process venue bookings and payments</li>
          <li>Send booking confirmations, reminders, and updates via push notifications</li>
          <li>Enable the Friends and Match Invite features</li>
          <li>Display your reviews and ratings on venue pages</li>
          <li>Track referral rewards and loyalty points</li>
          <li>Respond to your support requests</li>
          <li>Improve and personalize App functionality</li>
          <li>Ensure platform security and prevent fraud</li>
          <li>Comply with applicable laws and regulations in Bangladesh</li>
        </ul>
      </div>
    ),
  },
  {
    id: "sharing-information",
    label: "4. How We Share Information",
    content: (
      <div className="space-y-6">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">4. How We Share Your Information</h2>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          We do not sell your personal information. We may share your information only in the following limited circumstances:
        </p>

        <div className="space-y-3">
          <h3 className="font-display text-base font-semibold text-white/95 print:text-black">4.1 Venue Owners</h3>
          <p className="text-[15px] leading-7 text-muted print:text-black/80">
            When you book a slot, relevant booking details (name, booking reference, date/time) are shared with the venue owner to confirm and manage your reservation.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="font-display text-base font-semibold text-white/95 print:text-black">4.2 Service Providers (Firebase Only)</h3>
          <p className="text-[15px] leading-7 text-muted print:text-black/80">
            We use Google Firebase for core platform infrastructure. Firebase services used include:
          </p>
          <ul className="list-disc pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
            <li>Firebase Authentication — phone OTP login</li>
            <li>Cloud Firestore — data storage</li>
            <li>Firebase Storage — photo and file storage</li>
            <li>Firebase Cloud Messaging — push notifications</li>
            <li>Firebase Analytics — anonymous usage analytics</li>
          </ul>
          <p className="text-[15px] leading-7 text-muted print:text-black/80 mt-3">
            Google&apos;s use of data is governed by Google&apos;s Privacy Policy (<a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-lime hover:underline">policies.google.com/privacy</a>). We have configured Firebase to minimize data collection.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="font-display text-base font-semibold text-white/95 print:text-black">4.3 Payment Processors</h3>
          <p className="text-[15px] leading-7 text-muted print:text-black/80">
            Payment transactions are processed by bKash, Nagad, or other licensed payment gateways. These providers have their own privacy policies governing payment data. We only receive confirmation of successful transactions.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="font-display text-base font-semibold text-white/95 print:text-black">4.4 Legal Requirements</h3>
          <p className="text-[15px] leading-7 text-muted print:text-black/80">
            We may disclose your information if required by law, court order, or governmental authority in Bangladesh, or to protect the rights and safety of our users.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "age-restrictions",
    label: "5. Age Restrictions",
    content: (
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">5. Age Restrictions</h2>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          Eturf is intended for users who are 18 years of age or older. We do not knowingly collect personal information from individuals under 18. If you are under 18, please do not use the App.
        </p>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          If we become aware that a user under 18 has provided us with personal information, we will promptly delete that information and terminate the account. If you believe a minor has registered, please contact us at the email below.
        </p>
      </div>
    ),
  },
  {
    id: "data-retention",
    label: "6. Data Retention",
    content: (
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">6. Data Retention</h2>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          We retain your personal information for as long as your account is active or as needed to provide services. Specifically:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
          <li>Account data is retained until you request deletion</li>
          <li>Booking history is retained for 3 years for accounting and legal compliance</li>
          <li>Review and rating data may be retained even after account deletion as it forms part of the public venue record</li>
          <li>Log data is automatically deleted after 90 days</li>
        </ul>
      </div>
    ),
  },
  {
    id: "data-security",
    label: "7. Data Security",
    content: (
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">7. Data Security</h2>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          We implement industry-standard security measures to protect your information:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
          <li>All data transmitted between your device and our servers is encrypted using TLS/HTTPS</li>
          <li>Firestore security rules restrict data access to authorized users only</li>
          <li>Slot reservations use atomic Firestore transactions to prevent unauthorized access</li>
          <li>Payment data is handled exclusively by PCI-compliant payment providers</li>
        </ul>
        <p className="text-[15px] leading-7 text-muted print:text-black/80 mt-4">
          However, no method of electronic transmission or storage is 100% secure. We cannot guarantee absolute security but commit to promptly notify affected users in the event of a data breach.
        </p>
      </div>
    ),
  },
  {
    id: "privacy-rights",
    label: "8. Your Privacy Rights",
    content: (
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">8. Your Privacy Rights</h2>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          As a user of Eturf, you have the following rights:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
          <li><strong>Access:</strong> Request a copy of the personal data we hold about you</li>
          <li><strong>Correction:</strong> Request correction of inaccurate or incomplete information</li>
          <li><strong>Deletion:</strong> Request deletion of your account and associated personal data</li>
          <li><strong>Portability:</strong> Request your data in a structured, machine-readable format</li>
          <li><strong>Notification opt-out:</strong> Disable push notifications through your device settings</li>
          <li><strong>Location opt-out:</strong> Revoke location permission through your device settings</li>
        </ul>
        <p className="text-[15px] leading-7 text-muted print:text-black/80 mt-4">
          To exercise any of these rights, contact us at: <a href="mailto:support@eturf.app" className="text-lime hover:underline font-semibold transition-all">support@eturf.app</a>. We will respond within 30 days.
        </p>
      </div>
    ),
  },
  {
    id: "cookies-tracking",
    label: "9. Cookies & Tracking",
    content: (
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">9. Cookies and Tracking Technologies</h2>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          Our mobile App does not use browser cookies. However, we use similar technologies including:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
          <li>Firebase Analytics SDK — for anonymous, aggregated usage analytics</li>
          <li>FCM tokens — to deliver push notifications to your device</li>
        </ul>
        <p className="text-[15px] leading-7 text-muted print:text-black/80 mt-4">
          You can opt out of Firebase Analytics by disabling analytics in your device settings or by contacting us.
        </p>
      </div>
    ),
  },
  {
    id: "third-party-links",
    label: "10. Third-Party Links",
    content: (
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">10. Third-Party Links and Services</h2>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          The App may contain links to third-party websites or services (such as Google Maps for venue directions or payment provider pages). We are not responsible for the privacy practices of these third parties. We encourage you to review their privacy policies before providing any information.
        </p>
      </div>
    ),
  },
  {
    id: "changes-policy",
    label: "11. Changes to Policy",
    content: (
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">11. Changes to This Privacy Policy</h2>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          We may update this Privacy Policy from time to time to reflect changes in our practices or applicable laws. When we make material changes, we will:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
          <li>Update the &ldquo;Effective Date&rdquo; at the top of this policy</li>
          <li>Send a push notification to all active users</li>
          <li>Display an in-app notice on your next login</li>
        </ul>
        <p className="text-[15px] leading-7 text-muted print:text-black/80 mt-4">
          Your continued use of the App after changes are posted constitutes your acceptance of the updated policy.
        </p>
      </div>
    ),
  },
  {
    id: "contact-us",
    label: "12. Contact Us",
    content: (
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">12. Contact Us</h2>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          If you have any questions, concerns, or requests regarding this Privacy Policy, please contact us:
        </p>
        <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 text-sm text-muted print:border-black/10 print:bg-transparent">
          <p className="font-semibold text-white print:text-black">Eturf</p>
          <p className="mt-1">Bangladesh</p>
          <p className="mt-2 text-lime font-medium print:text-black">
            Email:{" "}
            <a href="mailto:support@eturf.app" className="hover:underline text-lime print:text-black transition-all">
              support@eturf.app
            </a>
          </p>
        </div>
      </div>
    ),
  },
];

export default function PrivacyPolicy() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: BASE_URL },
          { name: "Privacy Policy", url: `${BASE_URL}/privacy` },
        ]}
      />
      <Navbar />
      <LegalLayout 
        title="Privacy Policy"
        effectiveDate="June 14, 2026"
        lastUpdated="June 14, 2026"
        sections={sections}
      />
      <Footer />
    </>
  );
}
