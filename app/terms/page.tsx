export default function TermsPage() {
  const sections = [
    {
      title: "1. Acceptance of Terms",
      text: "By accessing or using ToolNest, you agree to follow these Terms and Conditions. If you do not agree with any part of these terms, please discontinue using our website."
    },
    {
      title: "2. About ToolNest",
      text: "ToolNest provides free online utilities designed to help users convert documents, edit images, generate QR codes, calculate values, and perform everyday digital tasks."
    },
    {
      title: "3. Use of Our Services",
      text: "You agree to use ToolNest only for lawful purposes. You must not misuse our services, attempt unauthorized access, interfere with website operations, or use our tools for fraudulent or harmful activities."
    },
    {
      title: "4. User Responsibilities",
      text: "You are responsible for the files, images, text, and other content you process through our tools. You must ensure that you have the necessary rights and permissions to use any content you upload or process."
    },
    {
      title: "5. Privacy and Data Protection",
      text: "We respect your privacy. Different tools may process information differently. Please review our Privacy Policy to understand how information is handled. Avoid submitting confidential or sensitive information unless you understand the processing method."
    },
    {
      title: "6. Intellectual Property",
      text: "The ToolNest website, branding, design, original content, and website materials are protected by applicable intellectual property laws. You may not copy, reproduce, or redistribute our original materials without permission."
    },
    {
      title: "7. Accuracy and Service Availability",
      text: "We aim to provide useful and reliable tools. However, we do not guarantee that every result will be error-free, accurate, uninterrupted, or available at all times. Please verify important results before relying on them."
    },
    {
      title: "8. Third-Party Services",
      text: "Some features may rely on third-party services, libraries, or technologies. ToolNest is not responsible for the availability, policies, or practices of independent third-party services."
    },
    {
      title: "9. Limitation of Liability",
      text: "To the extent permitted by applicable law, ToolNest shall not be liable for losses or damages arising from the use or inability to use our website, tools, or generated results."
    },
    {
      title: "10. Changes to These Terms",
      text: "We may update these Terms and Conditions from time to time. Any changes will be published on this page. Continued use of ToolNest after updates means you accept the revised terms."
    },
    {
      title: "11. Termination of Access",
      text: "We reserve the right to restrict or suspend access to our services if we reasonably believe that a user has violated these terms or misused the website."
    },
    {
      title: "12. Contact Information",
      text: "If you have questions about these Terms and Conditions, you can contact the ToolNest website owner using the contact details provided below."
    }
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <span className="inline-block rounded-full bg-indigo-100 px-4 py-2 text-xs font-bold uppercase tracking-wider text-indigo-700">
            Legal Information
          </span>
          <h1 className="mt-5 text-3xl font-black tracking-tight text-[#14213d] sm:text-5xl">
            Terms & Conditions
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Please read these terms carefully before using ToolNest.
            They explain your rights and responsibilities when using our services.
          </p>
          <p className="mt-4 text-sm font-semibold text-slate-400">
            Last Updated: December 30, 2026
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="mb-8 rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
            <h2 className="font-bold text-indigo-900">
              Welcome to ToolNest
            </h2>
            <p className="mt-2 text-sm leading-7 text-indigo-800">
              These Terms and Conditions govern your access to and use of
              ToolNest. By using our website, you acknowledge that you have
              read and understood these terms.
            </p>
          </div>

          <div className="space-y-8">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-lg font-extrabold text-[#14213d] sm:text-xl">
                  {section.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                  {section.text}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-lg font-extrabold text-[#14213d]">
              Website Owner & Contact
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              For questions or assistance regarding these terms:
            </p>

            <div className="mt-5 space-y-4 text-sm">
              <div>
                <p className="font-bold text-slate-800">Owner</p>
                <p className="mt-1 text-slate-600">MUHAMMAD IRFAN</p>
              </div>
              <div>
                <p className="font-bold text-slate-800">Email Address</p>
                <a
                  href="mailto:faanikhan999@gmail.com"
                  className="mt-1 inline-block text-indigo-600 hover:underline"
                >
                  faanikhan999@gmail.com
                </a>
              </div>
              <div>
                <p className="font-bold text-slate-800">Phone Number</p>
                <a
                  href="tel:+923269633126"
                  className="mt-1 inline-block text-indigo-600 hover:underline"
                >
                  +923269633126
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-200 pt-6 text-center">
            <a
              href="/"
              className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
            >
              Back to Home
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
