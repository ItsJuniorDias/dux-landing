import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import ProductShot from '@/components/ProductShot'
import Button from '@/components/ui/Button'
import { useCart } from '@/context/CartContext'
import { productById } from '@/data/products'
import { formatBRL } from '@/lib/utils'
import {
  CheckIcon,
  TruckIcon,
  ShieldIcon,
  BoltIcon,
  ChevronDown,
  ArrowRight,
} from '@/components/icons'

const FREE_SHIPPING = 250

export default function Checkout() {
  const { items, subtotal, savings, count, clear } = useCart()
  const [done, setDone] = useState(false)
  const [payment, setPayment] = useState('pix')

  // Estado simples do formulário (apenas demonstração).
  const [form, setForm] = useState({
    email: '',
    name: '',
    cpf: '',
    cep: '',
    address: '',
    number: '',
    city: '',
  })

  function set(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  if (done) return <OrderConfirmation />
  if (items.length === 0) return <Navigate to="/produtos" replace />

  const shipping = subtotal >= FREE_SHIPPING ? 0 : 24.9
  const pixDiscount = payment === 'pix' ? subtotal * 0.05 : 0
  const total = subtotal + shipping - pixDiscount

  function placeOrder(e) {
    e.preventDefault()
    clear()
    setDone(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="bg-ink-900">
      <div className="container-dux py-10 lg:py-14">
        <nav className="mb-2 flex items-center gap-1.5 text-xs text-muted">
          <Link to="/cart" className="hover:text-bone-100">
            Sacola
          </Link>
          <span>/</span>
          <span className="text-bone-100">Checkout</span>
        </nav>
        <h1 className="font-display text-display-md text-bone-100">Finalizar compra</h1>

        <form onSubmit={placeOrder} className="mt-9 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          {/* Formulário */}
          <div className="flex flex-col gap-5">
            {/* Identificação */}
            <Section step="1" title="Identificação">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="E-mail"
                  type="email"
                  required
                  value={form.email}
                  onChange={(v) => set('email', v)}
                  placeholder="voce@email.com"
                  className="sm:col-span-2"
                />
                <Field
                  label="Nome completo"
                  required
                  value={form.name}
                  onChange={(v) => set('name', v)}
                  placeholder="Seu nome"
                />
                <Field
                  label="CPF"
                  required
                  value={form.cpf}
                  onChange={(v) => set('cpf', v)}
                  placeholder="000.000.000-00"
                  inputMode="numeric"
                />
              </div>
            </Section>

            {/* Entrega */}
            <Section step="2" title="Endereço de entrega">
              <div className="grid gap-4 sm:grid-cols-6">
                <Field
                  label="CEP"
                  required
                  value={form.cep}
                  onChange={(v) => set('cep', v)}
                  placeholder="00000-000"
                  inputMode="numeric"
                  className="sm:col-span-2"
                />
                <Field
                  label="Endereço"
                  required
                  value={form.address}
                  onChange={(v) => set('address', v)}
                  placeholder="Rua, avenida…"
                  className="sm:col-span-4"
                />
                <Field
                  label="Número"
                  required
                  value={form.number}
                  onChange={(v) => set('number', v)}
                  placeholder="123"
                  className="sm:col-span-2"
                />
                <Field
                  label="Cidade / UF"
                  required
                  value={form.city}
                  onChange={(v) => set('city', v)}
                  placeholder="São Paulo / SP"
                  className="sm:col-span-4"
                />
              </div>

              {/* Opção de frete */}
              <div className="mt-4 flex items-center justify-between rounded-xl border border-bone-100/[0.07] bg-ink-800 px-4 py-3">
                <span className="flex items-center gap-2.5 text-sm text-bone-100">
                  <TruckIcon size={18} />
                  Entrega padrão · 2 a 5 dias úteis
                </span>
                <span className="font-semibold text-bone-100">
                  {shipping === 0 ? (
                    <span className="text-success">Grátis</span>
                  ) : (
                    formatBRL(shipping)
                  )}
                </span>
              </div>
            </Section>

            {/* Pagamento */}
            <Section step="3" title="Pagamento">
              <div className="flex flex-col gap-3">
                <PaymentOption
                  active={payment === 'pix'}
                  onClick={() => setPayment('pix')}
                  title="PIX"
                  desc="Aprovação imediata"
                  badge="5% OFF"
                />
                <PaymentOption
                  active={payment === 'card'}
                  onClick={() => setPayment('card')}
                  title="Cartão de crédito"
                  desc="Em até 3x sem juros"
                />
                <PaymentOption
                  active={payment === 'boleto'}
                  onClick={() => setPayment('boleto')}
                  title="Boleto bancário"
                  desc="Compensação em 1-2 dias úteis"
                />
              </div>

              {payment === 'card' && (
                <div className="mt-4 grid gap-4 sm:grid-cols-6">
                  <Field
                    label="Número do cartão"
                    placeholder="0000 0000 0000 0000"
                    inputMode="numeric"
                    className="sm:col-span-6"
                  />
                  <Field label="Validade" placeholder="MM/AA" className="sm:col-span-2" />
                  <Field label="CVV" placeholder="123" className="sm:col-span-2" />
                  <Field label="Parcelas" placeholder="3x sem juros" className="sm:col-span-2" />
                </div>
              )}
            </Section>
          </div>

          {/* Resumo */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-bone-100/[0.07] bg-ink-800 p-6">
              <h2 className="font-display text-lg font-bold text-bone-100">
                Seu pedido{' '}
                <span className="font-mono text-sm font-normal text-muted">({count})</span>
              </h2>

              <ul className="mt-4 flex max-h-72 flex-col gap-3 overflow-y-auto pr-1">
                {items.map((item) => {
                  const product = productById[item.id] || item
                  return (
                    <li key={item.key} className="flex items-center gap-3">
                      <div className="relative grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-lg bg-ink-800">
                        <ProductShot product={product} className="h-full w-full" />
                        <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-ink font-mono text-[0.62rem] font-bold text-bone-50">
                          {item.qty}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-bone-100">{item.name}</p>
                        {item.flavor && (
                          <p className="truncate text-xs text-muted">{item.flavor}</p>
                        )}
                      </div>
                      <span className="shrink-0 text-sm font-semibold text-bone-100">
                        {formatBRL(item.price * item.qty)}
                      </span>
                    </li>
                  )
                })}
              </ul>

              <dl className="mt-5 flex flex-col gap-2.5 border-t border-bone-100/10 pt-4 text-sm">
                <Row label="Subtotal" value={formatBRL(subtotal)} />
                {savings > 0 && (
                  <Row label="Descontos" value={`−${formatBRL(savings)}`} tone="success" />
                )}
                <Row
                  label="Frete"
                  value={shipping === 0 ? 'Grátis' : formatBRL(shipping)}
                  tone={shipping === 0 ? 'success' : undefined}
                />
                {pixDiscount > 0 && (
                  <Row label="Desconto PIX (5%)" value={`−${formatBRL(pixDiscount)}`} tone="success" />
                )}
              </dl>

              <div className="mt-4 flex items-end justify-between border-t border-bone-100/10 pt-4">
                <span className="font-display text-base font-bold text-bone-100">Total</span>
                <span className="font-display text-2xl font-bold text-bone-100">
                  {formatBRL(total)}
                </span>
              </div>

              <Button type="submit" variant="vital" size="lg" className="mt-5 w-full">
                {payment === 'pix' ? (
                  <>
                    <BoltIcon size={18} /> Pagar com PIX
                  </>
                ) : (
                  <>Confirmar pedido</>
                )}
              </Button>

              <ul className="mt-4 flex flex-col gap-2">
                {[
                  { icon: ShieldIcon, text: 'Ambiente seguro e criptografado' },
                  { icon: TruckIcon, text: 'Enviamos para todo o Brasil' },
                ].map((s) => {
                  const Icon = s.icon
                  return (
                    <li
                      key={s.text}
                      className="flex items-center gap-2 text-xs text-muted"
                    >
                      <Icon size={14} /> {s.text}
                    </li>
                  )
                })}
              </ul>
            </div>
          </aside>
        </form>
      </div>
    </div>
  )
}

/* --------------------------- Subcomponentes --------------------------- */

function Section({ step, title, children }) {
  return (
    <section className="rounded-2xl border border-bone-100/[0.07] bg-ink-800 p-5 sm:p-6">
      <h2 className="mb-4 flex items-center gap-3 font-display text-lg font-bold text-bone-100">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-ink font-mono text-sm text-bone-50">
          {step}
        </span>
        {title}
      </h2>
      {children}
    </section>
  )
}

function Field({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  required,
  inputMode,
  className = '',
}) {
  return (
    <label className={`flex flex-col gap-1.5 ${className}`}>
      <span className="text-sm font-medium text-bone-100">
        {label}
        {required && <span className="text-sale"> *</span>}
      </span>
      <input
        type={type}
        value={value}
        required={required}
        inputMode={inputMode}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        className="rounded-xl border border-bone-100/15 bg-ink-800 px-4 py-2.5 text-sm text-bone-100 placeholder:text-muted/70 transition-colors focus:border-bone-100/40 focus:bg-ink-800 focus:outline-none"
      />
    </label>
  )
}

function PaymentOption({ active, onClick, title, desc, badge }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-all ${
        active ? 'border-bone-100/20 bg-bone-100/[0.04]' : 'border-bone-100/15 hover:border-bone-100/30'
      }`}
    >
      <span
        className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 transition-colors ${
          active ? 'border-bone-100/20 bg-ink' : 'border-bone-100/30'
        }`}
      >
        {active && <span className="h-2 w-2 rounded-full bg-vital" />}
      </span>
      <span className="flex-1">
        <span className="block text-sm font-semibold text-bone-100">{title}</span>
        <span className="block text-xs text-muted">{desc}</span>
      </span>
      {badge && (
        <span className="rounded-full bg-success px-2.5 py-1 text-[0.68rem] font-semibold uppercase text-white">
          {badge}
        </span>
      )}
    </button>
  )
}

function Row({ label, value, tone }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-muted">{label}</dt>
      <dd className={tone === 'success' ? 'font-medium text-success' : 'font-medium text-bone-100'}>
        {value}
      </dd>
    </div>
  )
}

