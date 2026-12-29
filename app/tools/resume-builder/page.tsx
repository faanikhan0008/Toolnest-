"use client";

import { useState } from "react";
import { FileText, Download, Plus, Trash2 } from "lucide-react";

export default function ResumeBuilderPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [summary, setSummary] = useState("");
  const [skills, setSkills] = useState("");
  const [education, setEducation] = useState([
    { degree: "", school: "", year: "" },
  ]);
  const [experience, setExperience] = useState([
    { role: "", company: "", duration: "", details: "" },
  ]);

  function updateEducation(index: number, field: string, value: string) {
    setEducation((previous) =>
      previous.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  }

  function updateExperience(index: number, field: string, value: string) {
    setExperience((previous) =>
      previous.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  }

  function downloadResume() {
    window.print();
  }

  const inputClass =
    "mt-1 w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white";

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 dark:bg-slate-950 dark:text-white">
      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 15mm;
          }
          body {
            background: white !important;
          }
          body * {
            visibility: hidden;
          }
          #resume-preview,
          #resume-preview * {
            visibility: visible;
          }
          #resume-preview {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            color: #111827 !important;
            background: white !important;
            box-shadow: none !important;
            border: none !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center no-print">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-900/40">
            <FileText size={28} />
          </div>
          <h1 className="text-3xl font-bold">Free Resume Builder</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Create a professional resume in minutes.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-6 no-print">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="mb-4 text-lg font-bold">Personal Information</h2>

              <label className="block text-sm font-medium">
                Full Name
                <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} placeholder="John Smith" />
              </label>

              <label className="mt-4 block text-sm font-medium">
                Email
                <input type="email" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@example.com" />
              </label>

              <label className="mt-4 block text-sm font-medium">
                Phone
                <input className={inputClass} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1 123 456 7890" />
              </label>

              <label className="mt-4 block text-sm font-medium">
                Address
                <input className={inputClass} value={address} onChange={(e) => setAddress(e.target.value)} placeholder="City, Country" />
              </label>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="mb-4 text-lg font-bold">Professional Summary</h2>
              <textarea
                className={inputClass}
                rows={4}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Write a short professional summary..."
              />
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-bold">Education</h2>
                <button
                  onClick={() => setEducation([...education, { degree: "", school: "", year: "" }])}
                  className="flex items-center gap-1 text-sm font-semibold text-blue-600"
                >
                  <Plus size={17} /> Add
                </button>
              </div>

              {education.map((item, index) => (
                <div key={index} className="mb-4 space-y-3 rounded-lg border border-slate-200 p-3 dark:border-slate-700">
                  <input className={inputClass} placeholder="Degree / Qualification" value={item.degree} onChange={(e) => updateEducation(index, "degree", e.target.value)} />
                  <input className={inputClass} placeholder="School / University" value={item.school} onChange={(e) => updateEducation(index, "school", e.target.value)} />
                  <input className={inputClass} placeholder="Year" value={item.year} onChange={(e) => updateEducation(index, "year", e.target.value)} />
                  {education.length > 1 && (
                    <button onClick={() => setEducation(education.filter((_, i) => i !== index))} className="text-sm text-red-500">
                      <Trash2 size={16} /> Remove
                    </button>
                  )}
                </div>
              ))}
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-bold">Work Experience</h2>
                <button
                  onClick={() => setExperience([...experience, { role: "", company: "", duration: "", details: "" }])}
                  className="flex items-center gap-1 text-sm font-semibold text-blue-600"
                >
                  <Plus size={17} /> Add
                </button>
              </div>

              {experience.map((item, index) => (
                <div key={index} className="mb-4 space-y-3 rounded-lg border border-slate-200 p-3 dark:border-slate-700">
                  <input className={inputClass} placeholder="Job Title" value={item.role} onChange={(e) => updateExperience(index, "role", e.target.value)} />
                  <input className={inputClass} placeholder="Company" value={item.company} onChange={(e) => updateExperience(index, "company", e.target.value)} />
                  <input className={inputClass} placeholder="Duration" value={item.duration} onChange={(e) => updateExperience(index, "duration", e.target.value)} />
                  <textarea className={inputClass} rows={3} placeholder="Job responsibilities..." value={item.details} onChange={(e) => updateExperience(index, "details", e.target.value)} />
                  {experience.length > 1 && (
                    <button onClick={() => setExperience(experience.filter((_, i) => i !== index))} className="text-sm text-red-500">
                      <Trash2 size={16} /> Remove
                    </button>
                  )}
                </div>
              ))}
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="mb-4 text-lg font-bold">Skills</h2>
              <textarea
                className={inputClass}
                rows={3}
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="Communication, Microsoft Office, Teamwork..."
              />
              <p className="mt-2 text-xs text-slate-500">
                Separate each skill with a comma.
              </p>
            </section>

            <button
              onClick={downloadResume}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
            >
              <Download size={19} />
              Download Resume as PDF
            </button>
          </div>

          <section
            id="resume-preview"
            className="min-h-[700px] rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm sm:p-8"
          >
            <div className="border-b-2 border-blue-600 pb-5">
              <h2 className="text-3xl font-bold">
                {name || "Your Name"}
              </h2>
              <p className="mt-2 break-words text-sm text-slate-600">
                {[email, phone, address].filter(Boolean).join(" | ") || "Email | Phone | Address"}
              </p>
            </div>

            {summary && (
              <div className="mt-6">
                <h3 className="mb-2 border-b border-slate-300 pb-1 font-bold uppercase tracking-wide text-blue-700">
                  Professional Summary
                </h3>
                <p className="whitespace-pre-wrap text-sm leading-6">{summary}</p>
              </div>
            )}

            <div className="mt-6">
              <h3 className="mb-3 border-b border-slate-300 pb-1 font-bold uppercase tracking-wide text-blue-700">
                Education
              </h3>
              {education.map((item, index) => (
                <div key={index} className="mb-3">
                  <p className="font-semibold">{item.degree || "Degree / Qualification"}</p>
                  <p className="text-sm text-slate-600">{item.school}</p>
                  <p className="text-xs text-slate-500">{item.year}</p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <h3 className="mb-3 border-b border-slate-300 pb-1 font-bold uppercase tracking-wide text-blue-700">
                Work Experience
              </h3>
              {experience.map((item, index) => (
                <div key={index} className="mb-4">
                  <p className="font-semibold">{item.role || "Job Title"}</p>
                  <p className="text-sm text-slate-600">
                    {[item.company, item.duration].filter(Boolean).join(" | ")}
                  </p>
                  {item.details && (
                    <p className="mt-1 whitespace-pre-wrap text-sm leading-6">{item.details}</p>
                  )}
                </div>
              ))}
            </div>

            {skills && (
              <div className="mt-6">
                <h3 className="mb-2 border-b border-slate-300 pb-1 font-bold uppercase tracking-wide text-blue-700">
                  Skills
                </h3>
                <p className="text-sm leading-6">{skills}</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
