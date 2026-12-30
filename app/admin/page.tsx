
"use client";

import { useState } from "react";
import {
  LayoutDashboard, ChartNoAxesCombined, Globe, Wrench,
  Users, DollarSign, MousePointerClick, Eye, Search,
  Settings, ShieldCheck, Menu, X, Bell, ArrowUpRight,
  TrendingUp, Clock3, ChevronDown, LogOut
} from "lucide-react";

const menu = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Analytics", icon: ChartNoAxesCombined },
  { name: "Countries", icon: Globe },
  { name: "Tools Analytics", icon: Wrench },
  { name: "Audience", icon: Users },
  { name: "Earnings", icon: DollarSign },
  { name: "SEO Performance", icon: Search },
  { name: "Settings", icon: Settings },
];

const stats = [
  { title: "Total Visitors", value: "—", icon: Users, note: "Connect Analytics" },
  { title: "Page Views", value: "—", icon: Eye, note: "Connect Analytics" },
  { title: "Search Clicks", value: "—", icon: MousePointerClick, note: "Connect Search Console" },
  { title: "Impressions", value: "—", icon: Search, note: "Connect Search Console" },
  { title: "Estimated Revenue", value: "—", icon: DollarSign, note: "Connect AdSense" },
  { title: "Followers", value: "—", icon: TrendingUp, note: "Connect social accounts" },
];

const tools = [
  "PDF to Word", "PDF Compressor", "PDF to JPG",
  "Image Compressor", "Background Remover",
  "QR Code Generator", "Word Counter", "Age Calculator",
  "Percentage Calculator", "Image to Text",
];

