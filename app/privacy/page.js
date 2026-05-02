import Link from 'next/link'

export const metadata = {
  title: 'Privacy Policy | PercentCalc',
  description:
    'PercentCalc privacy policy — no personal data collected, no account required, Google AdSense cookie information, and data practices explained.',
  alternates: { canonical: 'https://percentcalc.com/privacy' },
}

const SECTIONS = [
  {
    id: 'overview',
    heading: 'Overview',
    body: (
      <>
        <p>
          PercentCalc (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) operates
          percentcalc.com. This page explains what data we collect, what we do not collect,
          and how advertising on the site works. The short version: we do not collect any
          personal information, we do not require an account, and we do not share data with
          third parties beyond what Google AdSense requires to serve ads.
        </p>
      </>
    ),
  },
  {
    id: 'no-personal-data',
    heading: 'No Personal Data Collected',
    body: (
      <>
        <p>
          PercentCalc does not collect, store, or process any personal information. Specifically:
        </p>
        <ul className="list-disc list-inside mt-3 space-y-1.5 pl-1">
          <li>No account or sign-up is required to use any calculator.</li>
          <li>No name, email address, or contact information is collected.</li>
          <li>All calculator inputs (numbers, percentages, prices) are processed entirely in your browser. Nothing you type is sent to our servers.</li>
          <li>We do not use analytics tools that track individual users or build profiles.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'adsense',
    heading: 'Google AdSense & Advertising Cookies',
    body: (
      <>
        <p>
          PercentCalc displays advertisements served by Google AdSense. Google may use cookies
          and similar technologies to serve ads based on your prior visits to this or other websites.
          This is standard behaviour for ad-supported websites.
        </p>
        <p className="mt-3">
          Google&apos;s use of advertising cookies enables it and its partners to serve ads to you
          based on your visit to our site and/or other sites on the Internet. You can opt out of
          personalised advertising by visiting{' '}
          <a
            href="https://www.google.com/settings/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-700 hover:underline font-medium"
          >
            Google Ad Settings
          </a>
          . You may also opt out of a third-party vendor&apos;s use of cookies for personalised
          advertising by visiting{' '}
          <a
            href="https://www.aboutads.info/choices/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-700 hover:underline font-medium"
          >
            aboutads.info
          </a>
          .
        </p>
        <p className="mt-3">
          For more information on how Google uses data from sites that use its advertising
          services, see{' '}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-700 hover:underline font-medium"
          >
            Google&apos;s Privacy & Terms
          </a>
          .
        </p>
      </>
    ),
  },
  {
    id: 'cookies',
    heading: 'Cookies',
    body: (
      <>
        <p>
          PercentCalc does not set any first-party cookies. The only cookies present on the site
          are set by Google AdSense for advertising purposes, as described in the section above.
          If you browse with an ad-blocker or with cookies disabled, the calculators will work
          exactly the same — no functionality depends on cookies.
        </p>
      </>
    ),
  },
  {
    id: 'third-parties',
    heading: 'No Data Shared With Third Parties',
    body: (
      <>
        <p>
          We do not sell, trade, or otherwise transfer your information to third parties. No
          user data is shared with any company, advertiser, or data broker. The only
          third-party involvement on this site is Google AdSense, whose data practices are
          governed by{' '}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-700 hover:underline font-medium"
          >
            Google&apos;s Privacy Policy
          </a>
          .
        </p>
      </>
    ),
  },
  {
    id: 'children',
    heading: "Children's Privacy",
    body: (
      <p>
        PercentCalc does not knowingly collect any information from children under 13. The site
        contains no registration forms and gathers no personal data, so no special handling is
        required. If you believe a child has provided personal information through our site,
        please contact us and we will address it promptly.
      </p>
    ),
  },
  {
    id: 'changes',
    heading: 'Changes to This Policy',
    body: (
      <p>
        We may update this privacy policy from time to time. Any changes will be reflected by
        the &quot;Last updated&quot; date below. Continued use of the site after changes are
        posted constitutes acceptance of the updated policy.
      </p>
    ),
  },
  {
    id: 'contact',
    heading: 'Contact',
    body: (
      <p>
        Questions or concerns about this privacy policy? Email us at{' '}
        <a href="mailto:hello@percentcalc.com" className="text-indigo-700 hover:underline font-medium">
          hello@percentcalc.com
        </a>
        . You can also read our{' '}
        <Link href="/about" className="text-indigo-700 hover:underline font-medium">
          About page
        </Link>{' '}
        for more information about how the site works.
      </p>
    ),
  },
]

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">

      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 leading-tight mb-2">
          Privacy Policy
        </h1>
        <p className="text-sm text-gray-400">Last updated: 2 May 2026</p>
      </div>

      {/* ── Summary callout ──────────────────────────────────────────────── */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-5 py-4 mb-10">
        <p className="text-sm font-semibold text-emerald-800 mb-1">The short version</p>
        <ul className="text-sm text-emerald-700 space-y-1 list-disc list-inside pl-1">
          <li>No personal data is collected — ever.</li>
          <li>No account or sign-up is required.</li>
          <li>Your calculator inputs never leave your browser.</li>
          <li>Ads are served by Google AdSense (third-party cookies may apply).</li>
          <li>We do not share any data with third parties.</li>
        </ul>
      </div>

      {/* ── Policy sections ──────────────────────────────────────────────── */}
      <div className="space-y-10">
        {SECTIONS.map(({ id, heading, body }) => (
          <section key={id} aria-labelledby={`${id}-heading`}>
            <h2
              id={`${id}-heading`}
              className="text-lg font-bold text-gray-900 mb-3 pb-2 border-b border-gray-100"
            >
              {heading}
            </h2>
            <div className="text-sm text-gray-600 leading-relaxed space-y-2">
              {body}
            </div>
          </section>
        ))}
      </div>

    </div>
  )
}
