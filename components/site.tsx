
<footer className="border-t border-slate-200 bg-white">
  <div className="container-wide grid gap-9 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">

    <div>
      <a href="/" className="flex items-center gap-2 text-xl font-black text-[#14213d]">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-600 text-white">
          <Zap size={17} fill="currentColor"/>
        </span>
        tool<span className="text-indigo-600">nest</span>
      </a>
      <p className="mt-4 max-w-xs text-sm leading-6 text-slate-500">
        A growing collection of practical online tools for everyday digital work.
      </p>
    </div>

    <div>
      <h3 className="font-extrabold text-[#14213d]">Explore</h3>
      <div className="mt-4 grid gap-3 text-sm text-slate-500">
        <a href="/#tools">All tools</a>
        <a href="/#categories">Categories</a>
        <a href="/#why-us">Why ToolNest</a>
        <a href="/#faq">FAQs</a>
      </div>
    </div>

    <div>
      <h3 className="font-extrabold text-[#14213d]">Company</h3>
      <div className="mt-4 grid gap-3 text-sm text-slate-500">
        <a href="/about">About Us</a>
        <a href="/contact">Contact</a>
        <a href="/blog">Blog</a>
      </div>
    </div>

    <div>
      <h3 className="font-extrabold text-[#14213d]">Legal</h3>
      <div className="mt-4 grid gap-3 text-sm text-slate-500">
        <a href="/privacy-policy">Privacy Policy</a>
        <a href="/terms">Terms & Conditions</a>
        <a href="/cookies">Cookie Policy</a>
        <a href="/disclaimer">Disclaimer</a>
      </div>
    </div>

  </div>

  <div className="border-t border-slate-100 py-5">
    <div className="container-wide flex flex-col justify-between gap-2 text-xs text-slate-400 sm:flex-row">
      <span>© {new Date().getFullYear()} ToolNest. All rights reserved.</span>
      <span>Built to make everyday work easier.</span>
    </div>
  </div>
</footer>
