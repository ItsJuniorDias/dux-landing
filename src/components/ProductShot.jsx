import { useId } from "react";
import { categoryByKey } from "@/data/products";
import { cn } from "@/lib/utils";

// Visual do produto. Se houver foto real (fundo removido), renderiza a foto
// com "spotlight" e sombra para destacar no fundo escuro. Caso contrário,
// gera a embalagem em SVG (blackout): pote/sachê/frasco/caixa pretos, wordmark
// "DUX" branco, o "raio chama" (gradiente âmbar→vermelho) e um filete da linha.

export default function ProductShot({ product, className = "" }) {
  const uid = useId().replace(/:/g, "");

  // --- Foto real do produto (PNG transparente) ---
  if (product.image) {
    return (
      <div
        className={cn("relative flex items-center justify-center", className)}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(58% 52% at 50% 42%, rgba(255,255,255,0.08), transparent 72%)",
          }}
        />
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="relative z-10 h-full w-full object-contain p-3 drop-shadow-[0_22px_38px_rgba(0,0,0,0.65)]"
        />
      </div>
    );
  }

  const cat = categoryByKey[product.line] || {};
  const accent = cat.accent || "#C21A18";
  const lineLabel = (cat.label || "").toUpperCase();
  const shape = product.shape || "pouch";

  const gBody = `body-${uid}`;
  const gFlame = `flame-${uid}`;
  const gSheen = `sheen-${uid}`;
  const clip = `clip-${uid}`;

  const geo = shapeGeo(shape);

  return (
    <svg
      viewBox="0 0 200 260"
      className={className}
      role="img"
      aria-label={`Embalagem ${product.name}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id={gBody} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#221F1F" />
          <stop offset="55%" stopColor="#141313" />
          <stop offset="100%" stopColor="#080808" />
        </linearGradient>
        <linearGradient id={gFlame} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#D27B3D" />
          <stop offset="38%" stopColor="#CF6236" />
          <stop offset="72%" stopColor="#BE3918" />
          <stop offset="100%" stopColor="#A71013" />
        </linearGradient>
        <linearGradient id={gSheen} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
          <stop offset="20%" stopColor="#ffffff" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={clip}>{geo.silhouette}</clipPath>
      </defs>

      {/* Sombra projetada */}
      <ellipse cx="100" cy="232" rx="60" ry="10" fill="#000000" opacity="0.5" />

      {/* Corpo preto */}
      {geo.body(gBody)}

      {/* Conteúdo recortado pela silhueta: raio "chama" + filete da linha + rótulo */}
      <g clipPath={`url(#${clip})`}>
        {/* Raio / "A" em gradiente chama, no lado esquerdo */}
        <path
          d="M104 26 L70 132 L92 132 L66 236 L150 108 L120 108 L150 26 Z"
          fill={`url(#${gFlame})`}
          opacity="0.92"
          transform="translate(-26 0)"
        />
        {/* Filete fino na cor da linha (diferencia categoria) */}
        <rect
          x="0"
          y="150"
          width="200"
          height="3"
          fill={accent}
          opacity="0.9"
        />

        {/* Sheen sutil */}
        <rect x="0" y="0" width="200" height="260" fill={`url(#${gSheen})`} />

        <Label
          shape={shape}
          lineLabel={lineLabel}
          weight={product.weight}
          accent={accent}
        />
      </g>

      {/* Tampa/selo por cima (preto) */}
      {geo.cap}
    </svg>
  );
}

/* ---------- Geometria por forma (silhueta + corpo + tampa) ---------- */

function shapeGeo(shape) {
  if (shape === "jar") {
    return {
      silhouette: <rect x="50" y="58" width="100" height="170" rx="14" />,
      body: (g) => (
        <rect
          x="50"
          y="58"
          width="100"
          height="170"
          rx="14"
          fill={`url(#${g})`}
        />
      ),
      cap: (
        <g>
          <rect x="52" y="30" width="96" height="28" rx="9" fill="#0C0B0B" />
          <rect
            x="52"
            y="30"
            width="96"
            height="10"
            rx="5"
            fill="#ffffff"
            opacity="0.06"
          />
          <rect
            x="58"
            y="54"
            width="84"
            height="5"
            rx="2.5"
            fill="#000"
            opacity="0.5"
          />
        </g>
      ),
    };
  }
  if (shape === "bottle") {
    return {
      silhouette: <rect x="60" y="58" width="80" height="170" rx="16" />,
      body: (g) => (
        <rect
          x="60"
          y="58"
          width="80"
          height="170"
          rx="16"
          fill={`url(#${g})`}
        />
      ),
      cap: (
        <g>
          <rect x="80" y="30" width="40" height="20" rx="5" fill="#0C0B0B" />
          <rect x="84" y="48" width="32" height="11" rx="3" fill="#0C0B0B" />
        </g>
      ),
    };
  }
  if (shape === "box") {
    return {
      silhouette: <rect x="58" y="50" width="84" height="178" rx="10" />,
      body: (g) => (
        <g>
          <path d="M58 50 L100 38 L142 50 L100 62 Z" fill="#0C0B0B" />
          <rect
            x="58"
            y="50"
            width="84"
            height="178"
            rx="10"
            fill={`url(#${g})`}
          />
        </g>
      ),
      cap: null,
    };
  }
  // pouch (default)
  return {
    silhouette: <rect x="46" y="34" width="108" height="194" rx="16" />,
    body: (g) => (
      <rect
        x="46"
        y="34"
        width="108"
        height="194"
        rx="16"
        fill={`url(#${g})`}
      />
    ),
    cap: (
      <g>
        <rect
          x="46"
          y="34"
          width="108"
          height="13"
          rx="6.5"
          fill="#000"
          opacity="0.55"
        />
        <circle cx="58" cy="40" r="2.2" fill="#ffffff" opacity="0.25" />
        <circle cx="142" cy="40" r="2.2" fill="#ffffff" opacity="0.25" />
      </g>
    ),
  };
}

/* ---------- Rótulo (texto direto sobre o preto, como o produto) ---------- */

function Label({ shape, lineLabel, weight, accent }) {
  const cfg = {
    pouch: { cx: 100, top: 96 },
    jar: { cx: 100, top: 104 },
    bottle: { cx: 100, top: 104 },
    box: { cx: 100, top: 92 },
  }[shape];

  return (
    <g>
      {/* Linha (categoria) em mono */}
      <text
        x={cfg.cx}
        y={cfg.top}
        textAnchor="middle"
        fontFamily="'JetBrains Mono', monospace"
        fontWeight="500"
        fontSize="6"
        letterSpacing="1"
        fill="#BEBAB8"
      >
        {lineLabel.length > 16 ? lineLabel.slice(0, 16) : lineLabel}
      </text>

      {/* Wordmark DUX */}
      <text
        x={cfg.cx}
        y={cfg.top + 22}
        textAnchor="middle"
        fontFamily="'Bricolage Grotesque', sans-serif"
        fontWeight="800"
        fontSize="22"
        letterSpacing="-0.5"
        fill="#FCFBF9"
      >
        DUX
      </text>

      {/* Acento da linha (pequeno traço) */}
      <rect
        x={cfg.cx - 12}
        y={cfg.top + 30}
        width="24"
        height="2.5"
        rx="1.25"
        fill={accent}
      />

      {/* Peso/quantidade */}
      <text
        x={cfg.cx}
        y={cfg.top + 48}
        textAnchor="middle"
        fontFamily="'JetBrains Mono', monospace"
        fontWeight="700"
        fontSize="8"
        fill="#ECEAE6"
      >
        {weight}
      </text>
    </g>
  );
}
