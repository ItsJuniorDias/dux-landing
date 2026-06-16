import { useAccount } from '@/context/AccountContext'
import { productById } from '@/data/products'
import { formatDate } from '@/data/account'
import { formatBRL } from '@/lib/utils'
import ProductShot from '@/components/ProductShot'
import Button from '@/components/ui/Button'
import {
  SectionHeading,
  AccountCard,
  StatusPill,
  AccountSelect,
  EmptyState,
} from '@/components/account/parts'
import { RepeatIcon, CalendarIcon, BoltIcon, TruckIcon, PauseIcon, PlayIcon } from '@/components/icons'

const FREQ_OPTIONS = [15, 30, 45, 60, 90].map((d) => ({ value: String(d), label: `A cada ${d} dias` }))

export default function Subscriptions() {
  const { subscriptions, setSubscriptionStatus, setSubscriptionFrequency } = useAccount()

  return (
    <div>
      <SectionHeading
        eyebrow="Piloto automático"
        title="Clube de assinatura"
        description="Receba seus essenciais no tempo certo. Edite, pause ou cancele quando quiser."
      />

      {subscriptions.length === 0 ? (
        <EmptyState
          icon={RepeatIcon}
          title="Você ainda não assina nada"
          description="Assine seus favoritos e ganhe 5% de desconto fixo, com entregas no piloto automático."
          ctaLabel="Ver produtos"
          ctaTo="/produtos"
        />
      ) : (
        <>
          {/* Benefícios */}
          <AccountCard className="mb-5 grid grid-cols-1 divide-y divide-bone-100/[0.07] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {[
              { icon: BoltIcon, title: '5% OFF sempre', text: 'Desconto fixo em toda recorrência' },
              { icon: TruckIcon, title: 'Frete facilitado', text: 'Prioridade na separação e envio' },
              { icon: RepeatIcon, title: 'Flexível', text: 'Pause ou ajuste a qualquer momento' },
            ].map((b) => {
              const Icon = b.icon
              return (
                <div key={b.title} className="flex items-center gap-3 px-5 py-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-vital/12 text-vital-300">
                    <Icon size={17} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-bone-100">{b.title}</p>
                    <p className="text-xs text-muted">{b.text}</p>
                  </div>
                </div>
              )
            })}
          </AccountCard>

          <div className="flex flex-col gap-4">
            {subscriptions.map((sub) => (
              <SubscriptionCard
                key={sub.id}
                sub={sub}
                onStatus={setSubscriptionStatus}
                onFreq={setSubscriptionFrequency}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

function SubscriptionCard({ sub, onStatus, onFreq }) {
  const product = productById[sub.productId] || { name: sub.name }
  const isCanceled = sub.status === 'canceled'

  return (
    <AccountCard className={`p-5 sm:p-6 ${isCanceled ? 'opacity-70' : ''}`}>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <span className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-xl border border-bone-100/10 bg-ink-900">
          <ProductShot product={product} className="h-full w-full" />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3 className="font-display text-lg font-bold text-bone-100">{sub.name}</h3>
            <StatusPill status={sub.status} />
          </div>
          {sub.flavor && <p className="text-sm text-muted">{sub.flavor}</p>}

          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm">
            <span className="flex items-center gap-1.5 text-muted">
              <RepeatIcon size={15} /> A cada {sub.everyDays} dias
            </span>
            {!isCanceled && (
              <span className="flex items-center gap-1.5 text-bone-100">
                <CalendarIcon size={15} className="text-muted" />
                Próxima: {formatDate(sub.nextDelivery, 'long')}
              </span>
            )}
            <span className="font-mono text-xs text-muted">{sub.id}</span>
          </div>
        </div>

        <div className="text-left sm:text-right">
          <p className="font-display text-xl font-bold text-bone-50">{formatBRL(sub.price)}</p>
          <p className="text-xs text-success">5% de desconto aplicado</p>
        </div>
      </div>

      {/* Controles */}
      {!isCanceled ? (
        <div className="mt-5 flex flex-col gap-3 border-t border-bone-100/[0.07] pt-5 sm:flex-row sm:items-end sm:justify-between">
          <AccountSelect
            label="Frequência de entrega"
            value={String(sub.everyDays)}
            onChange={(v) => onFreq(sub.id, Number(v))}
            options={FREQ_OPTIONS}
            className="sm:max-w-[15rem] sm:flex-1"
          />
          <div className="flex flex-wrap gap-2.5">
            {sub.status === 'active' ? (
              <Button variant="outline" size="sm" onClick={() => onStatus(sub.id, 'paused')}>
                <PauseIcon size={15} /> Pausar
              </Button>
            ) : (
              <Button variant="outline" size="sm" onClick={() => onStatus(sub.id, 'active')}>
                <PlayIcon size={15} /> Retomar
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={() => onStatus(sub.id, 'canceled')}>
              Cancelar
            </Button>
          </div>
        </div>
      ) : (
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-bone-100/[0.07] pt-5">
          <p className="text-sm text-muted">Esta assinatura foi cancelada.</p>
          <Button variant="vital" size="sm" onClick={() => onStatus(sub.id, 'active')}>
            <RepeatIcon size={15} /> Reativar
          </Button>
        </div>
      )}
    </AccountCard>
  )
}
