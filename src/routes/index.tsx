import { Link, createFileRoute } from '@tanstack/react-router'
import {
  ArrowRight,
  Braces,
  Boxes,
  Github,
  Layers3,
  ServerCog,
  Shield,
  Zap,
} from 'lucide-react'

export const Route = createFileRoute('/')({ component: App })

function App() {
  const features = [
    {
      icon: <ServerCog className="h-5 w-5" />,
      title: 'Server functions',
      description:
        'Keep server logic close to your UI with type-safe calls that work across the full stack.',
      accent: 'from-sky-500 to-cyan-400',
    },
    {
      icon: <Zap className="h-5 w-5" />,
      title: 'Streaming by default',
      description:
        'Ship fast, streamed experiences with flexible SSR and progressive rendering.',
      accent: 'from-violet-500 to-fuchsia-400',
    },
    {
      icon: <Braces className="h-5 w-5" />,
      title: 'End-to-end types',
      description:
        'Move data and errors confidently from server to client with TypeScript throughout.',
      accent: 'from-emerald-500 to-teal-400',
    },
    {
      icon: <Shield className="h-5 w-5" />,
      title: 'Secure foundations',
      description:
        'Build first-party APIs and server boundaries without exposing implementation details.',
      accent: 'from-orange-500 to-amber-400',
    },
  ]

  return (
    <main className="overflow-hidden bg-[#f7f8fa] text-slate-950">
      <section className="relative isolate px-6 pb-20 pt-16 sm:pt-20 lg:px-8 lg:pb-28">
        <div className="absolute left-1/2 top-[-20rem] -z-10 h-[40rem] w-[64rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(34,211,238,0.16),_transparent_68%)]" />
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-sm font-medium text-slate-600 shadow-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-cyan-500 shadow-[0_0_12px_rgba(6,182,212,0.8)]" />
              Full-stack React, built for today
            </div>
            <h1 className="text-balance text-5xl font-[750] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-[5.25rem] lg:leading-[0.95]">
              Build the app.
              <br />
              <span className="text-cyan-600">TanStack handles the rest.</span>
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-pretty text-lg leading-8 text-slate-600 sm:text-xl">
              The modern full-stack framework for React and Solid. Add server
              functions, streaming data, and route-level rendering without
              stitching together a stack.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="https://tanstack.com/start"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(15,23,42,0.16)] transition hover:-translate-y-0.5 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 sm:w-auto"
              >
                Start building
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="https://github.com/TanStack/tanstack-start"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-950 sm:w-auto"
              >
                <Github className="h-4 w-4" />
                View on GitHub
              </a>
            </div>
          </div>

          <div className="relative mx-auto mt-14 max-w-5xl sm:mt-16">
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-cyan-200/25 blur-2xl" />
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-[0_30px_80px_rgba(15,23,42,0.16)]">
              <div className="flex h-11 items-center gap-2 border-b border-white/10 px-4">
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
              </div>
              <div className="grid gap-px bg-white/10 md:grid-cols-[13rem_1fr]">
                <div className="hidden min-h-72 bg-slate-950/80 p-5 md:block">
                  <div className="mb-6 h-5 w-24 rounded bg-white/10" />
                  {[0, 1, 2, 3].map((item) => (
                    <div
                      key={item}
                      className={`mb-3 h-7 rounded-lg ${
                        item === 0 ? 'bg-cyan-400/20' : 'bg-white/[0.06]'
                      }`}
                    />
                  ))}
                </div>
                <div className="min-h-72 bg-slate-950 p-6 sm:p-8">
                  <div className="mb-8 flex items-center justify-between">
                    <div>
                      <div className="mb-2 h-3 w-20 rounded bg-white/15" />
                      <div className="h-7 w-44 rounded-lg bg-white/90" />
                    </div>
                    <div className="h-9 w-9 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500" />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {[1, 2, 3].map((item) => (
                      <div
                        key={item}
                        className="rounded-xl border border-white/10 bg-white/[0.04] p-4"
                      >
                        <div className="mb-5 h-8 w-8 rounded-lg bg-cyan-400/20" />
                        <div className="mb-2 h-3 w-16 rounded bg-white/20" />
                        <div className="h-6 w-20 rounded bg-white/80" />
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 h-28 rounded-xl border border-white/10 bg-white/[0.04] p-4">
                    <div className="h-full rounded-lg bg-[linear-gradient(135deg,rgba(34,211,238,0.12),rgba(99,102,241,0.04))]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">
                One cohesive stack
              </p>
              <h2 className="text-balance text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Everything your application needs, in one place.
              </h2>
            </div>
            <Layers3 className="hidden h-10 w-10 text-slate-300 sm:block" />
          </div>

          <div className="grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="group bg-white p-6 transition hover:bg-slate-50 sm:p-7"
              >
                <div
                  className={`mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${feature.accent} text-white shadow-sm`}
                >
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-950">
                  {feature.title}
                </h3>
                <p className="mt-2 leading-7 text-slate-600">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_0.75fr]">
          <div>
            <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-200 bg-cyan-50 text-cyan-700">
              <Boxes className="h-5 w-5" />
            </div>
            <h2 className="text-balance text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Explore the patterns, not just the pitch.
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-slate-600">
              This starter includes working examples for server functions, API
              requests, and the different SSR modes you can choose from.
            </p>
          </div>
          <div className="grid gap-3">
            <Link
              to="/demo/start/server-funcs"
              className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition hover:border-cyan-300 hover:shadow-md"
            >
              <span>
                <span className="block font-semibold text-slate-950">
                  Server functions
                </span>
                <span className="mt-1 block text-sm text-slate-500">
                  Call server code directly
                </span>
              </span>
              <ArrowRight className="h-5 w-5 text-slate-400 transition group-hover:translate-x-1 group-hover:text-cyan-600" />
            </Link>
            <Link
              to="/demo/start/api-request"
              className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition hover:border-cyan-300 hover:shadow-md"
            >
              <span>
                <span className="block font-semibold text-slate-950">
                  API request
                </span>
                <span className="mt-1 block text-sm text-slate-500">
                  Build type-safe endpoints
                </span>
              </span>
              <ArrowRight className="h-5 w-5 text-slate-400 transition group-hover:translate-x-1 group-hover:text-cyan-600" />
            </Link>
            <Link
              to="/demo/start/ssr"
              className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition hover:border-cyan-300 hover:shadow-md"
            >
              <span>
                <span className="block font-semibold text-slate-950">
                  Rendering modes
                </span>
                <span className="mt-1 block text-sm text-slate-500">
                  Compare SSR, SPA, and data-only
                </span>
              </span>
              <ArrowRight className="h-5 w-5 text-slate-400 transition group-hover:translate-x-1 group-hover:text-cyan-600" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
