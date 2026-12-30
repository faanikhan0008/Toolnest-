export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-16">
      <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">

        <div className="text-center">
          <h1 className="text-4xl font-black text-[#14213d]">
            Contact Us
          </h1>
          <p className="mt-4 text-slate-500">
            Have a question or need help? Get in touch with us.
          </p>
        </div>

        <div className="mt-10 space-y-6">

          <div className="rounded-2xl bg-indigo-50 p-5">
            <h2 className="font-bold text-indigo-900">
              Contact Person
            </h2>
            <p className="mt-2 text-lg font-semibold text-slate-700">
              MUHAMMAD IRFAN
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-5">
            <h2 className="font-bold text-[#14213d]">
              Phone Number
            </h2>
            <a
              href="tel:+923269633126"
              className="mt-2 block text-indigo-600 hover:underline"
            >
              +923269633126
            </a>
          </div>

          <div className="rounded-2xl bg-slate-50 p-5">
            <h2 className="font-bold text-[#14213d]">
              Email Address
            </h2>
            <a
              href="mailto:faanikhan999@gmail.com"
              className="mt-2 block break-all text-indigo-600 hover:underline"
            >
              faanikhan999@gmail.com
            </a>
          </div>

        </div>

        <div className="mt-10 text-center">
          <a
            href="/"
            className="inline-block rounded-xl bg-indigo-600 px-7 py-3 font-bold text-white hover:bg-indigo-700"
          >
            Back to Home
          </a>
        </div>

      </div>
    </main>
  );
}
