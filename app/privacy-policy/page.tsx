import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | ToolNest",
  description:
    "Read ToolNest's Privacy Policy to understand how we handle information, cookies, and your privacy when using our free online tools.",
  alternates: {
    canonical: "https://toolnest-sooty-three.vercel.app/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-white px-5 py-16 text-slate-800">
      <article className="mx-auto max-w-4xl">
        <h1 className="mb-4 text-4xl font-bold">
          Privacy Policy
        </h1>

        <p className="mb-8 text-slate-500">
          Last updated: December 30, 2026
        </p>

        <p className="mb-6 leading-8">
          Welcome to ToolNest. Your privacy is important to us.
          This Privacy Policy explains how information may be
          collected, used, and protected when you visit our
          website and use our online tools.
        </p>

        <h2 className="mb-3 mt-8 text-2xl font-bold">
          1. Information We Collect
        </h2>
        <p className="leading-8">
          We may collect information that you voluntarily provide,
          such as information submitted through contact forms.
          We may also collect technical information, including
          browser type, device information, IP address, and
          website usage data through hosting and analytics services.
        </p>

        <h2 className="mb-3 mt-8 text-2xl font-bold">
          2. Uploaded Files
        </h2>
        <p className="leading-8">
          ToolNest provides tools for working with PDFs, images,
          text, and other files. File processing and storage
          practices may vary depending on the tool and the
          technology used. Please avoid uploading confidential
          or sensitive information.
        </p>

        <h2 className="mb-3 mt-8 text-2xl font-bold">
          3. How We Use Information
        </h2>
        <ul className="list-disc space-y-2 pl-6 leading-8">
          <li>To operate and maintain our website.</li>
          <li>To improve our tools and user experience.</li>
          <li>To understand website performance and usage.</li>
          <li>To respond to questions and support requests.</li>
          <li>To protect our website against misuse and abuse.</li>
        </ul>

        <h2 className="mb-3 mt-8 text-2xl font-bold">
          4. Cookies and Tracking
        </h2>
        <p className="leading-8">
          Our website or third-party services may use cookies
          and similar technologies to support website functionality,
          remember preferences, analyze traffic, and provide
          advertising where enabled. You can manage cookies
          through your browser settings.
        </p>

        <h2 className="mb-3 mt-8 text-2xl font-bold">
          5. Third-Party Services
        </h2>
        <p className="leading-8">
          ToolNest may use third-party services such as website
          hosting, analytics, and advertising providers.
          These services may process technical information
          according to their own privacy policies.
        </p>

        <h2 className="mb-3 mt-8 text-2xl font-bold">
          6. Advertising
        </h2>
        <p className="leading-8">
          We may display advertisements through third-party
          advertising partners, including Google AdSense,
          if enabled. Advertising partners may use cookies
          or similar technologies to provide and measure ads.
          Their data practices are governed by their own
          privacy policies.
        </p>

        <h2 className="mb-3 mt-8 text-2xl font-bold">
          7. Data Security
        </h2>
        <p className="leading-8">
          We take reasonable measures to protect information
          handled by our website. However, no online service
          can guarantee complete security.
        </p>

        <h2 className="mb-3 mt-8 text-2xl font-bold">
          8. Children's Privacy
        </h2>
        <p className="leading-8">
          ToolNest is not intended to knowingly collect
          personal information from children without
          appropriate consent.
        </p>

        <h2 className="mb-3 mt-8 text-2xl font-bold">
          9. Your Privacy Rights
        </h2>
        <p className="leading-8">
          Depending on your location, you may have rights
          to access, correct, or request deletion of
          personal information. Contact us to make a request.
        </p>

        <h2 className="mb-3 mt-8 text-2xl font-bold">
          10. Changes to This Policy
        </h2>
        <p className="leading-8">
          We may update this Privacy Policy from time to time.
          Any updates will be published on this page with
          a revised update date.
        </p>

        <h2 className="mb-3 mt-8 text-2xl font-bold">
          11. Contact Us
        </h2>
        <p className="leading-8">
          If you have questions about this Privacy Policy,
          please contact us through our Contact page.
        </p>

        <p className="mt-12 border-t pt-6 text-sm text-slate-500">
          © 2026 ToolNest. All rights reserved.
        </p>
      </article>
    </main>
  );
}
