import ApiStatus from '@/components/landing/ApiStatus'
import { Link } from 'react-router'
import { ArrowRight, Play, Workflow, Sparkles, GitFork, History, Timer, Activity } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Navigation, Logo } from '@/components/landing/Navigation'
import { lazy, Suspense } from 'react'
import Templates from '@/components/landing/Templates'

const WorkflowDemo = lazy(() => import('@/components/landing/WorkflowDemo'))

const features = [
  {
    name: 'Visual builder',
    icon: Workflow,
    text: 'Drag steps into place and connect their inputs and outputs.',
  },
  { name: 'AI generation', icon: Sparkles, text: 'Describe a task and review an editable first draft.' },
  {
    name: 'Conditional logic',
    icon: GitFork,
    text: 'Choose the next step based on the data that arrives.',
  },
  { name: 'Scheduling', icon: Timer, text: 'Set a routine to run every morning or once a week.' },
  {
    name: 'Live monitoring',
    icon: Activity,
    text: 'Watch each step run and see where a workflow stops.',
  },
  {
    name: 'Run history',
    icon: History,
    text: 'Inspect previous inputs and results to track down errors.',
  },
]
const guide = [
  ['Describe', '“When an urgent email arrives, alert my team.”'],
  ['Customize', 'Review the steps and choose what counts as urgent.'],
  ['Execute', 'Test both paths with sample messages before going live.'],
]

export default function LandingPage() {
  const reduced = useReducedMotion()
  return (
    <div id="top">
      <Navigation />
      <main>
        <div className="hero">
          <svg className="wave" viewBox="0 0 1440 560" preserveAspectRatio="none" aria-hidden="true">
            {Array.from({ length: 46 }, (_, i) => (
              <path
                key={i}
                fill="none"
                stroke="#919fff"
                strokeOpacity={0.06 + i * 0.004}
                strokeWidth=".85"
                d={`M-10 ${270 + i * 6} C350 ${760 - i * 6} 770 ${140 + i * 9} 1450 ${35 + i * 4}`}
              />
            ))}
          </svg>
          <div className="wrap hero-grid">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <small className="flex items-center gap-2">
                <Sparkles size={15} /> AI workflow automation
              </small>
              <h1>
                Automate your
                <br />
                work <span>with words.</span>
              </h1>
              <p>
                Describe a task in plain English. Turn it into a visual workflow you can edit, test, and
                run.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/register" className="btn primary">
                  Start building <ArrowRight size={17} />
                </Link>
                <a
                  href="#demo"
                  className="btn"
                  onClick={() =>
                    document
                      .querySelector<HTMLSelectElement>('#demo select')
                      ?.focus({ preventScroll: true })
                  }
                >
                  <Play size={14} /> Try interactive demo
                </a>
              </div>
            </motion.div>
            <Suspense fallback={<div className="demo aspect-square" aria-label="Loading demo" />}>
              <WorkflowDemo />
            </Suspense>
          </div>
        </div>
        <section id="features" className="wrap block-section">
          <small>Planned features</small>
          <h2>From a sentence to a running workflow.</h2>
          <div className="columns features">
            {features.map(({ name, icon: Icon, text }) => (
              <article key={name}>
                <Icon size={23} />
                <h3>{name}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="how" className="guide">
          <div className="wrap block-section">
            <small>How it works</small>
            <h2>One inbox, two paths.</h2>
            <div className="columns">
              {guide.map(([name, text], i) => (
                <article key={name}>
                  <span className="accent font-mono">0{i + 1} ───</span>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <Templates />
        <section className="cta">
          <h2>Build your first workflow.</h2>
          <Link className="btn primary" to="/register">
            Get started <ArrowRight size={16} />
          </Link>
        </section>
      </main>
      <footer className="wrap flex flex-wrap items-center gap-6 py-9 text-sm">
        <Logo />
        <span className="mr-auto">© {new Date().getFullYear()} FlowForge</span>
        <ApiStatus />
        <a href="#demo">Demo</a>
        <a href="#templates">Templates</a>
        <a href="https://github.com/not-simple-abhi/flowForge">GitHub ↗</a>
      </footer>
    </div>
  )
}
