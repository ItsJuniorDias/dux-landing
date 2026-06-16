/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // "bone" = escala de TEXTO/FOREGROUND claro (sobre o fundo blackout)
        bone: {
          50: '#FCFBF9', // branco mais brilhante — títulos/ênfase
          100: '#ECEAE6', // texto primário (corpo)
          200: '#C9C6C4', // texto secundário forte
          300: '#A4A09E', // texto terciário
          400: '#8B8784', // texto esmaecido
        },
        // "ink" = escala de SUPERFÍCIES escuras (blackout, extraído do produto)
        ink: {
          DEFAULT: '#100F0F', // seções (footer, barra, spec cards)
          950: '#070707',
          900: '#0B0B0B', // fundo da página (blackout)
          800: '#181616', // cartões
          700: '#221F1F', // chips / elevado / hover
          600: '#322E2E', // trilhas / bordas fortes
          500: '#4D4C4C', // grafite
        },
        // Texto secundário — cinza da marca, clareado para o dark
        muted: {
          DEFAULT: '#928D8B',
          600: '#928D8B',
          500: '#A8A4A2',
          400: '#BEBAB8',
        },
        // "vital" = ACENTO VERMELHO DUX (extraído dos selos do produto)
        vital: {
          DEFAULT: '#C21A18',
          300: '#E2554F',
          400: '#D62D28',
          500: '#C21A18',
          600: '#A61613', // vermelho exato dos selos
          700: '#8E0C15',
          800: '#6E0A10',
        },
        // Gradiente "chama" — assinatura (raio laranja→vermelho do rótulo)
        flame: {
          amber: '#D27B3D',
          orange: '#CF6236',
          redorange: '#BE3918',
          red: '#A71013',
        },
        // Funcionais (ajustados para legibilidade no dark)
        sale: {
          DEFAULT: '#E2552F',
          bg: '#2A1813',
          600: '#C73D1E',
        },
        success: {
          DEFAULT: '#34C27D',
          bg: '#10231A',
        },
        star: '#F2B33D',
        // Acentos por linha de produto (usados em dots/tiles de categoria)
        line: {
          protein: '#1F3D2B',
          creatine: '#2E7DA8',
          omega: '#E0A43B',
          collagen: '#D96A8B',
          vitamin: '#E8763C',
          preworkout: '#9AB832',
          wellness: '#6B8E7A',
        },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"Hanken Grotesk"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        // Escala display com leading apertado
        'display-2xl': ['clamp(3rem, 7vw, 5.25rem)', { lineHeight: '0.95', letterSpacing: '-0.03em', fontWeight: '800' }],
        'display-xl': ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '0.98', letterSpacing: '-0.025em', fontWeight: '800' }],
        'display-lg': ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.02', letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-md': ['clamp(1.5rem, 2.5vw, 2.125rem)', { lineHeight: '1.05', letterSpacing: '-0.015em', fontWeight: '700' }],
      },
      borderRadius: {
        sm: '0.375rem',
        DEFAULT: '0.625rem',
        md: '0.75rem',
        lg: '1rem',
        xl: '1.375rem',
        '2xl': '1.75rem',
        '3xl': '2.25rem',
      },
      boxShadow: {
        // Sombras profundas (preto) para profundidade no tema blackout
        soft: '0 1px 2px rgba(0, 0, 0, 0.4), 0 2px 8px rgba(0, 0, 0, 0.3)',
        card: '0 1px 3px rgba(0, 0, 0, 0.45), 0 8px 24px -8px rgba(0, 0, 0, 0.55)',
        lifted: '0 18px 50px -12px rgba(0, 0, 0, 0.7)',
        pop: '0 2px 0 0 rgba(0, 0, 0, 0.6)',
        'pop-vital': '0 2px 0 0 #6E0A10',
      },
      maxWidth: {
        container: '80rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'slide-in-right': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-in': 'fade-in 0.4s ease both',
        'scale-in': 'scale-in 0.25s cubic-bezier(0.16, 1, 0.3, 1) both',
        'slide-in-right': 'slide-in-right 0.3s cubic-bezier(0.16, 1, 0.3, 1) both',
        marquee: 'marquee 32s linear infinite',
        'spin-slow': 'spin-slow 22s linear infinite',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
