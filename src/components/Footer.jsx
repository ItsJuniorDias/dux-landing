import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '@/components/ui/Button'
import { categories } from '@/data/products'
import { ArrowRight, InstagramIcon, TiktokIcon, ShieldIcon, FlaskIcon, LeafIcon, CheckIcon } from '@/components/icons'

const columns = [
  {
    title: 'DUX Company',
    links: ['Sobre nós', 'Laudos e Certificados', 'Impacto Positivo', 'Carreiras', 'Relação com Investidores'],
  },
  {
    title: 'Parceiros',
    links: ['Nossos Parceiros', 'Seja um Revendedor', 'Seja um Prescritor', 'Seja um Influenciador'],
  },
  {
    title: 'Ajuda & Segurança',
    links: ['Central de Ajuda', { label: 'Acompanhar pedido', to: '/conta/pedidos' }, 'Privacidade', 'Termos e condições', 'Portal de Segurança'],
  },
]

const payments = ['Visa', 'Master', 'Elo', 'Amex', 'Pix', 'Boleto']

export default function Footer() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  function subscribe(e) {
    e.preventDefault()
    if (!email.trim()) return
    setSent(true)
    setEmail('')
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <footer className="mt-20 bg-ink text-bone-200">
      {/* Newsletter */}
      <div className="border-b border-bone-50/10">
        <div className="container-dux grid gap-8 py-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow text-vital">Fique por dentro</p>
            <h2 className="mt-3 font-display text-display-md text-bone-50">
              Novidades, ciência e ofertas no seu e-mail.
            </h2>
          </div>
          <form onSubmit={subscribe} className="w-full">
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                className="h-[3.25rem] flex-1 rounded-full border border-bone-50/20 bg-ink-800/5 px-5 text-bone-50 placeholder:text-bone-300/60 focus:border-vital focus:outline-none focus:ring-2 focus:ring-vital/40"
              />
              <Button type="submit" variant="vital" size="lg" className="shrink-0">
                {sent ? (
                  <>
                    Inscrito <CheckIcon size={18} />
                  </>
                ) : (
                  <>
                    Inscrever <ArrowRight size={18} />
                  </>
                )}
              </Button>
            </div>
            <p className="mt-3 text-xs text-bone-300/70">
              Ao se inscrever você concorda com a nossa política de privacidade.
            </p>
          </form>
        </div>
      </div>

      {/* Selos */}
      <div className="border-b border-bone-50/10">
        <div className="container-dux grid grid-cols-1 gap-px overflow-hidden rounded-none sm:grid-cols-3">
          {[
            { icon: FlaskIcon, title: 'Validação laboratorial', text: 'Laudos publicados e transparência total' },
            { icon: ShieldIcon, title: 'Ingredientes premium', text: 'Rastreabilidade desde a origem' },
            { icon: LeafIcon, title: 'Fórmulas limpas', text: 'Clean label, pensadas para o dia a dia' },
          ].map((f) => {
            const Icon = f.icon
            return (
              <div key={f.title} className="flex items-start gap-3 py-6 sm:px-6">
                <Icon size={22} className="mt-0.5 shrink-0 text-vital" />
                <div>
                  <p className="font-display font-bold text-bone-50">{f.title}</p>
                  <p className="text-sm text-bone-300/80">{f.text}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Links */}
      <div className="container-dux grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <span className="font-display text-2xl font-extrabold text-bone-50">
            DUX<span className="text-vital">.</span>
          </span>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-bone-300/80">
            Projetamos, desenvolvemos e fabricamos suplementos para ajudar as pessoas a extraírem
            seu melhor. Saúde poderosa, vida melhor.
          </p>
          <div className="mt-6 flex gap-2">
            <a
              href="https://www.instagram.com/dux.humanhealth/"
              target="_blank"
              rel="noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-bone-50/20 text-bone-100 transition-colors hover:border-vital hover:text-vital"
              aria-label="Instagram"
            >
              <InstagramIcon size={18} />
            </a>
            <a
              href="https://www.tiktok.com/@dux.humanhealth"
              target="_blank"
              rel="noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-bone-50/20 text-bone-100 transition-colors hover:border-vital hover:text-vital"
              aria-label="TikTok"
            >
              <TiktokIcon size={18} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-wider text-bone-300">Categorias</h3>
          <ul className="mt-4 space-y-2.5">
            {categories.slice(0, 6).map((c) => (
              <li key={c.key}>
                <Link
                  to={`/categoria/${c.slug}`}
                  className="text-sm text-bone-200/90 transition-colors hover:text-vital"
                >
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="font-mono text-xs uppercase tracking-wider text-bone-300">
              {col.title}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => {
                const item = typeof l === 'string' ? { label: l } : l
                return (
                  <li key={item.label}>
                    {item.to ? (
                      <Link
                        to={item.to}
                        className="text-sm text-bone-200/90 transition-colors hover:text-vital"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <span className="cursor-pointer text-sm text-bone-200/90 transition-colors hover:text-vital">
                        {item.label}
                      </span>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Pagamento + copyright */}
      <div className="border-t border-bone-50/10">
        <div className="container-dux flex flex-col gap-4 py-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs text-bone-300/70">Pagamento:</span>
            {payments.map((p) => (
              <span
                key={p}
                className="rounded-md border border-bone-50/15 px-2 py-1 font-mono text-[0.65rem] text-bone-200"
              >
                {p}
              </span>
            ))}
          </div>
          <p className="text-xs leading-relaxed text-bone-300/60">
            © {new Date().getFullYear()} DUX Company — releitura conceitual para portfólio. Não
            afiliada à empresa original.
          </p>
        </div>
      </div>
    </footer>
  )
}
