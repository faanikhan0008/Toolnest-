
"use client";

import { useState } from "react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const subject = encodeURIComponent(
      `ToolNest Contact Message from ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:faanikhan999@gmail.com?subject=${subject}&body=${body}`;
  }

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
              className="mt-2 block text-indigo-600"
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
              className="mt-2 block break-all text-indigo-600"
            >
              faanikhan999@gmail.com
            </a>
          </div>

        </div>

        <div className="mt-12 border-t border-slate-200 pt-8">
          <h2 className="text-2xl font-extrabold text-[#14213d]">
            Send Us a Message
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Fill out the form below to contact us.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">

            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">
                Your Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">
                Your Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">
                Your Message
              </label>
              <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here..."
                className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-indigo-600 px-6 py-3.5 font-bold text-white transition hover:bg-indigo-700"
            >
              Send Message
            </button>

          </form>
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
