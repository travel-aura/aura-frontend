import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { Email } from "@/components/legal/LegalPage";

export const metadata: Metadata = { title: "Privacy policy · Vieuu" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy">
      <p>
        Vieuu is an app for finding and sharing photo spots, run by Jasmine Gau. This policy explains what we collect,
        why, who we share it with, and the choices you have. Questions: <Email />.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Your account.</strong> Your email address and password, or, if you use Sign in with Google, the email
          address and name from your Google account. Passwords are handled by our login provider and are never visible to us.
          Your display name, bio and profile photo, if you add them.
        </li>
        <li>
          <strong>Your posts.</strong> Photos, titles, descriptions, tags and the spot you choose. When you upload, the app
          reads from each photo where it was taken (GPS location), when it was taken (with time zone), which way the camera
          faced, altitude and GPS accuracy. We use these to put the post on the map, mark it as verified, and look up its city,
          country and nearby place names.
        </li>
        <li>
          <strong>Hide exact location.</strong> If you turn this on for a post, we store only a position rounded to about
          1 km and don&apos;t keep the camera direction or altitude.
        </li>
        <li>
          <strong>Photo files.</strong> Your browser converts each photo into a new image file before uploading it, so other
          hidden information in the original file, such as the camera model, isn&apos;t stored.
        </li>
        <li>
          <strong>Your activity.</strong> Who you follow, posts you like or save, notifications, reports you send and
          accounts you block.
        </li>
        <li>
          <strong>Your current location, if you allow it.</strong> Your browser can share where you are so we can sort
          nearby spots and show distances and walking directions. We use it for that request only and don&apos;t save it
          to your account.
        </li>
        <li>
          <strong>Technical information.</strong> Our servers keep standard logs (IP address, browser type, the request
          and the time) for security, preventing abuse and fixing problems. Your sign-in session and language choice are
          kept in your browser&apos;s local storage.
        </li>
      </ul>
      <p>We don&apos;t use advertising or analytics trackers, and we don&apos;t sell your information.</p>

      <h2>What other people can see</h2>
      <ul>
        <li>
          Your posts: photos, title, description, tags, details such as when the photo was taken, and the location
          (the exact spot, or only the approximate area if you hid it). Anyone with a post&apos;s link can view it.
        </li>
        <li>
          Your profile: name, profile photo, bio, posts, the cities and countries you&apos;ve posted in, your photo-walk
          guides, and follower counts. Profiles are visible to people who are signed in.
        </li>
        <li>
          Your email address is not shown to other users. If you haven&apos;t set a display name, the part of your email
          address before the @ is used as your name, so we recommend setting one in Edit profile.
        </li>
      </ul>

      <h2>How we use your information</h2>
      <ul>
        <li>To run Vieuu: show posts on the map and in feeds, build city guides, verify spots, and send notifications.</li>
        <li>To keep people safe: handle reports, hide or remove content that breaks our <Link href="/terms">terms</Link>, and prevent spam and abuse.</li>
        <li>To fix problems and improve the app.</li>
      </ul>

      <h2>Who we share it with</h2>
      <p>We use a few companies to run the app. They process data for us under their own security and privacy terms:</p>
      <ul>
        <li><strong>Supabase</strong>: our database, sign-in and photo storage.</li>
        <li><strong>Google Cloud</strong>: runs our servers (in the United States) and keeps our server logs.</li>
        <li><strong>Mapbox</strong>: maps, place search and place names. It receives the locations and search text involved, and your IP address when maps load.</li>
        <li><strong>Google</strong>: only if you use Sign in with Google.</li>
      </ul>
      <p>
        We may also share information if the law requires it, or to protect people from harm. Your information may be
        stored and processed in the United States and other countries where these providers operate.
      </p>

      <h2>How long we keep it</h2>
      <ul>
        <li>Your posts and profile are kept until you delete them or your account.</li>
        <li>
          Deleting your account (Settings → Delete account) removes your profile, posts, photos, likes, saves, follows,
          notifications and sign-in right away. Backups kept by our database provider can hold copies for a short time
          before they are overwritten.
        </li>
        <li>Server logs are kept for about 30 days.</li>
        <li>Reports are kept while we review them and for a reasonable time afterwards to deal with repeated abuse.</li>
      </ul>

      <h2>Your choices and rights</h2>
      <ul>
        <li>Edit your profile and posts, hide the exact location of a post, or delete posts at any time.</li>
        <li>Block or report accounts and posts.</li>
        <li>Delete your account in Settings.</li>
        <li>
          Email <Email /> to get a copy of your data, correct something, or ask any question. Depending on where you live
          (for example California, the EU or the UK) you may have further rights, such as to object to or restrict how we
          use your data. We&apos;ll respond to requests within 30 days.
        </li>
      </ul>

      <h2>Children</h2>
      <p>
        Vieuu is not for children under 13, and they may not create an account. If we learn that we have information
        from a child under 13, we will delete it. Contact <Email /> if you think this has happened.
      </p>

      <h2>Security</h2>
      <p>
        Connections to Vieuu are encrypted, and only our own server can read or change the database. No system is
        perfectly secure, so we can&apos;t guarantee absolute security.
      </p>

      <h2>Changes</h2>
      <p>
        If we change this policy, we&apos;ll update the date at the top. For significant changes, we&apos;ll let you know
        in the app.
      </p>

      <h2>Contact</h2>
      <p>Jasmine Gau, Vieuu: <Email /></p>
    </LegalPage>
  );
}
