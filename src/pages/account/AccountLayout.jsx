import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAccount } from "@/context/AccountContext";
import { tierProgress, formatMonthYear } from "@/data/account";
import { cn } from "@/lib/utils";
import { fadeUpItem, EASE } from "@/lib/motion";
import {
  GaugeIcon,
  PackageIcon,
  RepeatIcon,
  HeartIcon,
  MapPinIcon,
  CreditCardIcon,
  UserIcon,
  LogOutIcon,
  BadgeCheckIcon,
} from "@/components/icons";

const nav = [
  { to: "/conta", label: "Visão geral", icon: GaugeIcon, end: true },
  { to: "/conta/pedidos", label: "Pedidos", icon: PackageIcon },
  { to: "/conta/assinaturas", label: "Assinaturas", icon: RepeatIcon },
  { to: "/conta/favoritos", label: "Favoritos", icon: HeartIcon },
  { to: "/conta/enderecos", label: "Endereços", icon: MapPinIcon },
  { to: "/conta/pagamento", label: "Pagamento", icon: CreditCardIcon },
  { to: "/conta/perfil", label: "Perfil", icon: UserIcon },
];

export default function AccountLayout() {
  const { user, points } = useAccount();
  const navigate = useNavigate();
  const location = useLocation();
  const tier = tierProgress(points);

  const initials =
    `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`.toUpperCase();

  return (
    <div className="bg-ink-900">
      {/* Cabeçalho de identidade */}
      <header className="relative overflow-hidden border-b border-bone-100/[0.07] bg-ink">
        <div
          className="pointer-events-none absolute -right-28 -top-32 h-96 w-96 rounded-full opacity-20 blur-3xl"
          style={{
            background: "radial-gradient(circle, #C21A18, transparent 70%)",
          }}
        />
        <div className="container-dux relative flex flex-col gap-5 py-10 sm:flex-row sm:items-center sm:justify-between lg:py-12">
          <div className="flex items-center gap-4">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-bone-100/10 bg-ink-800 font-display text-2xl font-extrabold text-bone-50">
              {initials}
            </span>
            <div>
              <span className="eyebrow text-vital">Minha conta</span>
              <h1 className="mt-1 font-display text-display-md text-bone-50">
                Olá, {user.firstName}
              </h1>
              <p className="mt-0.5 text-sm text-muted">
                Membro DUX desde {formatMonthYear(user.memberSince)}
              </p>
            </div>
          </div>

          {/* Selo de tier (DUX Pontos) */}
          <div className="flex items-center gap-3 rounded-2xl border border-bone-100/10 bg-ink-800/80 px-4 py-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-vital/15 text-vital-300">
              <BadgeCheckIcon size={22} />
            </span>
            <div className="leading-tight">
              <p className="font-mono text-[0.7rem] uppercase tracking-wider text-muted">
                Nível {tier.current.label}
              </p>
              <p className="font-display text-lg font-bold text-bone-50">
                {points.toLocaleString("pt-BR")}{" "}
                <span className="text-sm font-medium text-muted">pts</span>
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="container-dux grid gap-8 py-9 lg:grid-cols-[16rem_1fr] lg:py-12">
        {/* Navegação lateral (desktop) */}
        <aside className="hidden lg:block">
          <nav className="sticky top-28 flex flex-col gap-1">
            {nav.map((item) => (
              <SideLink key={item.to} {...item} />
            ))}
            <button
              type="button"
              onClick={() => navigate("/")}
              className="mt-2 flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-bone-100/[0.04] hover:text-bone-100"
            >
              <LogOutIcon size={19} />
              Sair
            </button>
          </nav>
        </aside>

        {/* Tabs horizontais (mobile) */}
        <div className="-mx-4 px-4 lg:hidden">
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            {nav.map((item) => (
              <TabLink key={item.to} {...item} />
            ))}
          </div>
        </div>

        {/* Conteúdo — a key por rota reproduz a transição de entrada a cada aba.
            Sem AnimatePresence externo: as sub-páginas (Endereços, Pagamento…)
            têm seu próprio AnimatePresence e não podem ficar aninhadas em um
            mode="wait" externo (gera deadlock e conteúdo em branco). */}
        <div className="min-w-0">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <Outlet />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function SideLink({ to, label, icon: Icon, end }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        cn(
          "group relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
          isActive
            ? "bg-bone-100/[0.06] text-bone-50"
            : "text-muted hover:bg-bone-100/[0.03] hover:text-bone-100",
        )
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-vital" />
          )}
          <Icon size={19} className={isActive ? "text-bone-100" : ""} />
          {label}
        </>
      )}
    </NavLink>
  );
}

function TabLink({ to, label, icon: Icon, end }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        cn(
          "inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition-all",
          isActive
            ? "border-bone-100/20 bg-ink text-bone-50"
            : "border-bone-100/15 text-muted hover:border-bone-100/40 hover:text-bone-100",
        )
      }
    >
      <Icon size={16} />
      {label}
    </NavLink>
  );
}
