export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white py-16 px-5">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-black text-[#14213d]">
          About ToolNest
        </h1>

        <p className="mt-6 text-lg leading-8 text-slate-600">
          Welcome to ToolNest, your everyday online productivity
          workspace.
        </p>

        <h2 className="mt-10 text-2xl font-bold text-[#14213d]">
          Who We Are
        </h2>

        <p className="mt-4 leading-7 text-slate-600">
          ToolNest is an online platform providing useful tools
          for working with documents, images, text and everyday
          digital tasks.
        </p>

        <h2 className="mt-8 text-2xl font-bold text-[#14213d]">
          Our Mission
        </h2>

        <p className="mt-4 leading-7 text-slate-600">
          Our mission is to make everyday digital work easier,
          faster and more accessible for everyone.
        </p>

        <h2 className="mt-8 text-2xl font-bold text-[#14213d]">
          Why Choose ToolNest?
        </h2>

        <ul className="mt-4 list-disc space-y-3 pl-6 text-slate-600">
          <li>Simple and easy-to-use online tools.</li>
          <li>Mobile-friendly experience.</li>
          <li>Useful document and image utilities.</li>
          <li>Designed for everyday productivity.</li>
        </ul>
      </div>
    </main>
  );
}
