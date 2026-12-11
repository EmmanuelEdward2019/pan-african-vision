import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { FileText, HandHeart, Inbox, Plus, TrendingUp } from "lucide-react";

import { getOverview } from "@/lib/api/cms.functions";

type Overview = Extract<Awaited<ReturnType<typeof getOverview>>, { ok: true }>["data"];

const naira = (n: number) => `₦${n.toLocaleString("en-NG", { maximumFractionDigits: 0 })}`;

function lastSixMonths(monthly: Overview["donations"]["monthly"]) {
  const out: { label: string; ngn: number; count: number }[] = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const row = monthly.find((m) => m.month === key);
    out.push({ label: d.toLocaleDateString("en-GB", { month: "short" }), ngn: row?.ngn ?? 0, count: row?.count ?? 0 });
  }
  return out;
}

export function OverviewTab({ token, onNavigate, onNewPost }: { token: string; onNavigate: (tab: "blog" | "donations" | "submissions") => void; onNewPost: () => void }) {
  const [data, setData] = useState<Overview | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getOverview({ data: { token } }).then((res) => {
      if (res.ok) setData(res.data);
      else setError(res.error === "unauthorized" ? "Sign in with the server admin token (ADMIN_TOKEN) to see the dashboard." : "Couldn't load the overview.");
    });
  }, [token]);

  if (error) {
    return (
      <div>
        <h1 className="text-2xl font-bold mb-8">Overview</h1>
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500">{error}</div>
      </div>
    );
  }
  if (!data) return <div className="py-20 text-center text-slate-400">Loading dashboard…</div>;

  const chart = lastSixMonths(data.donations.monthly);
  const cards = [
    { label: "Total raised", value: naira(data.donations.totalNgn), sub: `${data.donations.totalCount} donations`, icon: HandHeart, tab: "donations" as const },
    { label: "This month", value: naira(data.donations.monthNgn), sub: `${data.donations.monthCount} donations`, icon: TrendingUp, tab: "donations" as const },
    { label: "New submissions", value: String(data.submissions.newCount), sub: `${data.submissions.volunteers} volunteers · ${data.submissions.members} members`, icon: Inbox, tab: "submissions" as const },
    { label: "Published posts", value: String(data.posts.published), sub: `${data.posts.drafts} draft${data.posts.drafts === 1 ? "" : "s"}`, icon: FileText, tab: "blog" as const },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Overview</h1>
          <p className="text-sm text-slate-500 mt-1">{new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
        </div>
        <button onClick={onNewPost} className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary/90">
          <Plus className="h-4 w-4" /> Write a post
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {cards.map(({ label, value, sub, icon: Icon, tab }) => (
          <button key={label} onClick={() => onNavigate(tab)} className="text-left bg-white rounded-2xl border border-slate-200 p-6 hover:border-primary/40 transition-colors">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">{label}</p>
              <Icon className="h-5 w-5 text-gold" />
            </div>
            <p className="text-3xl font-bold mt-2">{value}</p>
            <p className="text-xs text-slate-400 mt-1">{sub}</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="font-semibold mb-4">Donations, last 6 months</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chart} margin={{ top: 4, right: 4, left: 4, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#eef0f4" />
                <XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={12} />
                <YAxis tickLine={false} axisLine={false} fontSize={12} width={70} tickFormatter={(v: number) => (v >= 1_000_000 ? `₦${v / 1_000_000}M` : v >= 1000 ? `₦${v / 1000}k` : `₦${v}`)} />
                <Tooltip formatter={(v: number) => [naira(v), "Raised"]} cursor={{ fill: "#f5f6fa" }} />
                <Bar dataKey="ngn" fill="#2A2A8C" radius={[6, 6, 0, 0]} maxBarSize={48} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Recent donations</h2>
            <button onClick={() => onNavigate("donations")} className="text-xs font-semibold text-primary hover:underline">View all</button>
          </div>
          <ul className="divide-y divide-slate-100">
            {data.recentDonations.map((d) => (
              <li key={d.reference} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">{d.name || d.email}</p>
                  <p className="text-xs text-slate-400">{new Date(d.paidAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</p>
                </div>
                <span className="text-sm font-semibold whitespace-nowrap">{d.currency === "NGN" ? naira(d.amount) : `${d.currency} ${d.amount}`}</span>
              </li>
            ))}
            {data.recentDonations.length === 0 && <li className="py-6 text-center text-sm text-slate-400">No donations yet.</li>}
          </ul>
        </div>

        <div className="xl:col-span-3 bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Latest form submissions</h2>
            <button onClick={() => onNavigate("submissions")} className="text-xs font-semibold text-primary hover:underline">View all</button>
          </div>
          <ul className="divide-y divide-slate-100">
            {data.recentSubmissions.map((s) => (
              <li key={s.id} className="py-3 flex flex-wrap items-center gap-3">
                <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${s.type === "contact" ? "bg-blue-50 text-blue-600" : s.type === "volunteer" ? "bg-green-50 text-green-600" : "bg-purple-50 text-purple-600"}`}>{s.type}</span>
                <span className="text-sm font-medium">{s.name}</span>
                <span className="text-sm text-slate-400">{s.email}</span>
                {s.status === "new" && <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-gold text-white">New</span>}
                <span className="ml-auto text-xs text-slate-400">{new Date(s.date).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</span>
              </li>
            ))}
            {data.recentSubmissions.length === 0 && <li className="py-6 text-center text-sm text-slate-400">No submissions yet.</li>}
          </ul>
        </div>
      </div>
    </div>
  );
}
