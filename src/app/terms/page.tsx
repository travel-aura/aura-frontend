import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { Email } from "@/components/legal/LegalPage";

export const metadata: Metadata = { title: "Terms of use · Vieuu" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of use">
      <p>
        These terms are an agreement between you and Vieuu (run by Jasmine Gau). By creating an account or using Vieuu,
        you agree to them and to our <Link href="/privacy">privacy policy</Link>. If you don&apos;t agree, please don&apos;t use Vieuu.
      </p>

      <h2>1. Who can use Vieuu</h2>
      <ul>
        <li>You must be at least 13 years old. If you&apos;re under 18, you need permission from a parent or guardian.</li>
        <li>Give accurate information, keep your password private, and don&apos;t share your account. You&apos;re responsible for what happens on it.</li>
      </ul>

      <h2>2. Your content</h2>
      <ul>
        <li>You keep ownership of the photos and text you post.</li>
        <li>
          By posting, you give Vieuu a worldwide, non-exclusive, royalty-free license to host, store, resize, convert,
          display and share your content in order to run the app, including on post pages and links that people share.
          This license ends when you delete the content or your account, except for short-lived backup copies.
        </li>
        <li>Only post photos you took yourself or have the right to share.</li>
      </ul>

      <h2>3. What&apos;s not allowed</h2>
      <ul>
        <li>Anything illegal, or that infringes someone else&apos;s copyright or other rights.</li>
        <li>Nudity or sexual content, violence or gore, harassment, threats, or hate against people or groups.</li>
        <li>Spam, scams, misleading posts, or pretending to be someone else.</li>
        <li>
          Other people&apos;s private information, including the location of someone&apos;s home, or photos of people in
          private situations without their consent.
        </li>
        <li>Faking a photo&apos;s location or time, or encouraging others to trespass or break local rules.</li>
        <li>
          Scraping or copying the app&apos;s data in bulk, using bots or automated accounts, getting around security or
          limits, or anything that disrupts the service.
        </li>
      </ul>

      <h2>4. Reports and moderation</h2>
      <ul>
        <li>You can report posts and accounts, and block anyone.</li>
        <li>
          We may remove or hide content, or suspend or close accounts, that break these terms. A post reported by several
          different people may be hidden automatically while we review it.
        </li>
        <li>If you think we got it wrong, email <Email />.</li>
      </ul>

      <h2>5. Copyright complaints</h2>
      <p>
        If you believe a post uses your work without permission, email <Email /> with: a description of your work, a link
        to the post, your contact details, and a statement that you believe in good faith the use isn&apos;t authorized
        and that the information is accurate. We&apos;ll review it and remove the content if appropriate.
      </p>

      <h2>6. Visiting photo spots</h2>
      <p>
        Spots, guides, distances and directions come from users and map services and may be wrong or out of date. We
        don&apos;t check that a spot is safe, legal to visit, or open. Respect private property and local rules, check
        conditions, and take care of your own safety. The &ldquo;verified&rdquo; badge only means the photo&apos;s location
        data matched the spot; it doesn&apos;t mean we have checked the spot.
      </p>

      <h2>7. Ending your account</h2>
      <p>
        You can delete your account at any time in Settings. We may suspend or close accounts that break these terms or
        put others at risk, and we may change or stop features of the app.
      </p>

      <h2>8. Disclaimers</h2>
      <p>
        Vieuu is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without warranties of any kind, to the extent
        the law allows. We don&apos;t promise the app will always be available or error-free.
      </p>

      <h2>9. Limitation of liability</h2>
      <p>
        To the extent the law allows, Vieuu won&apos;t be liable for indirect, incidental or consequential damages, or for
        loss of data, arising from your use of the app. Our total liability for any claim is limited to US$50. Nothing in
        these terms limits rights you have under laws that can&apos;t be changed by agreement.
      </p>

      <h2>10. Governing law</h2>
      <p>These terms are governed by the laws of the State of California, USA, without regard to its conflict-of-law rules.</p>

      <h2>11. Changes</h2>
      <p>
        We may update these terms. We&apos;ll change the date at the top, and tell you in the app about significant changes.
        If you keep using Vieuu after a change, you accept the updated terms.
      </p>

      <h2>12. Contact</h2>
      <p>Jasmine Gau, Vieuu: <Email /></p>
    </LegalPage>
  );
}
