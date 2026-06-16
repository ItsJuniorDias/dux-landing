import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAccount } from '@/context/AccountContext'
import Button from '@/components/ui/Button'
import {
  SectionHeading,
  AccountCard,
  AccountField,
  DefaultTag,
  EmptyState,
} from '@/components/account/parts'
import { CreditCardIcon, TrashIcon, PlusIcon, ShieldIcon } from '@/components/icons'

// Detecta a bandeira a partir do primeiro dígito (simplificado).
function detectBrand(number) {
  const n = number.replace(/\D/g, '')
  if (n.startsWith('4')) return 'Visa'
  if (/^5[1-5]/.test(n) || /^2[2-7]/.test(n)) return 'Mastercard'
  if (/^3[47]/.test(n)) return 'Amex'
  if (/^6/.test(n)) return 'Elo'
  return 'Cartão'
}

export default function PaymentMethods() {
  const { cards, addCard, removeCard, setDefaultCard } = useAccount()
  const [adding, setAdding] = useState(false)

  function handleAdd(card) {
    addCard(card)
    setAdding(false)
  }

  return (
    <div>
      <SectionHeading
        eyebrow="Carteira"
        title="Formas de pagamento"
        description="Cartões salvos para um checkout mais rápido."
        action={
          !adding && (
            <Button variant="primary" size="sm" onClick={() => setAdding(true)}>
              <PlusIcon size={16} /> Adicionar cartão
            </Button>
          )
        }
      />

      <AnimatePresence mode="wait">
        {adding ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <CardForm onSave={handleAdd} onCancel={() => setAdding(false)} />
          </motion.div>
        ) : cards.length === 0 ? (
          <EmptyState
            icon={CreditCardIcon}
            title="Nenhum cartão salvo"
            description="Adicione um cartão para finalizar suas compras com um toque."
          />
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {cards.map((card) => (
              <CardTile
                key={card.id}
                card={card}
                onRemove={() => removeCard(card.id)}
                onMakeDefault={() => setDefaultCard(card.id)}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {!adding && cards.length > 0 && (
        <p className="mt-5 flex items-center gap-2 text-xs text-muted">
          <ShieldIcon size={14} /> Guardamos apenas os últimos dígitos. Seus dados trafegam
          criptografados.
        </p>
      )}
    </div>
  )
}

function CardTile({ card, onRemove, onMakeDefault }) {
  return (
    <AccountCard className="flex flex-col p-5">
      {/* Visual do cartão */}
      <div className="relative overflow-hidden rounded-xl border border-bone-100/10 bg-gradient-to-br from-ink-700 to-ink-900 p-4">
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-20 blur-2xl"
          style={{ background: 'radial-gradient(circle, #C21A18, transparent 70%)' }}
        />
        <div className="relative flex items-start justify-between">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-bone-100/[0.06] text-bone-100">
            <CreditCardIcon size={18} />
          </span>
          <span className="font-display text-sm font-bold tracking-wide text-bone-50">
            {card.brand}
          </span>
        </div>
        <p className="relative mt-5 font-mono text-base tracking-[0.25em] text-bone-100">
          •••• •••• •••• {card.last4}
        </p>
        <div className="relative mt-3 flex items-center justify-between font-mono text-[0.7rem] uppercase text-muted">
          <span className="truncate">{card.holder}</span>
          <span>val. {card.exp}</span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        {card.isDefault ? (
          <DefaultTag />
        ) : (
          <button
            onClick={onMakeDefault}
            className="link-underline text-sm font-medium text-vital-300"
          >
            Definir como padrão
          </button>
        )}
        <button
          onClick={onRemove}
          aria-label="Remover cartão"
          className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-bone-100/[0.06] hover:text-bone-100"
        >
          <TrashIcon size={16} />
        </button>
      </div>
    </AccountCard>
  )
}

function CardForm({ onSave, onCancel }) {
  const [form, setForm] = useState({ number: '', holder: '', exp: '', cvv: '' })
  const set = (field) => (v) => setForm((f) => ({ ...f, [field]: v }))

  function submit(e) {
    e.preventDefault()
    const digits = form.number.replace(/\D/g, '')
    onSave({
      brand: detectBrand(form.number),
      last4: digits.slice(-4) || '0000',
      holder: form.holder.toUpperCase() || 'TITULAR DO CARTÃO',
      exp: form.exp || '00/00',
    })
  }

  return (
    <AccountCard as="form" onSubmit={submit} className="p-5 sm:p-6">
      <h3 className="mb-5 font-display text-lg font-bold text-bone-100">Novo cartão</h3>

      <div className="grid gap-4 sm:grid-cols-6">
        <AccountField
          label="Número do cartão"
          value={form.number}
          onChange={set('number')}
          placeholder="0000 0000 0000 0000"
          inputMode="numeric"
          required
          className="sm:col-span-6"
        />
        <AccountField
          label="Nome impresso no cartão"
          value={form.holder}
          onChange={set('holder')}
          placeholder="Como está no cartão"
          required
          className="sm:col-span-6"
        />
        <AccountField
          label="Validade"
          value={form.exp}
          onChange={set('exp')}
          placeholder="MM/AA"
          inputMode="numeric"
          required
          className="sm:col-span-2"
        />
        <AccountField
          label="CVV"
          value={form.cvv}
          onChange={set('cvv')}
          placeholder="123"
          inputMode="numeric"
          required
          className="sm:col-span-2"
        />
      </div>

      <p className="mt-4 flex items-center gap-2 text-xs text-muted">
        <ShieldIcon size={14} /> Não armazenamos o número completo nem o CVV do seu cartão.
      </p>

      <div className="mt-6 flex gap-3">
        <Button type="submit" variant="vital" size="md">
          Salvar cartão
        </Button>
        <Button type="button" variant="ghost" size="md" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </AccountCard>
  )
}