/* --------------------------- Confirmação --------------------------- */

function OrderConfirmation() {
  const orderId = `DUX-${Math.floor(100000 + Math.random() * 900000)}`
  return (
    <div className="container-dux flex flex-col items-center py-20 text-center">
      <span className="grid h-20 w-20 place-items-center rounded-full bg-success/15 text-success animate-scale-in">
        <CheckIcon size={40} />
      </span>
      <h1 className="mt-6 font-display text-display-md text-bone-100">Pedido confirmado!</h1>
      <p className="mt-3 max-w-md text-muted">
        Obrigado pela compra. Enviamos os detalhes do pedido{' '}
        <strong className="font-mono font-semibold text-bone-100">{orderId}</strong> para o seu e-mail.
      </p>

      <div className="mt-8 w-full max-w-md rounded-2xl border border-bone-100/[0.07] bg-ink-800 p-6 text-left">
        <div className="flex items-center gap-3 border-b border-bone-100/10 pb-4">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-vital">
            <TruckIcon size={20} />
          </span>
          <div>
            <p className="font-semibold text-bone-100">Preparando seu envio</p>
            <p className="text-sm text-muted">Você receberá o código de rastreio em breve.</p>
          </div>
        </div>
        <div className="flex items-center gap-3 pt-4">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-ink-700 text-bone-100">
            <ShieldIcon size={20} />
          </span>
          <div>
            <p className="font-semibold text-bone-100">Compra protegida</p>
            <p className="text-sm text-muted">Satisfação garantida ou seu dinheiro de volta.</p>
          </div>
        </div>
      </div>

      <Button as={Link} to="/produtos" variant="primary" size="lg" className="mt-8">
        Continuar comprando <ArrowRight size={18} />
      </Button>
    </div>
  )
}
