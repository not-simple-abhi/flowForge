import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { ArrowRight, CheckCircle2, Eye, EyeOff, LoaderCircle } from 'lucide-react'
import { Logo } from '@/components/landing/Navigation'
import './auth.css'

const labels = {
  name: 'Full name',
  email: 'Email address',
  password: 'Password',
  confirm: 'Confirm password',
}
type Field = keyof typeof labels
const empty = { name: '', email: '', password: '', confirm: '' }

export default function AuthPage({ mode }: { mode: 'login' | 'register' }) {
  const register = mode === 'register'
  const fields: Field[] = register ? ['name', 'email', 'password', 'confirm'] : ['email', 'password']
  const [values, setValues] = useState(empty)
  const [visible, setVisible] = useState<Partial<Record<Field, boolean>>>({})
  const [attempted, setAttempted] = useState(false)
  const [phase, setPhase] = useState<'idle' | 'checking' | 'valid'>('idle')
  const pending = phase === 'checking'

  // Simulate the waiting state locally until the account API is available.
  useEffect(() => {
    if (!pending) return
    const timer = window.setTimeout(() => {
      setPhase('valid')
      setVisible({})
      setValues(empty)
      setAttempted(false)
    }, 600)
    return () => window.clearTimeout(timer)
  }, [pending])

  const errors: Partial<Record<Field, string>> = {}
  if (register && !values.name.trim()) errors.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = 'Enter an email like alex@example.com.'
  if (!values.password) errors.password = 'Enter your password.'
  else if (register && values.password.length < 12) errors.password = 'Use at least 12 characters.'
  if (register && (!values.confirm || values.confirm !== values.password))
    errors.confirm = 'Enter the same password again.'

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    setAttempted(true)
    setPhase('idle')
    const invalid = fields.find((field) => errors[field])
    if (invalid) {
      event.currentTarget.querySelector<HTMLInputElement>('#' + invalid)?.focus()
      return
    }
    setPhase('checking')
  }

  return (
    <main className="account">
      <div className="account-panel">
        <Logo href="/" />
        <h1>{register ? 'Create your account' : 'Welcome back'}</h1>
        <p>Preview only. Use sample details. Nothing is sent or saved by FlowForge.</p>
        <form noValidate onSubmit={submit} aria-busy={pending}>
          {fields.map((field) => {
            const secret = field === 'password' || field === 'confirm'
            const error = attempted && errors[field]
            const hint = register && field === 'password'
            return (
              <div key={field}>
                <label htmlFor={field}>{labels[field]}</label>
                <div className="account-input">
                  <input
                    id={field}
                    required
                    disabled={pending}
                    type={secret && !visible[field] ? 'password' : field === 'email' ? 'email' : 'text'}
                    autoComplete={secret ? (register ? 'new-password' : 'current-password') : field}
                    placeholder={field === 'email' ? 'alex@example.com' : undefined}
                    value={values[field]}
                    onChange={(e) => {
                      setValues({ ...values, [field]: e.target.value })
                      setPhase('idle')
                    }}
                    aria-invalid={!!error}
                    aria-describedby={error || hint ? field + '-help' : undefined}
                  />
                  {secret && (
                    <button
                      type="button"
                      disabled={pending}
                      aria-label={(visible[field] ? 'Hide ' : 'Show ') + labels[field].toLowerCase()}
                      onClick={() => setVisible({ ...visible, [field]: !visible[field] })}
                    >
                      {visible[field] ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  )}
                </div>
                {(error || hint) && (
                  <p
                    id={field + '-help'}
                    className={error ? 'error' : ''}
                    role={error ? 'alert' : undefined}
                  >
                    {error || 'At least 12 characters.'}
                  </p>
                )}
              </div>
            )
          })}
          <button className="btn primary" disabled={pending}>
            {pending ? (
              <>
                Checking… <LoaderCircle className="motion-safe:animate-spin" size={17} />
              </>
            ) : (
              <>
                {register ? 'Preview registration' : 'Preview sign-in'} <ArrowRight size={17} />
              </>
            )}
          </button>
        </form>
        <div role="status">
          {phase === 'valid' && (
            <div className="account-result">
              <CheckCircle2 size={18} />
              {register
                ? 'Form valid. No account was created.'
                : 'Form valid. You are still signed out.'}
            </div>
          )}
        </div>
        <p className="text-center">
          {register ? 'Already have an account?' : 'New to FlowForge?'}{' '}
          <Link className="accent hover:underline" to={register ? '/login' : '/register'}>
            {register ? 'Sign in' : 'Create account'}
          </Link>
        </p>
      </div>
    </main>
  )
}
