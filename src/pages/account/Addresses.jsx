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
import { MapPinIcon, PencilIcon, TrashIcon, PlusIcon, CheckIcon } from '@/components/icons'

const BLANK = {
  label: '',
  recipient: '',
  cep: '',
  street: '',
  number: '',
  complement: '',
  district: '',
  city: '',
  uf: '',
  phone: '',
  isDefault: false,
}

export default function Addresses() {
  const { addresses, addAddress, updateAddress, removeAddress, setDefaultAddress } = useAccount()
  const [editing, setEditing] = useState(null) // 'new' | address object | null

  function handleSave(data) {
    if (editing && editing !== 'new') updateAddress(editing.id, data)
    else addAddress(data)
    setEditing(null)
  }

  return (
    <div>
      <SectionHeading
        eyebrow="Entrega"
        title="Endereços"
        description="Gerencie onde você quer receber seus pedidos."
        action={
          !editing && (
            <Button variant="primary" size="sm" onClick={() => setEditing('new')}>
              <PlusIcon size={16} /> Adicionar endereço
            </Button>
          )
        }
      />

      <AnimatePresence mode="wait">
        {editing ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <AddressForm
              initial={editing === 'new' ? BLANK : editing}
              isNew={editing === 'new'}
              onSave={handleSave}
              onCancel={() => setEditing(null)}
            />
          </motion.div>
        ) : addresses.length === 0 ? (
          <EmptyState
            icon={MapPinIcon}
            title="Nenhum endereço salvo"
            description="Cadastre um endereço para agilizar seus próximos checkouts."
          />
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {addresses.map((addr) => (
              <AddressCard
                key={addr.id}
                addr={addr}
                onEdit={() => setEditing(addr)}
                onRemove={() => removeAddress(addr.id)}
                onMakeDefault={() => setDefaultAddress(addr.id)}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function AddressCard({ addr, onEdit, onRemove, onMakeDefault }) {
  return (
    <AccountCard className="flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-ink-700 text-bone-100">
            <MapPinIcon size={18} />
          </span>
          <div>
            <p className="font-display font-bold text-bone-100">{addr.label}</p>
            {addr.isDefault && <DefaultTag className="mt-0.5" />}
          </div>
        </div>
        <div className="flex gap-1">
          <IconAction label="Editar endereço" onClick={onEdit}>
            <PencilIcon size={16} />
          </IconAction>
          <IconAction label="Remover endereço" onClick={onRemove}>
            <TrashIcon size={16} />
          </IconAction>
        </div>
      </div>

      <div className="mt-4 space-y-0.5 text-sm text-bone-200">
        <p className="font-medium text-bone-100">{addr.recipient}</p>
        <p>
          {addr.street}, {addr.number}
          {addr.complement ? ` · ${addr.complement}` : ''}
        </p>
        <p>{addr.district}</p>
        <p>
          {addr.city} / {addr.uf} · {addr.cep}
        </p>
        {addr.phone && <p className="text-muted">{addr.phone}</p>}
      </div>

      {!addr.isDefault && (
        <button
          onClick={onMakeDefault}
          className="link-underline mt-4 w-fit text-sm font-medium text-vital-300"
        >
          Definir como padrão
        </button>
      )}
    </AccountCard>
  )
}

function IconAction({ label, onClick, children }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-bone-100/[0.06] hover:text-bone-100"
    >
      {children}
    </button>
  )
}

function AddressForm({ initial, isNew, onSave, onCancel }) {
  const [form, setForm] = useState(initial)
  const set = (field) => (v) => setForm((f) => ({ ...f, [field]: v }))

  function submit(e) {
    e.preventDefault()
    onSave(form)
  }

  return (
    <AccountCard as="form" onSubmit={submit} className="p-5 sm:p-6">
      <h3 className="mb-5 font-display text-lg font-bold text-bone-100">
        {isNew ? 'Novo endereço' : 'Editar endereço'}
      </h3>

      <div className="grid gap-4 sm:grid-cols-6">
        <AccountField
          label="Identificação"
          value={form.label}
          onChange={set('label')}
          placeholder="Casa, Trabalho…"
          required
          className="sm:col-span-3"
        />
        <AccountField
          label="Destinatário"
          value={form.recipient}
          onChange={set('recipient')}
          placeholder="Nome de quem recebe"
          required
          className="sm:col-span-3"
        />
        <AccountField
          label="CEP"
          value={form.cep}
          onChange={set('cep')}
          placeholder="00000-000"
          inputMode="numeric"
          required
          className="sm:col-span-2"
        />
        <AccountField
          label="Endereço"
          value={form.street}
          onChange={set('street')}
          placeholder="Rua, avenida…"
          required
          className="sm:col-span-4"
        />
        <AccountField
          label="Número"
          value={form.number}
          onChange={set('number')}
          placeholder="123"
          required
          className="sm:col-span-2"
        />
        <AccountField
          label="Complemento"
          value={form.complement}
          onChange={set('complement')}
          placeholder="Apto, bloco (opcional)"
          className="sm:col-span-4"
        />
        <AccountField
          label="Bairro"
          value={form.district}
          onChange={set('district')}
          placeholder="Bairro"
          required
          className="sm:col-span-3"
        />
        <AccountField
          label="Cidade"
          value={form.city}
          onChange={set('city')}
          placeholder="Cidade"
          required
          className="sm:col-span-2"
        />
        <AccountField
          label="UF"
          value={form.uf}
          onChange={set('uf')}
          placeholder="SP"
          required
          className="sm:col-span-1"
        />
        <AccountField
          label="Telefone"
          value={form.phone}
          onChange={set('phone')}
          placeholder="(00) 00000-0000"
          inputMode="tel"
          className="sm:col-span-3"
        />
      </div>

      <label className="mt-4 flex w-fit cursor-pointer items-center gap-2.5 text-sm text-bone-100">
        <button
          type="button"
          onClick={() => setForm((f) => ({ ...f, isDefault: !f.isDefault }))}
          aria-pressed={form.isDefault}
          className={`grid h-5 w-5 place-items-center rounded-md border transition-colors ${
            form.isDefault ? 'border-vital bg-vital text-white' : 'border-bone-100/30'
          }`}
        >
          {form.isDefault && <CheckIcon size={13} strokeWidth={2.6} />}
        </button>
        Definir como endereço padrão
      </label>

      <div className="mt-6 flex gap-3">
        <Button type="submit" variant="vital" size="md">
          {isNew ? 'Adicionar endereço' : 'Salvar alterações'}
        </Button>
        <Button type="button" variant="ghost" size="md" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </AccountCard>
  )
}
