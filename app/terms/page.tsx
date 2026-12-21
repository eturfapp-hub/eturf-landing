import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LegalLayout, LegalSection } from "@/components/LegalLayout";
import { BreadcrumbJsonLd, BASE_URL } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Read the terms and conditions for using Eturf to book indoor sports venues in Bangladesh. Covers bookings, payments, cancellations, and user responsibilities.",
  alternates: {
    canonical: "/terms",
  },
};

const sections: LegalSection[] = [
  {
    id: "acceptance-terms",
    label: "1. Acceptance of Terms",
    content: (
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">1. Acceptance of Terms</h2>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          These Terms of Service (&ldquo;Terms&rdquo;) constitute a legally binding agreement between you and Eturf (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) governing your access to and use of the Eturf mobile application and related services (collectively, the &ldquo;App&rdquo;).
        </p>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          By creating an account or using the App, you confirm that you have read, understood, and agree to be bound by these Terms. If you do not agree, do not use the App.
        </p>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          We reserve the right to update these Terms at any time. Continued use of the App after changes constitutes acceptance of the updated Terms.
        </p>
      </div>
    ),
  },
  {
    id: "eligibility",
    label: "2. Eligibility",
    content: (
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">2. Eligibility</h2>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          To use Eturf, you must:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
          <li>Be at least 18 years of age</li>
          <li>Be a resident of or physically located in Bangladesh during use</li>
          <li>Have a valid Bangladesh mobile phone number for OTP verification</li>
          <li>Have the legal capacity to enter into a binding agreement</li>
          <li>Not have been previously banned or suspended from the App</li>
        </ul>
        <p className="text-[15px] leading-7 text-muted print:text-black/80 mt-4">
          By registering, you represent and warrant that you meet all eligibility requirements above.
        </p>
      </div>
    ),
  },
  {
    id: "user-accounts",
    label: "3. User Accounts",
    content: (
      <div className="space-y-6">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">3. User Accounts</h2>
        
        <div className="space-y-3">
          <h3 className="font-display text-base font-semibold text-white/95 print:text-black">3.1 Registration</h3>
          <p className="text-[15px] leading-7 text-muted print:text-black/80">
            To access most features, you must register an account using your Bangladesh phone number. You agree to provide accurate, current, and complete information during registration and to keep it updated.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="font-display text-base font-semibold text-white/95 print:text-black">3.2 Account Security</h3>
          <p className="text-[15px] leading-7 text-muted print:text-black/80">
            You are responsible for maintaining the confidentiality of your account credentials. You agree to:
          </p>
          <ul className="list-disc pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
            <li>Not share your OTP or account access with others</li>
            <li>Notify us immediately at <a href="mailto:support@eturf.app" className="text-lime hover:underline font-semibold">support@eturf.app</a> if you suspect unauthorized access</li>
            <li>Be responsible for all activity that occurs under your account</li>
          </ul>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="font-display text-base font-semibold text-white/95 print:text-black">3.3 One Account Per User</h3>
          <p className="text-[15px] leading-7 text-muted print:text-black/80">
            Each individual may only maintain one active account. Creating multiple accounts to abuse referral rewards, circumvent bans, or gain unfair advantage is prohibited.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "bookings-payments",
    label: "4. Bookings & Payments",
    content: (
      <div className="space-y-6">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">4. Bookings and Payments</h2>
        
        <div className="space-y-3">
          <h3 className="font-display text-base font-semibold text-white/95 print:text-black">4.1 Slot Booking</h3>
          <p className="text-[15px] leading-7 text-muted print:text-black/80">
            Eturf allows players to browse and book indoor sports venue slots. All bookings are subject to real-time availability. A booking is confirmed only after successful payment verification.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="font-display text-base font-semibold text-white/95 print:text-black">4.2 Payment</h3>
          <p className="text-[15px] leading-7 text-muted print:text-black/80">
            Payments are processed through authorized payment providers including bKash and Nagad. By initiating a payment, you agree to:
          </p>
          <ul className="list-disc pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
            <li>Pay the full amount displayed at checkout including any applicable fees</li>
            <li>Comply with the terms and conditions of your chosen payment provider</li>
            <li>Not initiate chargebacks or disputes in bad faith</li>
          </ul>
          <p className="text-[15px] leading-7 text-muted print:text-black/80 mt-3">
            The price shown to you is the booking price. Eturf takes a commission from the venue owner out of that amount (see section 6.3); you pay no extra fee for it.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="font-display text-base font-semibold text-white/95 print:text-black">4.3 Payment Expiry</h3>
          <p className="text-[15px] leading-7 text-muted print:text-black/80">
            After initiating a booking, your slot is held for the payment time shown at checkout. If payment is not completed within that time, the slot will be automatically released and the reservation cancelled. Eturf is not responsible for slots becoming unavailable due to payment timeout.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="font-display text-base font-semibold text-white/95 print:text-black">4.4 Cancellations and Refunds</h3>
          <p className="text-[15px] leading-7 text-muted print:text-black/80">
            Cancellation and refund policies are as follows:
          </p>
          <ul className="list-disc pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
            <li>Cancellations made more than 24 hours before the booking start time: full refund of the amount you paid online</li>
            <li>Cancellations made within 24 hours of the booking start time: no refund</li>
            <li>If the venue or Eturf cancels your booking: full refund of the amount you paid online</li>
          </ul>
          <p className="text-[15px] leading-7 text-muted print:text-black/80 mt-3">
            Refunds are sent by Eturf to the bKash or Nagad number you paid from, and we record the transaction. If you have not received a refund you are owed, contact support with your booking ID.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "user-conduct",
    label: "5. User Conduct",
    content: (
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">5. User Conduct</h2>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          You agree not to use the App to:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
          <li>Violate any applicable laws or regulations of Bangladesh</li>
          <li>Submit false, misleading, or fraudulent reviews or booking information</li>
          <li>Harass, threaten, or harm other users, venue owners, or staff</li>
          <li>Manipulate the referral or points system through fraudulent means</li>
          <li>Attempt to gain unauthorized access to other accounts or App systems</li>
          <li>Scrape, crawl, or harvest data from the App without written permission</li>
          <li>Upload content that is defamatory, obscene, or infringes third-party rights</li>
          <li>Use the App for any commercial purpose not expressly authorized by us</li>
        </ul>
        <p className="text-[15px] leading-7 text-muted print:text-black/80 mt-4">
          Violation of these conduct rules may result in immediate account suspension or permanent ban.
        </p>
      </div>
    ),
  },
  {
    id: "venue-owners",
    label: "6. Venue Owners",
    content: (
      <div className="space-y-6">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">6. Venue Owners</h2>
        
        <div className="space-y-3">
          <h3 className="font-display text-base font-semibold text-white/95 print:text-black">6.1 Owner Applications</h3>
          <p className="text-[15px] leading-7 text-muted print:text-black/80">
            Venue owners must submit an application for each ground. Applications are subject to admin review and approval before the venue appears in the marketplace. We reserve the right to reject applications that do not meet our quality or compliance standards.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="font-display text-base font-semibold text-white/95 print:text-black">6.2 Owner Responsibilities</h3>
          <p className="text-[15px] leading-7 text-muted print:text-black/80">
            Approved venue owners agree to:
          </p>
          <ul className="list-disc pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
            <li>Maintain accurate and up-to-date venue information, pricing, and slot availability</li>
            <li>Honor all confirmed bookings made through the App</li>
            <li>Maintain the venue in the condition described on the App</li>
            <li>Comply with all applicable laws regarding sports facility operation in Bangladesh</li>
            <li>Not engage in discriminatory practices against any user</li>
          </ul>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="font-display text-base font-semibold text-white/95 print:text-black">6.3 Platform Commission</h3>
          <p className="text-[15px] leading-7 text-muted print:text-black/80">
            Eturf charges a platform commission on each booking, currently 10% of the booking amount, which is deducted from the amount paid to the venue owner. Eturf may change the rate; a change applies only to bookings made after it. Payouts are processed according to the payout schedule in your Owner Dashboard.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "reviews-ratings",
    label: "7. Reviews & Ratings",
    content: (
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">7. Reviews and Ratings</h2>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          Only users who have completed a verified booking at a venue may submit a review. By submitting a review, you agree that:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
          <li>Your review is honest, accurate, and based on your actual experience</li>
          <li>You will not post fake, incentivized, or malicious reviews</li>
          <li>Your review may be displayed publicly on the venue page</li>
          <li>We may remove reviews that violate these Terms without prior notice</li>
        </ul>
      </div>
    ),
  },
  {
    id: "points-referrals",
    label: "8. Points & Referrals",
    content: (
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">8. Points, Referrals, and Offers</h2>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          Eturf operates a loyalty points system and referral program. Points and referral rewards:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
          <li>Have no cash value and cannot be withdrawn as money</li>
          <li>May only be redeemed for discounts on future bookings within the App</li>
          <li>May expire or be adjusted at our discretion with reasonable notice</li>
          <li>Cannot be transferred between accounts</li>
        </ul>
        <p className="text-[15px] leading-7 text-muted print:text-black/80 mt-4">
          We reserve the right to modify, suspend, or terminate the points or referral program at any time. Fraudulent manipulation of these programs will result in account suspension and forfeiture of all points and rewards.
        </p>
      </div>
    ),
  },
  {
    id: "intellectual-property",
    label: "9. Intellectual Property",
    content: (
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">9. Intellectual Property</h2>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          All content, features, and functionality of the App &mdash; including but not limited to the Eturf name, logo, design, text, graphics, and software &mdash; are owned by Eturf and are protected by applicable intellectual property laws.
        </p>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          You are granted a limited, non-exclusive, non-transferable, revocable license to use the App for its intended personal, non-commercial purposes. You may not copy, modify, distribute, sell, or reverse-engineer any part of the App.
        </p>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          User-generated content (such as profile photos and reviews) remains your property, but you grant Eturf a worldwide, royalty-free license to use, display, and distribute such content within the App.
        </p>
      </div>
    ),
  },
  {
    id: "disclaimers",
    label: "10. Disclaimers",
    content: (
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">10. Disclaimers</h2>
        <p className="text-[15px] leading-7 text-muted uppercase font-semibold print:text-black">
          The App is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo; without warranties of any kind, express or implied. We do not warrant that:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
          <li>The App will be uninterrupted, error-free, or secure at all times</li>
          <li>Venue listings are always accurate, complete, or up to date</li>
          <li>All bookings will be honored by venue owners</li>
        </ul>
        <p className="text-[15px] leading-7 text-muted print:text-black/80 mt-4">
          Eturf acts as a marketplace connecting players with venue owners and is not responsible for the quality, safety, or legality of any venue or sports activity.
        </p>
      </div>
    ),
  },
  {
    id: "limitation-liability",
    label: "11. Limitation of Liability",
    content: (
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">11. Limitation of Liability</h2>
        <p className="text-[15px] leading-7 text-muted print:text-black/80 text-justify">
          To the maximum extent permitted by applicable law in Bangladesh, Eturf shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of or inability to use the App, including but not limited to:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
          <li>Personal injury sustained at a booked venue</li>
          <li>Loss of data, bookings, or payments due to technical failure</li>
          <li>Unauthorized access to your account</li>
          <li>Actions or omissions of venue owners</li>
        </ul>
        <p className="text-[15px] leading-7 text-muted print:text-black/80 mt-4">
          Our total aggregate liability to you for any claim shall not exceed the total amount paid by you through the App in the 3 months preceding the claim.
        </p>
      </div>
    ),
  },
  {
    id: "governing-law",
    label: "12. Governing Law",
    content: (
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">12. Governing Law and Dispute Resolution</h2>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          These Terms are governed by and construed in accordance with the laws of the People&apos;s Republic of Bangladesh. Any disputes arising out of or relating to these Terms or your use of the App shall be subject to the exclusive jurisdiction of the courts of Bangladesh.
        </p>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          Before initiating any legal proceeding, you agree to first contact us at <a href="mailto:support@eturf.app" className="text-lime hover:underline font-semibold">support@eturf.app</a> and allow 30 days for good-faith resolution of the dispute.
        </p>
      </div>
    ),
  },
  {
    id: "termination",
    label: "13. Termination",
    content: (
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">13. Termination</h2>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          We reserve the right to suspend or permanently terminate your account at any time, with or without notice, if:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
          <li>You breach any provision of these Terms</li>
          <li>We are required to do so by law or regulatory authority</li>
          <li>Your account poses a risk to the platform or other users</li>
        </ul>
        <p className="text-[15px] leading-7 text-muted print:text-black/80 mt-4">
          You may delete your account at any time through the App settings or by contacting us. Upon termination, your right to use the App ceases immediately. Outstanding obligations (such as pending payments) survive termination.
        </p>
      </div>
    ),
  },
  {
    id: "changes-terms",
    label: "14. Changes to Terms",
    content: (
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">14. Changes to These Terms</h2>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          We may update these Terms from time to time. When material changes are made, we will:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-[15px] leading-7 text-muted print:text-black/80">
          <li>Update the &ldquo;Effective Date&rdquo; at the top of this document</li>
          <li>Send a push notification to all active users</li>
          <li>Display an in-app notice requiring acknowledgment before continued use</li>
        </ul>
      </div>
    ),
  },
  {
    id: "contact-us",
    label: "15. Contact Us",
    content: (
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white md:text-2xl print:text-black">15. Contact Us</h2>
        <p className="text-[15px] leading-7 text-muted print:text-black/80">
          For any questions, concerns, or notices regarding these Terms of Service, please contact:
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

export default function TermsOfService() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: BASE_URL },
          { name: "Terms of Service", url: `${BASE_URL}/terms` },
        ]}
      />
      <Navbar />
      <LegalLayout 
        title="Terms of Service"
        effectiveDate="June 14, 2026"
        lastUpdated="June 14, 2026"
        sections={sections}
      />
      <Footer />
    </>
  );
}
