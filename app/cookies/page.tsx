import Link from "next/link";
import {
  Cookie,
  ShieldCheck,
  Settings,
  BarChart3,
  Globe,
  Mail,
  ArrowRight,
  Clock
} from "lucide-react";

const sections = [
  {
    icon: Cookie,
    title: "1. What Are Cookies?",
    text: "Cookies are small text files that websites may store on your device when you visit them. They help websites remember certain information about your visit, improve functionality and understand how visitors interact with the website."
  },
  {
    icon: Settings,
    title: "2. How We Use Cookies",
    text: "ToolNest may use cookies or similar technologies to support website functionality, remember preferences, improve user experience and understand website performance. The actual cookies used depend on the features and services enabled on the website."
  },
  {
    icon: ShieldCheck,
    title: "3. Essential Cookies",
    text: "Essential cookies may be required for basic website functions, security and navigation. These cookies help the website operate properly and cannot always be disabled through website settings."
  },
  {
    icon: BarChart3,
    title: "4. Analytics Cookies",
    text: "If analytics services are enabled, cookies may help us understand visitor activity, popular pages, website performance and general usage patterns. This information can help us improve ToolNest."
  },
  {
    icon: Globe,
    title: "5. Advertising and Third-Party Cookies",
    text: "If advertising or third-party services are introduced, those providers may use their own cookies or similar technologies according to their respective privacy policies. We will update this policy when relevant services are enabled."
  },
  {
    icon: Settings,
    title: "6. Managing Your Cookie Preferences",
    text: "You can manage or delete cookies through your browser settings. Most modern browsers allow you to block cookies, remove existing cookies or receive notifications when cookies are being used. Blocking certain cookies may affect website functionality."
  },
  {
    icon: ShieldCheck,
    title: "7. Your Privacy",
    text: "Cookies and similar technologies may collect technical information about your browser or device. Please review our Privacy Policy to understand how personal information is handled."
  },
  {
    icon: Globe,
    title: "8. International Visitors",
    text: "Cookie and privacy requirements can differ between countries. Where applicable, ToolNest will seek to follow relevant requirements regarding transparency, consent and user choices."
  },
  {
    icon: Clock,
    title: "9. Updates to This Policy",
    text: "We may update this Cookie Policy when our website, technology or legal requirements change. Updated information will be published on this page with a revised update date."
  },
  {
    icon: Mail,
    title: "10. Contact Us",
    text: "If you have questions about this Cookie Policy or how cookies are used on ToolNest, please contact us using the details below."
  }
];

export default function CookiePolicyPage() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-600 text-white">
              <Cookie size={22} />
            </span>
            <span className="text-xl font-black text-[#14213d]">
              Tool<span className="text-indigo-600">Nest</span>
            </span>
          </Link>

          <Link
            href="/"
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
          >
            Back to Home
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#14213d] px-5 py-16 text-center text-white sm:py-24">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-300/30 bg-indigo-400/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-indigo-200">
            <ShieldCheck size={15} />
            Privacy & Transparency
          </span>

          <h1 className="mt-6 text-4xl font-black sm:text-5xl">
            Cookie Policy
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-300">
            Learn how ToolNest uses cookies and similar technologies
            to support website functionality and improve your browsing experience.
          </p>

          <p className="mt-6 text-sm text-indigo-200">
            Last Updated: December 30, 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-5xl px-5 py-14 sm:py-20">

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">

          <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-6">
            <div className="flex items-center gap-3">
              <Cookie className="text-indigo-600" size={25} />
              <h2 className="text-lg font-extrabold text-[#14213d]">
                Your Cookie Choices Matter
              </h2>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              We believe in transparency. This policy explains the types
              of cookies that may be used on ToolNest and how you can
              manage your browser preferences.
            </p>
          </div>

          <div className="mt-10 space-y-10">
            {sections.map((section) => {
              const Icon = section.icon;

              return (
                <section key={section.title}>
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-600">
                      <Icon size={21} />
                    </span>
                    <h2 className="text-lg font-extrabold text-[#14213d] sm:text-xl">
                      {section.title}
                    </h2>
                  </div>

                  <p className="mt-4 pl-0 text-sm leading-8 text-slate-600 sm:pl-14 sm:text-base">
                    {section.text}
                  </p>
                </section>
              );
            })}
          </div>

          {/* Contact */}
          <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h2 className="text-xl font-extrabold text-[#14213d]">
              Contact Information
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              For questions regarding this Cookie Policy, contact the
              ToolNest website owner.
            </p>

            <div className="mt-6 space-y-4 text-sm">
              <div>
                <p className="font-bold text-slate-800">Website Owner</p>
                <p className="mt-1 text-slate-600">MUHAMMAD IRFAN</p>
              </div>

              <div>
                <p className="font-bold text-slate-800">Email Address</p>
                <a
                  href="mailto:faanikhan999@gmail.com"
                  className="mt-1 inline-block break-all text-indigo-600 hover:underline"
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

          {/* Related Policies */}
          <div className="mt-10 border-t border-slate-200 pt-8">
            <h2 className="font-extrabold text-[#14213d]">
              Related Legal Pages
            </h2>

            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/privacy" className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-indigo-600 hover:bg-indigo-50">
                Privacy Policy <ArrowRight size={14} className="ml-1 inline" />
              </Link>

              <Link href="/terms" className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-indigo-600 hover:bg-indigo-50">
                Terms & Conditions <ArrowRight size={14} className="ml-1 inline" />
              </Link>
            </div>
          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white px-5 py-7">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-sm text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} ToolNest. All rights reserved.
          </p>

          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-indigo-600">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-indigo-600">
              Terms
            </Link>
            <Link href="/contact" className="hover:text-indigo-600">
              Contact
            </Link>
          </div>
        </div>
      </footer>

    </main>
  );
}
