import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAccount } from '@/context/AccountContext'
import Button from '@/components/ui/Button'
import { SectionHeading, AccountCard, AccountField } from '@/components/account/parts'
import {
  UserIcon,
  LockIcon,
  ShieldIcon,
  CheckIcon,
  MailIcon,
  PhoneIcon,
  RepeatIcon,
} from '@/components/icons'

const PROFILE_FIELDS = ['firstName', 'lastName', 'email', 'phone', 'cpf', 'birthday']

const DEFAULT_PREFS = {
  emailOffers: true,
  whatsappOrders: true,
  repurchase: false,
}

export default function Profile() {
  return (
    <div>
      <SectionHeading
        eyebrow="Cadastro"
        title="Perfil"
        description="Mantenha seus dados em dia para um checkout mais rápido e uma experiência sob medida."
      />

      <div className="space-y-5">
        <PersonalData />
        <Security />
        <Communication />
      </div>
    </div>
  )
}

/* ----------------------- feedback de "salvo" reaproveitável ---------------- */
// Mostra uma confirmação curta (check + texto) por alguns segundos.
function useSavedFlash(duration = 2400) {
  const [shown, setShown] = useState(false)
  const timer = useRef(null)
  const flash = useCallback(() => {
    setShown(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setShown(false), duration)
  }, [duration])
  return [shown, flash]
}

function SavedBadge({ show, children = 'Alterações salvas' }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.span
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0 }}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-success"
        >
          <CheckIcon size={15} strokeWidth={2.6} /> {children}
        </motion.span>
      )}
    </AnimatePresence>
  )
}

/* ------------------------------- Dados pessoais ---------------------------- */

function PersonalData() {
  const { user, updateUser } = useAccount()
  const [form, setForm] = useState(() =>
    PROFILE_FIELDS.reduce((acc, k) => ({ ...acc, [k]: user[k] ?? '' }), {}),
  )
  const [saved, flashSaved] = useSavedFlash()

  const set = (field) => (v) => setForm((f) => ({ ...f, [field]: v }))
  const dirty = PROFILE_FIELDS.some((k) => (user[k] ?? '') !== form[k])

  function submit(e) {
    e.preventDefault()
    if (!dirty) return
    updateUser(form)
    flashSaved()
  }

  function reset() {
    setForm(PROFILE_FIELDS.reduce((acc, k) => ({ ...acc, [k]: user[k] ?? '' }), {}))
  }

  return (
    <AccountCard as="form" onSubmit={submit} className="p-5 sm:p-6">
      <CardHead
        icon={UserIcon}
        title="Dados pessoais"
        description="Nome, contato e documento usados nos pedidos."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <AccountField
          label="Nome"
          value={form.firstName}
          onChange={set('firstName')}
          autoComplete="given-name"
          required
        />
        <AccountField
          label="Sobrenome"
          value={form.lastName}
          onChange={set('lastName')}
          autoComplete="family-name"
          required
        />
        <AccountField
          label="E-mail"
          type="email"
          value={form.email}
          onChange={set('email')}
          autoComplete="email"
          inputMode="email"
          required
          className="sm:col-span-2"
        />
        <AccountField
          label="Telefone"
          type="tel"
          value={form.phone}
          onChange={set('phone')}
          placeholder="(00) 00000-0000"
          autoComplete="tel"
          inputMode="tel"
        />
        <AccountField
          label="CPF"
          value={form.cpf}
          onChange={set('cpf')}
          placeholder="000.000.000-00"
          inputMode="numeric"
          hint="Usado apenas para emissão da nota fiscal."
        />
        <AccountField
          label="Data de nascimento"
          type="date"
          value={form.birthday}
          onChange={set('birthday')}
          autoComplete="bday"
          className="[color-scheme:dark]"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Button type="submit" variant="vital" size="md" disabled={!dirty}>
          Salvar alterações
        </Button>
        {dirty && (
          <Button type="button" variant="ghost" size="md" onClick={reset}>
            Descartar
          </Button>
        )}
        <SavedBadge show={saved} />
      </div>
    </AccountCard>
  )
}

/* --------------------------------- Segurança ------------------------------- */

