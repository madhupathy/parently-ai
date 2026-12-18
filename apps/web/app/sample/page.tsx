import Link from "next/link"
import { Badge } from "@/components/ui/badge"

export const metadata = { title: "Sample family brief | Parently" }

export default function SamplePage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6 space-y-6">
      <Link href="/" className="inline-flex min-h-12 items-center underline underline-offset-4">Back to Parently</Link>
      <header className="space-y-3">
        <Badge variant="outline">Fictional sample · no login</Badge>
        <h1 className="text-3xl font-bold">Your family brief</h1>
        <p className="text-base leading-relaxed text-muted-foreground">See what needs attention and why. This example uses invented messages, not your inbox. No payment or AI request is needed.</p>
      </header>
      <section aria-labelledby="actions" className="space-y-4">
        <h2 id="actions" className="text-xl font-semibold">Needs your attention</h2>
        <article className="rounded-xl border bg-card p-4 space-y-3">
          <Badge variant="outline">Grade 1 · Application received</Badge>
          <h3 className="text-lg font-semibold">Prepare two requested documents</h3>
          <p>Birth certificate and proof of residence. Upload deadline not stated; submission not verified. This is not an admission offer.</p>
          <details className="rounded-md border p-3">
            <summary className="cursor-pointer font-medium py-2">View fictional source</summary>
            <p className="mt-2">Receipt: We received your Grade 1 application. Please upload a birth certificate and proof of residence. This receipt is not an offer.</p>
            <p className="mt-2 text-muted-foreground">An identical receipt was also received; the action is shown once.</p>
          </details>
        </article>
        <article className="rounded-xl border bg-card p-4 space-y-3">
          <Badge variant="outline">Grade 2 · Separate application</Badge>
          <h3 className="text-lg font-semibold">Respond to the offer by January 13, 2027</h3>
          <p className="font-medium">5:00 p.m. Central time</p>
          <p>The school corrected the earlier January 12 deadline. Only the corrected deadline is active.</p>
          <details className="rounded-md border p-3">
            <summary className="cursor-pointer font-medium py-2">View fictional correction and original</summary>
            <p className="mt-2">Correction: The Grade 2 offer response is due January 13, 2027 at 5 p.m. Central, replacing January 12.</p>
            <p className="mt-2 text-muted-foreground">Original offer: Please respond by January 12, 2027 at 5 p.m. Central (superseded).</p>
          </details>
        </article>
      </section>
      <section aria-labelledby="upcoming" className="space-y-3">
        <h2 id="upcoming" className="text-xl font-semibold">Upcoming</h2>
        <article className="rounded-xl border bg-card p-4 space-y-3">
          <h3 className="text-lg font-semibold">Next-year Grade 2 enrollment opens January 5, 2027</h3>
          <p>Separate enrollment cycle; not an offer or confirmation of submission.</p>
          <details className="rounded-md border p-3">
            <summary className="cursor-pointer font-medium py-2">View fictional announcement</summary>
            <p className="mt-2">Next academic year Grade 2 applications open January 5, 2027.</p>
          </details>
        </article>
      </section>
      <p className="text-sm text-muted-foreground">This is a hand-authored demonstration, not a live extraction result. Keep official school alerts enabled and verify deadlines against original messages.</p>
      <Link href="/" className="inline-flex min-h-12 items-center underline underline-offset-4">Return to homepage</Link>
    </main>
  )
}
