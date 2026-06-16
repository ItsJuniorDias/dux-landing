import { BoltIcon, TruckIcon, ShieldIcon } from '@/components/icons'

const messages = [
  { icon: BoltIcon, text: '+5% OFF pagando no PIX' },
  { icon: TruckIcon, text: 'Frete grátis acima de R$250 (Sul/Sudeste/Centro-Oeste)' },
  { icon: ShieldIcon, text: 'Laudos de pureza publicados — transparência total' },
  { icon: BoltIcon, text: 'Compre em 3x sem juros' },
  { icon: TruckIcon, text: 'Enviamos para todo o Brasil' },
]

export default function AnnouncementBar() {
  const row = [...messages, ...messages]
  return (
    <div className="bg-ink text-bone-50">
      <div className="relative flex overflow-hidden">
        <div className="flex shrink-0 animate-marquee items-center whitespace-nowrap py-2.5">
          {row.map((m, i) => {
            const Icon = m.icon
            return (
              <span key={i} className="flex items-center gap-2 px-6 text-xs font-medium">
                <Icon size={14} className="text-vital" />
                {m.text}
                <span className="ml-6 text-vital/40">/</span>
              </span>
            )
          })}
        </div>
        <div
          className="flex shrink-0 animate-marquee items-center whitespace-nowrap py-2.5"
          aria-hidden="true"
        >
          {row.map((m, i) => {
            const Icon = m.icon
            return (
              <span key={i} className="flex items-center gap-2 px-6 text-xs font-medium">
                <Icon size={14} className="text-vital" />
                {m.text}
                <span className="ml-6 text-vital/40">/</span>
              </span>
            )
          })}
        </div>
      </div>
    </div>
  )
}
