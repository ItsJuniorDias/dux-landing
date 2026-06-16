import { useState } from 'react'
import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'
import { Badge, Tag, LinePill } from '@/components/ui/Badge'
import Rating from '@/components/ui/Rating'
import ProductShot from '@/components/ProductShot'
import { Reveal } from '@/components/Motion'
import { categories, productById } from '@/data/products'
import {
  FlaskIcon,
  CheckIcon,
  BoltIcon,
  ShieldIcon,
  LeafIcon,
  ArrowRight,
} from '@/components/icons'

/* Paleta documentada (blackout — extraída do produto real) */
const baseColors = [
  { name: 'Ink 900', hex: '#0B0B0B', note: 'Fundo (blackout)', dark: true },
  { name: 'Ink 800', hex: '#181616', note: 'Cartões', dark: true },
  { name: 'Ink 700', hex: '#221F1F', note: 'Elevado / chips', dark: true },
  { name: 'Grafite', hex: '#4D4C4C', note: 'Bordas / divisores', dark: true },
  { name: 'Bone 100', hex: '#ECEAE6', note: 'Texto primário', dark: false },
  { name: 'Muted', hex: '#928D8B', note: 'Texto secundário', dark: false },
]

const accentColors = [
  { name: 'Vital (vermelho)', hex: '#C21A18', note: 'Acento principal', dark: true },
  { name: 'Vermelho selo', hex: '#A61613', note: 'Vermelho do produto', dark: true },
  { name: 'Sale', hex: '#E2552F', note: 'Promoções', dark: true },
  { name: 'Success', hex: '#34C27D', note: 'Confirmações', dark: false },
  { name: 'Star', hex: '#F2B33D', note: 'Avaliações', dark: false },
]

const flameColors = [
  { name: 'Âmbar', hex: '#D27B3D', dark: false },
  { name: 'Laranja', hex: '#CF6236', dark: true },
  { name: 'Laranja-vermelho', hex: '#BE3918', dark: true },
  { name: 'Vermelho', hex: '#A71013', dark: true },
]

const typeScale = [
  { cls: 'text-display-xl', label: 'Display XL', sample: 'Saúde poderosa' },
  { cls: 'text-display-lg', label: 'Display LG', sample: 'Vida melhor' },
  { cls: 'text-display-md', label: 'Display MD', sample: 'Encontre sua linha' },
  { cls: 'text-2xl font-display font-bold', label: 'Heading / 2xl', sample: 'Mais vendidos' },
  { cls: 'text-base', label: 'Body / base', sample: 'Texto corrido em Hanken Grotesk para leitura confortável.' },
  { cls: 'eyebrow', label: 'Eyebrow / mono', sample: 'CIÊNCIA · PUREZA' },
]