export default function AdminDashboard() {
  const [active, setActive] = useState("Overview");
  const [period, setPeriod] = useState("48 Hours");
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <main className="min-h-screen bg-[#090812] text-white">
      <div className="flex min-h-screen">

        <aside className={`${mobileMenu ? "fixed inset-0 z-50 flex" : "hidden"} lg:flex lg:static lg:w-64 w-72 shrink-0 flex-col border-r border-white/10 bg-[#100d1d]`}>
          <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-800 font-black text-xl">T</div>
              <div>
                <h1 className="font-bold">ToolNest <span className="text-violet-400">Free</span></h1>
                <p className="text-xs text-gray-500">ADMIN CONTROL PANEL</p>
              </div>
            </div>
            <button onClick={() => setMobileMenu(false)} className="lg:hidden"><X /></button>
          </div>

          <div className="p-4">
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-gray-500">Main Menu</p>
            <nav className="space-y-1">
              {menu.map((item) => {
                const Icon = item.icon;
                return (
                  <button key={item.name}
                    onClick={() => { setActive(item.name); setMobileMenu(false); }}
                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${active === item.name ? "bg-violet-600 text-white shadow-lg shadow-violet-900/30" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}>
                    <Icon size={18} />
                    {item.name}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="mt-auto p-4">
            <div className="rounded-2xl border border-violet-500/20 bg-violet-500/10 p-4">
              <ShieldCheck className="mb-2 text-violet-400" />
              <p className="text-sm font-semibold">Admin Security</p>
              <p className="mt-1 text-xs text-gray-400">Secure authentication setup required before public launch.</p>
            </div>
            <button className="mt-4 flex w-full items-center gap-3 px-3 py-2 text-sm text-gray-500">
              <LogOut size={17} /> Sign out
            </button>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-white/10 bg-[#090812]/90 px-4 backdrop-blur-xl md:px-8">
            <div className="flex items-center gap-3">
              <button onClick={() => setMobileMenu(true)} className="lg:hidden"><Menu /></button>
              <div>
                <h2 className="text-lg font-bold">{active}</h2>
                <p className="text-xs text-gray-500">ToolNest Free / Admin</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="relative rounded-xl border border-white/10 p-3 text-gray-400">
                <Bell size={18} />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-violet-500" />
              </button>
              <div className="hidden items-center gap-2 rounded-xl border border-white/10 p-2 sm:flex">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600 font-bold">A</div>
                <div className="pr-2 text-xs"><p className="font-semibold">Administrator</p><p className="text-gray-500">Website Owner</p></div>
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-7xl space-y-7 p-4 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold md:text-3xl">Welcome to your Dashboard 👋</h1>
                <p className="mt-2 text-sm text-gray-400">Your website performance at a glance.</p>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#151222] px-3 py-2 text-sm">
                <Clock3 size={16} className="text-violet-400" />
                <select value={period} onChange={e => setPeriod(e.target.value)} className="bg-transparent outline-none">
                  <option>1 Hour</option>
                  <option>48 Hours</option>
                  <option>7 Days</option>
                  <option>30 Days</option>
                  <option>90 Days</option>
                  <option>12 Months</option>
                </select>
                <ChevronDown size={14} />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.title} className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#171326] to-[#100e19] p-5 transition hover:border-violet-500/40">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-400">{stat.title}</p>
                      <div className="rounded-xl bg-violet-500/10 p-3 text-violet-400"><Icon size={19} /></div>
                    </div>
                    <p className="mt-5 text-3xl font-bold">{stat.value}</p>
                    <p className="mt-2 text-xs text-gray-500">{stat.note}</p>
                  </div>
                );
              })}
            </div>

            <div className="grid gap-5 xl:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-[#12101e] p-5 xl:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold">Website Traffic</h3>
                    <p className="mt-1 text-xs text-gray-500">Visitor and page-view analytics</p>
                  </div>
                  <span className="rounded-lg bg-amber-500/10 px-3 py-2 text-xs text-amber-400">Awaiting data connection</span>
                </div>
                <div className="mt-8 flex h-56 items-center justify-center rounded-xl border border-dashed border-white/10">
                  <div className="text-center">
                    <ChartNoAxesCombined className="mx-auto mb-3 text-violet-400" size={35} />
                    <p className="text-sm font-semibold">Traffic Graph</p>
                    <p className="mt-2 text-xs text-gray-500">Connect Google Analytics to display real data.</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#12101e] p-5">
                <h3 className="font-bold">Search Performance</h3>
                <p className="mt-1 text-xs text-gray-500">Google Search Console</p>
                <div className="mt-5 space-y-4">
                  {["Clicks", "Impressions", "CTR", "Average Position"].map(x => (
                    <div key={x} className="flex items-center justify-between border-b border-white/5 pb-3 text-sm">
                      <span className="text-gray-400">{x}</span><span className="font-semibold">—</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs text-amber-400">Search Console connection required.</p>
              </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              {[
                "Country-wise Visitors", "Age-wise Audience",
                "Followers Growth", "Estimated Revenue",
                "Clicks & Impressions", "Device Analytics",
              ].map((name) => (
                <div key={name} className="rounded-2xl border border-white/10 bg-[#12101e] p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold">{name}</h3>
                    <ArrowUpRight size={17} className="text-violet-400" />
                  </div>
                  <div className="mt-5 flex h-36 items-center justify-center rounded-xl border border-dashed border-white/10 text-center">
                    <div>
                      <ChartNoAxesCombined className="mx-auto mb-2 text-violet-400" />
                      <p className="text-xs text-gray-500">Connect the relevant data source to display this graph.</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#12101e] p-5">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold">Individual Tool Analytics</h3>
                  <p className="mt-1 text-xs text-gray-500">Separate views, clicks and impressions for each tool</p>
                </div>
                <span className="text-xs text-gray-500">Tool reports</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[500px] text-left text-sm">
                  <thead className="text-xs text-gray-500">
                    <tr className="border-b border-white/10">
                      <th className="pb-3">Tool Name</th><th className="pb-3">Views</th><th className="pb-3">Clicks</th><th className="pb-3">Impressions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tools.map(tool => (
                      <tr key={tool} className="border-b border-white/5">
                        <td className="py-3 font-medium">{tool}</td>
                        <td className="py-3 text-gray-500">—</td>
                        <td className="py-3 text-gray-500">—</td>
                        <td className="py-3 text-gray-500">—</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="pb-5 text-center text-xs text-gray-600">ToolNest Free • Advanced Administration Panel</p>
          </div>
        </section>
      </div>
    </main>
  );
}
