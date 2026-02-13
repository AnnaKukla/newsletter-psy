import { createClient } from "@supabase/supabase-js";

type Subscriber = {
  id: string;
  email: string;
  created_at: string;
};

async function getSubscribers(): Promise<Subscriber[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    console.warn(
      "Supabase env vars missing in admin page. Check NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
    );
    return [];
  }

  const supabase = createClient(url, anonKey);

  const { data, error } = await supabase
    .from("subscribers")
    .select("id, email, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching subscribers:", error);
    return [];
  }

  return data ?? [];
}

export default async function AdminPage() {
  const subscribers = await getSubscribers();

  return (
    <main className="flex min-h-screen flex-col bg-slate-950 px-4 py-10 text-slate-50">
      <div className="mx-auto w-full max-w-5xl space-y-6">
        <header className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Subscribers
            </h1>
            <p className="text-sm text-slate-400">
              Simple admin view listing all newsletter signups.
            </p>
          </div>
          <p className="text-xs text-slate-500">
            Total subscribers:{" "}
            <span className="font-medium text-slate-200">
              {subscribers.length}
            </span>
          </p>
        </header>

        <section className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 shadow-xl">
          <div className="max-h-[480px] overflow-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-900/80 text-xs uppercase tracking-wide text-slate-400">
                <tr>
                  <th className="px-4 py-3 font-medium">Email</th>
                  <th className="px-4 py-3 font-medium">Signup date</th>
                  <th className="px-4 py-3 font-medium">ID</th>
                </tr>
              </thead>
              <tbody>
                {subscribers.length === 0 ? (
                  <tr>
                    <td
                      colSpan={3}
                      className="px-4 py-6 text-center text-sm text-slate-400"
                    >
                      No subscribers found yet.
                    </td>
                  </tr>
                ) : (
                  subscribers.map((subscriber) => (
                    <tr
                      key={subscriber.id}
                      className="border-t border-slate-800/70 odd:bg-slate-900/40 even:bg-slate-900/20"
                    >
                      <td className="px-4 py-3 text-slate-100">
                        {subscriber.email}
                      </td>
                      <td className="px-4 py-3 text-slate-300">
                        {new Date(subscriber.created_at).toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-[11px] text-slate-500">
                        {subscriber.id}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}