export default function DesignSystem() {
  const [tagActive, setTagActive] = useState('Chocolate')
  const sampleProducts = ['whey-conc', 'creatina-mono', 'omega-3', 'barrinha'].map(
    (id) => productById[id],
  )

  return (
    <div className="bg-ink-900">
      {/* Hero */}
      <div className="relative overflow-hidden border-b border-bone-100/[0.07] bg-ink text-bone-50">
        <div
          className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, #BE391844, transparent 70%)' }}
        />
        <div className="container-dux relative py-14 lg:py-20">
          <span className="eyebrow text-vital">Design System</span>
          <h1 className="mt-4 max-w-3xl font-display text-display-lg text-bone-50">
            A linguagem visual da <span className="text-vital">DUX</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg text-bone-300">
            Tokens, tipografia e componentes que constroem uma experiência coesa — unindo ciência,
            pureza e vitalidade.
          </p>
        </div>
      </div>

      <div className="container-dux flex flex-col gap-16 py-14 lg:gap-24 lg:py-20">
        {/* Cores */}
        <Block
          eyebrow="01 · Fundamentos"
          title="Paleta de cores"
          desc="Preto (blackout) como base, branco para o texto e o vermelho DUX como acento — extraídos pixel a pixel do produto real. O gradiente chama é o elemento de assinatura."
        >
          <h3 className="mb-3 text-sm font-semibold text-bone-100">Base & neutros</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {baseColors.map((c) => (
              <Swatch key={c.name} {...c} />
            ))}
          </div>

          <h3 className="mb-3 mt-8 text-sm font-semibold text-bone-100">Acentos & funcionais</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {accentColors.map((c) => (
              <Swatch key={c.name} {...c} />
            ))}
          </div>

          <h3 className="mb-3 mt-8 text-sm font-semibold text-bone-100">
            Gradiente chama — assinatura
          </h3>
          <div className="overflow-hidden rounded-xl border border-bone-100/[0.07]">
            <div className="flex h-16">
              {flameColors.map((c) => (
                <div key={c.name} className="flex-1" style={{ background: c.hex }} />
              ))}
            </div>
            <div className="grid grid-cols-4 bg-ink-800">
              {flameColors.map((c) => (
                <div key={c.name} className="p-2 text-center">
                  <div className="spec-readout text-[0.6rem] text-bone-200">{c.hex}</div>
                  <div className="mt-0.5 text-[0.62rem] text-muted">{c.name}</div>
                </div>
              ))}
            </div>
          </div>

          <h3 className="mb-3 mt-8 text-sm font-semibold text-bone-100">
            Cores por linha de produto
          </h3>
          <div className="flex flex-wrap gap-3">
            {categories.map((c) => (
              <div
                key={c.key}
                className="flex items-center gap-2.5 rounded-full border border-bone-100/[0.07] bg-ink-800 py-1.5 pl-1.5 pr-4"
              >
                <span
                  className="h-7 w-7 rounded-full"
                  style={{ background: c.accent }}
                />
                <span className="text-sm font-medium text-bone-100">{c.label}</span>
                <span className="spec-readout text-muted">{c.accent}</span>
              </div>
            ))}
          </div>
        </Block>

        {/* Tipografia */}
        <Block
          eyebrow="02 · Fundamentos"
          title="Tipografia"
          desc="Bricolage Grotesque dá personalidade aos títulos. Hanken Grotesk garante leitura limpa no corpo. JetBrains Mono assina os dados científicos — pureza, dose, laudo."
        >
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-bone-100/[0.07] bg-ink-800 p-6">
              <span className="eyebrow">Display</span>
              <p className="mt-2 font-display text-5xl font-extrabold text-bone-100">Aa</p>
              <p className="mt-3 font-display text-lg font-bold text-bone-100">Bricolage Grotesque</p>
              <p className="text-sm text-muted">Títulos e destaques</p>
            </div>
            <div className="rounded-2xl border border-bone-100/[0.07] bg-ink-800 p-6">
              <span className="eyebrow">Sans</span>
              <p className="mt-2 text-5xl font-bold text-bone-100">Aa</p>
              <p className="mt-3 font-display text-lg font-bold text-bone-100">Hanken Grotesk</p>
              <p className="text-sm text-muted">Corpo de texto e interface</p>
            </div>
            <div className="rounded-2xl border border-bone-100/[0.07] bg-ink p-6 text-bone-50">
              <span className="eyebrow text-vital">Mono</span>
              <p className="mt-2 font-mono text-5xl font-bold text-vital">Aa</p>
              <p className="mt-3 font-display text-lg font-bold text-bone-50">JetBrains Mono</p>
              <p className="text-sm text-bone-400">Dados científicos (assinatura)</p>
            </div>
          </div>

          <div className="mt-6 flex flex-col divide-y divide-bone-100/[0.07] rounded-2xl border border-bone-100/[0.07] bg-ink-800 px-6">
            {typeScale.map((t) => (
              <div
                key={t.label}
                className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span className="w-32 shrink-0 spec-readout text-muted">{t.label}</span>
                <span className={`${t.cls} text-bone-100`}>{t.sample}</span>
              </div>
            ))}
          </div>
        </Block>

        {/* Botões */}
        <Block
          eyebrow="03 · Componentes"
          title="Botões"
          desc="Formato pílula, transições suaves e foco visível para acessibilidade. O verde Vital aciona conversão; o ink ancora ações primárias."
        >
          <div className="rounded-2xl border border-bone-100/[0.07] bg-ink-800 p-6 lg:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary">Primário</Button>
              <Button variant="vital">Vital</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Button variant="primary" size="sm">
                Pequeno
              </Button>
              <Button variant="primary" size="md">
                Médio
              </Button>
              <Button variant="primary" size="lg">
                Grande <ArrowRight size={18} />
              </Button>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Button variant="vital" size="lg">
                <BoltIcon size={18} /> Com ícone
              </Button>
              <Button variant="primary" disabled>
                Desabilitado
              </Button>
            </div>
          </div>
        </Block>

        {/* Badges & Tags */}
        <Block
          eyebrow="04 · Componentes"
          title="Selos, tags & avaliações"
          desc="Comunicam status, filtros e confiança de forma compacta e consistente."
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-bone-100/[0.07] bg-ink-800 p-6">
              <span className="eyebrow">Badges</span>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge tone="ink">Lab-tested</Badge>
                <Badge tone="vital">Mais vendido</Badge>
                <Badge tone="sale">−20%</Badge>
                <Badge tone="success">Em estoque</Badge>
                <Badge tone="bone">Vegano</Badge>
                <Badge tone="outline">Premium</Badge>
              </div>

              <span className="eyebrow mt-6 block">Tags (filtros)</span>
              <div className="mt-3 flex flex-wrap gap-2">
                {['Chocolate', 'Baunilha', 'Morango', 'Neutro'].map((f) => (
                  <Tag key={f} active={tagActive === f} onClick={() => setTagActive(f)}>
                    {f}
                  </Tag>
                ))}
              </div>

              <span className="eyebrow mt-6 block">Line pills</span>
              <div className="mt-3 flex flex-wrap gap-4">
                {categories.slice(0, 4).map((c) => (
                  <LinePill key={c.key} accent={c.accent} label={c.label} />
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-bone-100/[0.07] bg-ink-800 p-6">
              <span className="eyebrow">Avaliações</span>
              <div className="mt-4 flex flex-col gap-4">
                <Rating value={4.9} count={2841} size={18} />
                <Rating value={4.5} count={612} size={18} />
                <Rating value={3.7} count={88} size={18} />
              </div>

              <span className="eyebrow mt-8 block">Spec readout (assinatura)</span>
              <div className="mt-3 rounded-xl border border-bone-100/10 bg-ink p-4 text-bone-50">
                <dl className="flex flex-col gap-2.5">
                  {[
                    ['Pureza', '99,9%'],
                    ['Proteína / dose', '24 g'],
                    ['Metais pesados', 'Indetectável'],
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-center gap-3">
                      <dt className="spec-readout shrink-0 text-bone-400">{k}</dt>
                      <span className="dotted-rule h-px flex-1 text-bone-50/25" />
                      <dd className="spec-readout flex shrink-0 items-center gap-1.5 font-semibold text-bone-50">
                        <CheckIcon size={12} className="text-vital" />
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </Block>

        {/* ProductShot */}
        <Block
          eyebrow="05 · Assinatura"
          title="Embalagens em SVG"
          desc="Cada produto é renderizado 100% em SVG, colorido pela linha. Sem imagens externas — garante coesão total, carregamento instantâneo e nitidez em qualquer tela."
        >
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {sampleProducts.map((p) => (
              <div
                key={p.id}
                className="flex flex-col items-center rounded-2xl border border-bone-100/[0.07] bg-ink-800 p-4"
              >
                <ProductShot product={p} className="h-44 w-full" />
                <p className="mt-2 spec-readout text-muted">{p.shape.toUpperCase()}</p>
                <p className="text-center text-sm font-semibold text-bone-100">{p.name}</p>
              </div>
            ))}
          </div>
        </Block>

        {/* Princípios */}
        <Block
          eyebrow="06 · Princípios"
          title="O que guia o design"
          desc=""
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: FlaskIcon,
                title: 'Científico',
                text: 'Dados visíveis. A informação técnica é tratada como elemento de design.',
              },
              {
                icon: ShieldIcon,
                title: 'Confiável',
                text: 'Hierarquia clara, contraste forte e foco visível em tudo.',
              },
              {
                icon: BoltIcon,
                title: 'Energético',
                text: 'O Vital Lime aparece em momentos-chave para guiar a ação.',
              },
              {
                icon: LeafIcon,
                title: 'Acolhedor',
                text: 'Neutros quentes e cantos generosos deixam a experiência leve.',
              },
            ].map((p) => {
              const Icon = p.icon
              return (
                <div
                  key={p.title}
                  className="rounded-2xl border border-bone-100/[0.07] bg-ink-800 p-6"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-vital">
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-bone-100">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.text}</p>
                </div>
              )
            })}
          </div>
        </Block>
      </div>
    </div>
  )
}

function Block({ eyebrow, title, desc, children }) {
  return (
    <motion.section
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
    >
      <Reveal className="mb-8 max-w-2xl">
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="mt-2 font-display text-display-md text-bone-100">{title}</h2>
        {desc && <p className="mt-3 leading-relaxed text-muted">{desc}</p>}
      </Reveal>
      <motion.div variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } } }}>
        {children}
      </motion.div>
    </motion.section>
  )
}

function Swatch({ name, hex, note, dark }) {
  return (
    <div className="overflow-hidden rounded-xl border border-bone-100/[0.07] bg-ink-800">
      <div
        className="flex h-20 items-end p-3"
        style={{ background: hex }}
      >
        <span
          className={`spec-readout font-semibold ${dark ? 'text-bone-50' : 'text-ink-900'}`}
        >
          {hex}
        </span>
      </div>
      <div className="p-3">
        <p className="text-sm font-semibold text-bone-100">{name}</p>
        <p className="text-xs text-muted">{note}</p>
      </div>
    </div>
  )
}