function Security() {
  const [fields, setFields] = useState({ current: '', next: '', confirm: '' })
  const [error, setError] = useState('')
  const [saved, flashSaved] = useSavedFlash()

  const set = (field) => (v) => {
    setError('')
    setFields((f) => ({ ...f, [field]: v }))
  }

  function submit(e) {
    e.preventDefault()
    if (!fields.current || !fields.next || !fields.confirm) {
      setError('Preencha todos os campos de senha.')
      return
    }
    if (fields.next.length < 8) {
      setError('A nova senha precisa ter ao menos 8 caracteres.')
      return
    }
    if (fields.next !== fields.confirm) {
      setError('A confirmação não corresponde à nova senha.')
      return
    }
    // Mock: nenhuma senha é realmente armazenada.
    setFields({ current: '', next: '', confirm: '' })
    flashSaved()
  }

  return (
    <AccountCard as="form" onSubmit={submit} className="p-5 sm:p-6">
      <CardHead
        icon={LockIcon}
        title="Segurança"
        description="Atualize a senha de acesso à sua conta."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <AccountField
          label="Senha atual"
          type="password"
          value={fields.current}
          onChange={set('current')}
          autoComplete="current-password"
          placeholder="••••••••"
          className="sm:col-span-2"
        />
        <AccountField
          label="Nova senha"
          type="password"
          value={fields.next}
          onChange={set('next')}
          autoComplete="new-password"
          placeholder="Mínimo de 8 caracteres"
        />
        <AccountField
          label="Confirmar nova senha"
          type="password"
          value={fields.confirm}
          onChange={set('confirm')}
          autoComplete="new-password"
          placeholder="Repita a nova senha"
        />
      </div>

      {error && <p className="mt-3 text-sm text-sale">{error}</p>}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Button type="submit" variant="outline" size="md">
          Atualizar senha
        </Button>
        <SavedBadge show={saved} children="Senha atualizada" />
      </div>

      <p className="mt-5 flex items-start gap-2 text-xs text-muted">
        <ShieldIcon size={15} className="mt-px shrink-0 text-success" />
        Use uma senha exclusiva. Nunca compartilhamos seus dados sem autorização.
      </p>
    </AccountCard>
  )
}

/* ----------------------- Preferências de comunicação ----------------------- */

function Communication() {
  const { prefs, update } = useAccount()
  const [state, setState] = useState({ ...DEFAULT_PREFS, ...(prefs || {}) })

  function toggle(key) {
    const next = { ...state, [key]: !state[key] }
    setState(next)
    update({ prefs: next })
  }

  const rows = [
    {
      key: 'emailOffers',
      icon: MailIcon,
      title: 'Ofertas e novidades',
      description: 'Lançamentos, cupons e conteúdos por e-mail.',
    },
    {
      key: 'whatsappOrders',
      icon: PhoneIcon,
      title: 'Status do pedido no WhatsApp',
      description: 'Avisos de envio e entrega direto no seu celular.',
    },
    {
      key: 'repurchase',
      icon: RepeatIcon,
      title: 'Lembretes de recompra',
      description: 'Avisamos quando for hora de repor seus produtos.',
    },
  ]

  return (
    <AccountCard className="p-5 sm:p-6">
      <CardHead
        icon={MailIcon}
        title="Comunicação"
        description="Escolha como você quer receber nossos avisos."
      />

      <ul className="divide-y divide-bone-100/[0.06]">
        {rows.map((row) => (
          <li key={row.key} className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink-700 text-bone-100">
                <row.icon size={17} />
              </span>
              <div>
                <p className="text-sm font-medium text-bone-100">{row.title}</p>
                <p className="text-xs text-muted">{row.description}</p>
              </div>
            </div>
            <Switch on={state[row.key]} onToggle={() => toggle(row.key)} label={row.title} />
          </li>
        ))}
      </ul>
    </AccountCard>
  )
}

// Interruptor estilo iOS usando apenas cores do design system.
function Switch({ on, onToggle, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onToggle}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 focus-visible:outline-none ${
        on ? 'bg-vital' : 'bg-ink-700 ring-1 ring-inset ring-bone-100/15'
      }`}
    >
      <motion.span
        aria-hidden
        initial={false}
        animate={{ left: on ? 24 : 3 }}
        transition={{ type: 'spring', stiffness: 500, damping: 32 }}
        className="absolute top-1/2 h-[1.125rem] w-[1.125rem] -translate-y-1/2 rounded-full bg-bone-50 shadow-sm"
      />
    </button>
  )
}

/* ----------------------------- cabeçalho de card --------------------------- */

function CardHead({ icon: Icon, title, description }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink-700 text-bone-100">
        <Icon size={19} />
      </span>
      <div>
        <h3 className="font-display text-lg font-bold text-bone-100">{title}</h3>
        {description && <p className="text-xs text-muted">{description}</p>}
      </div>
    </div>
  )
}
