import { Link } from 'react-router-dom'
import { useAccount } from '@/context/AccountContext'
import { productById } from '@/data/products'
import { tierProgress, formatDate, formatMonthYear } from '@/data/account'
import { formatBRL } from '@/lib/utils'
import ProductShot from '@/components/ProductShot'
import { AccountCard, StatusPill } from '@/components/account/parts'
import {
  FlaskIcon,
  PackageIcon,
  RepeatIcon,
  HeartIcon,
  MapPinIcon,
  CreditCardIcon,
  UserIcon,
  ChevronRight,
  ArrowRight,
  CalendarIcon,
} from '@/components/icons'

export default function Overview() {
  const { user, orders, subscriptions, addresses, cards, wishlist, points } = useAccount()
  const tier = tierProgress(points)

  const activeSubs = subscriptions.filter((s) => s.status === 'active')
  const recentOrder = [...orders].sort((a, b) => b.date.localeCompare(a.date))[0]
  const nextSub = [...activeSubs].sort((a, b) => a.nextDelivery.localeCompare(b.nextDelivery))[0]
  const totalSpent = orders
    .filter((o) => o.status !== 'canceled')
    .reduce((sum, o) => sum + o.total, 0)

  return (
    <div className="flex flex-col gap-7">
      {/* ---------- Assinatura: certificado de vitalidade (laudo) ---------- */}
      <AccountCard className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-bone-100/[0.07] bg-ink px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-vital/15 text-vital-300">
              <FlaskIcon size={18} />
            </span>
            <div className="leading-tight">
              <p className="eyebrow text-vital">Certificado de vitalidade</p>
              <p className="font-display text-base font-bold text-bone-50">Resumo da sua jornada</p>
            </div>
          </div>
          <span className="hidden font-mono text-[0.7rem] text-muted sm:block">
            REF · {user.cpf.slice(0, 3)}-{formatMonthYear(user.memberSince).replace(' ', '/')}
          </span>
        </div>

        <div className="grid gap-x-10 gap-y-3.5 px-5 py-6 sm:px-6 md:grid-cols-2">
          <ReadoutRow label="Pedidos realizados" value={String(orders.length)} />
          <ReadoutRow label="Total investido" value={formatBRL(totalSpent)} />
          <ReadoutRow label="Assinaturas ativas" value={String(activeSubs.length)} />
          <ReadoutRow label="Produtos favoritos" value={String(wishlist.length)} />
          <ReadoutRow label="Nível atual" value={tier.current.label} accent />
          <ReadoutRow label="Membro desde" value={formatMonthYear(user.memberSince)} />
        </div>

        {/* Barra de progresso do tier */}
        <div className="border-t border-bone-100/[0.07] px-5 py-5 sm:px-6">
          <div className="mb-2 flex items-center justify-between">
            <span className="spec-readout text-muted">
              {tier.next
                ? `${tier.toNext.toLocaleString('pt-BR')} pts para ${tier.next.label}`
                : 'Nível máximo alcançado'}
            </span>
            <span className="spec-readout text-bone-200">{tier.percent}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-ink-700">
            <div
              className="h-full rounded-full bg-vital transition-all duration-700 ease-smooth"
              style={{ width: `${tier.percent}%` }}
            />
          </div>
        </div>
      </AccountCard>

      {/* ---------- Último pedido + próxima assinatura ---------- */}
      <div className="grid gap-5 lg:grid-cols-2">
        {recentOrder && (
          <AccountCard className="flex flex-col p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-display text-base font-bold text-bone-100">
                <PackageIcon size={18} className="text-muted" /> Último pedido
              </h3>
              <StatusPill status={recentOrder.status} />
            </div>

            <div className="flex items-center gap-3">
              <div className="flex -space-x-3">
                {recentOrder.items.slice(0, 3).map((item) => (
                  <span
                    key={item.id}
                    className="grid h-12 w-12 place-items-center overflow-hidden rounded-lg border border-bone-100/10 bg-ink-900"
                  >
                    <ProductShot product={productById[item.id] || item} className="h-full w-full" />
                  </span>
                ))}
              </div>
              <div className="min-w-0">
                <p className="font-mono text-sm text-bone-100">{recentOrder.id}</p>
                <p className="text-xs text-muted">{formatDate(recentOrder.date, 'long')}</p>
              </div>
              <span className="ml-auto font-display text-lg font-bold text-bone-50">
                {formatBRL(recentOrder.total)}
              </span>
            </div>

            <Link
              to="/conta/pedidos"
              className="link-underline mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-vital-300"
            >
              Ver todos os pedidos <ArrowRight size={15} />
            </Link>
          </AccountCard>
        )}

        {nextSub ? (
          <AccountCard className="flex flex-col p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-display text-base font-bold text-bone-100">
                <RepeatIcon size={18} className="text-muted" /> Próxima entrega
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-bone-100/[0.06] px-2.5 py-1 text-xs font-medium text-bone-200">
                <CalendarIcon size={13} /> a cada {nextSub.everyDays} dias
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg border border-bone-100/10 bg-ink-900">
                <ProductShot
                  product={productById[nextSub.productId] || { name: nextSub.name }}
                  className="h-full w-full"
                />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-bone-100">{nextSub.name}</p>
                <p className="text-xs text-muted">
                  Chega em {formatDate(nextSub.nextDelivery, 'long')}
                </p>
              </div>
              <span className="ml-auto font-display text-lg font-bold text-bone-50">
                {formatBRL(nextSub.price)}
              </span>
            </div>

            <Link
              to="/conta/assinaturas"
              className="link-underline mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-vital-300"
            >
              Gerenciar assinaturas <ArrowRight size={15} />
            </Link>
          </AccountCard>
        ) : (
          <AccountCard className="flex flex-col justify-center p-5 sm:p-6">
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-bone-100">
              <RepeatIcon size={18} className="text-muted" /> Assinaturas
            </h3>
            <p className="mt-2 text-sm text-muted">
              Receba seus favoritos em casa no piloto automático, com 5% de desconto sempre.
            </p>
            <Link
              to="/produtos"
              className="link-underline mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-vital-300"
            >
              Conhecer o clube de assinatura <ArrowRight size={15} />
            </Link>
          </AccountCard>
        )}
      </div>

      {/* ---------- Atalhos ---------- */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <QuickLink to="/conta/favoritos" icon={HeartIcon} label="Favoritos" hint={`${wishlist.length} salvos`} />
        <QuickLink to="/conta/enderecos" icon={MapPinIcon} label="Endereços" hint={`${addresses.length} cadastrados`} />
        <QuickLink to="/conta/pagamento" icon={CreditCardIcon} label="Pagamento" hint={`${cards.length} cartões`} />
        <QuickLink to="/conta/perfil" icon={UserIcon} label="Perfil" hint="Dados e segurança" />
      </div>
    </div>
  )
}

/* ------------------------------ Subcomponentes ----------------------------- */

// Linha de laudo: rótulo · régua pontilhada · valor (mono).
function ReadoutRow({ label, value, accent }) {
  return (
    <div className="flex items-center gap-3">
      <span className="spec-readout shrink-0 text-muted">{label}</span>
      <span className="dotted-rule h-px flex-1 text-bone-100/20" />
      <span
        className={`spec-readout shrink-0 font-medium ${accent ? 'text-vital-300' : 'text-bone-50'}`}
      >
        {value}
      </span>
    </div>
  )
}

function QuickLink({ to, icon: Icon, label, hint }) {
  return (
    <Link
      to={to}
      className="group flex items-center gap-3 rounded-2xl border border-bone-100/[0.07] bg-ink-800 px-4 py-4 transition-colors hover:border-bone-100/20 hover:bg-ink-700/60"
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink-700 text-bone-100 transition-colors group-hover:text-vital-300">
        <Icon size={19} />
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-bone-100">{label}</p>
        <p className="truncate text-xs text-muted">{hint}</p>
      </div>
      <ChevronRight
        size={17}
        className="ml-auto text-muted transition-transform group-hover:translate-x-0.5"
      />
    </Link>
  )
}
