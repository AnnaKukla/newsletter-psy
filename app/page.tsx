import NewsletterForm from "../components/NewsletterForm";

export default function HomePage() {
  return (
    <main className="bg-app-gradient flex min-h-screen items-center justify-center px-4 py-16">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-10 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-slate-900/60 px-3 py-1 text-xs font-medium text-slate-300 ring-1 ring-slate-700/70">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          New: Newsletter starter with Supabase
        </div>

        <div className="space-y-4">
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
          Психолог в Сургуте{" "}
            <span className="bg-gradient-to-r from-brand-400 to-sky-400 bg-clip-text text-transparent">
            Анна Губенко
            </span>
          </h1>
          <p className="text-balance text-sm text-slate-300 sm:text-base">
          Помогаю найти себя, разобраться в отношениях и пережить сложные моменты. Запишитесь на консультацию или подпишитесь на полезные материалы.
          </p>
        </div>

        <NewsletterForm />
      </div>
    </main>
  );
}

