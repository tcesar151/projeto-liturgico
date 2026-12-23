import React from 'react';
import { LiturgicalDayInfo } from '../lib/liturgicalCalendar';
import { Office, SeasonId } from '../data/types';

export type LiturgicalSymbolId =
  | 'triqueta'
  | 'cruz-celta'
  | 'chi-rho'
  | 'agnus-dei'
  | 'velas'
  | 'ramos-oliveira'
  | 'coroa-espinhos'
  | 'tumulo-vazio'
  | 'pomba-espirito'
  | 'sarca-ardente'
  | 'biblia-aberta'
  | 'alpha-omega'
  | 'cruz-huguenote'
  | 'calice-pao'
  | 'harpa-salterio'
  | 'ancora'
  | 'cinco-solas'
  | 'rosa-lutero';

export interface LiturgicalSymbolMeta {
  id: LiturgicalSymbolId;
  name: string;
  usage: string;
}

export const LITURGICAL_SYMBOLS_META: LiturgicalSymbolMeta[] = [
  { id: 'triqueta', name: 'Triqueta', usage: 'Tempo Comum, Santa Trindade e Invocações Trinitárias' },
  { id: 'cruz-celta', name: 'Cruz Celta', usage: 'Cabeçalhos litúrgicos gerais e tradição reformada' },
  { id: 'chi-rho', name: 'Chi Rho (☧)', usage: 'Epifania, Natal e centralidade de Cristo' },
  { id: 'agnus-dei', name: 'Agnus Dei (Cordeiro)', usage: 'Páscoa e Celebração da Santa Ceia' },
  { id: 'velas', name: 'Velas', usage: 'Advento e Ofícios Noturnos / Completas' },
  { id: 'ramos-oliveira', name: 'Ramos de Oliveira', usage: 'Domingo de Ramos, Paz e Conciliação' },
  { id: 'coroa-espinhos', name: 'Coroa de Espinhos', usage: 'Quaresma e Semana Santa' },
  { id: 'tumulo-vazio', name: 'Túmulo Vazio', usage: 'Domingo de Páscoa e Manhã da Ressurreição' },
  { id: 'pomba-espirito', name: 'Pomba do Espírito Santo', usage: 'Pentecostes, Oração por Iluminação e Batismo' },
  { id: 'sarca-ardente', name: 'Sarça Ardente', usage: 'Presença de Deus, Leitura da Lei e Decálogo' },
  { id: 'biblia-aberta', name: 'Bíblia Aberta', usage: 'Leituras Bíblicas, Pregação e Lectio Divina' },
  { id: 'alpha-omega', name: 'Alpha e Ômega (Α e Ω)', usage: 'Cristo Rei (Próprio 29) e Doxologias Finais' },
  { id: 'cruz-huguenote', name: 'Cruz Huguenote', usage: 'Identidade reformada, acolhida e perseverança' },
  { id: 'calice-pao', name: 'Cálice e Pão', usage: 'Santa Ceia e resposta de comunhão' },
  { id: 'harpa-salterio', name: 'Harpa do Saltério', usage: 'Salmos cantados e salmodia' },
  { id: 'ancora', name: 'Âncora', usage: 'Esperança firme (Hb 6.19) e dúvidas respondidas' },
  { id: 'cinco-solas', name: 'Selo das Cinco Solas', usage: 'Confissões e herança da Reforma' },
  { id: 'rosa-lutero', name: 'Rosa de Lutero', usage: 'Reflexão diária e herança da Reforma' },
];

export const TriquetaIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M16 4.5C12.2 9.5 11.4 16 16 21.5C20.6 16 19.8 9.5 16 4.5Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M6.2 22.8C12 23.2 17.8 20.6 20.8 14.5C14.6 13.8 9 16.8 6.2 22.8Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M25.8 22.8C23 16.8 17.4 13.8 11.2 14.5C14.2 20.6 20 23.2 25.8 22.8Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <circle cx="16" cy="17.5" r="9.2" stroke="currentColor" strokeWidth="1.2" opacity="0.32" />
  </svg>
);

export const CruzCeltaIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <circle cx="16" cy="12" r="5.5" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
    <path
      d="M16 3.5V28.5M7.5 12H24.5M14 28.5H18"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  </svg>
);

export const ChiRhoIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M16 4V28M16 4.5H20C22.4 4.5 24 6.2 24 8.5C24 10.8 22.4 12.5 20 12.5H16"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8.5 11.5L23.5 25.5M23.5 11.5L8.5 25.5"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
    />
  </svg>
);

export const AgnusDeiIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    {/* Victory Cross & Banner */}
    <path
      d="M15 4V16M12.5 7H17.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M15 8.5H24L22.2 11.2L24 14H15"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    {/* Lamb silhouette */}
    <path
      d="M9.5 19.5C9.5 17.5 11.2 16 13.4 16H19.5C21.7 16 23.2 17.6 23.2 19.8C23.2 21.8 21.8 23.3 19.8 23.3H12.5C10.8 23.3 9.5 21.8 9.5 19.5Z"
      stroke="currentColor"
      strokeWidth="1.55"
    />
    <path
      d="M9.5 19L7 17.5C6.4 18.6 6.8 20.2 8 20.7L9.8 21M12.5 23.3V27.5M19.8 23.3V27.5"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const VelasIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    {/* Center tall candle */}
    <path
      d="M16 4.5C17.4 6.5 17.6 8.2 16 9.5C14.4 8.2 14.6 6.5 16 4.5Z"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinejoin="round"
    />
    <rect x="13.5" y="12" width="5" height="14.5" rx="1" stroke="currentColor" strokeWidth="1.55" />
    {/* Side candles */}
    <path
      d="M8 9.5C9 11 9.1 12.2 8 13C6.9 12.2 7 11 8 9.5Z"
      stroke="currentColor"
      strokeWidth="1.3"
      opacity="0.7"
    />
    <rect x="6" y="15.5" width="4" height="11" rx="0.8" stroke="currentColor" strokeWidth="1.4" opacity="0.7" />
    <path
      d="M24 9.5C25 11 25.1 12.2 24 13C22.9 12.2 23 11 24 9.5Z"
      stroke="currentColor"
      strokeWidth="1.3"
      opacity="0.7"
    />
    <rect x="22" y="15.5" width="4" height="11" rx="0.8" stroke="currentColor" strokeWidth="1.4" opacity="0.7" />
    <path d="M4.5 26.5H27.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const RamosOliveiraIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path d="M7 26.5C11 20.5 17 13.5 25 6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <path
      d="M16.5 15.5C13.5 14.8 11.5 12.5 12 9.5C15 9.8 17 12.2 16.5 15.5Z"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinejoin="round"
    />
    <path
      d="M20.5 11.2C18 10.6 16.5 8.5 17 6C19.5 6.2 21 8.4 20.5 11.2Z"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinejoin="round"
    />
    <path
      d="M13.5 19C16.8 18.8 19.2 20.6 19.5 23.5C16.2 23.8 14 22 13.5 19Z"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinejoin="round"
    />
    <path
      d="M18.2 14.2C21.4 14 23.8 15.5 24 18.2C21 18.5 18.6 17 18.2 14.2Z"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinejoin="round"
    />
  </svg>
);

export const CoroaEspinhosIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <ellipse cx="16" cy="16" rx="10" ry="7.2" stroke="currentColor" strokeWidth="1.65" />
    <ellipse cx="16" cy="16" rx="8.6" ry="5.8" stroke="currentColor" strokeWidth="1.2" opacity="0.55" strokeDasharray="3 2.5" />
    {/* Minimalist radial thorns */}
    <path
      d="M16 8.8L17.5 5.2M22.5 11L26 8.5M25.5 16L29 17.5M21.5 21.8L24.5 25M14.5 23.2L13 26.8M8.5 20.8L5 23M6.5 15L3 13.5M10.2 10.2L7.5 6.8"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
    />
  </svg>
);

export const TumuloVazioIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    {/* Sunrise rays */}
    <path d="M16 4V6.8M9.5 6.8L11.2 8.8M22.5 6.8L20.8 8.8" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" opacity="0.6" />
    {/* Tomb hill & empty arch */}
    <path
      d="M4.5 25.5H27.5M7 25.5V16.5C7 11.5 11 8.5 16 8.5C21 8.5 25 11.5 25 16.5V25.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M11.5 25.5V18C11.5 15.2 13.5 13.5 16 13.5C18.5 13.5 20.5 15.2 20.5 18V25.5"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    {/* Rolled-away stone */}
    <circle cx="24" cy="22.5" r="3.5" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export const PombaEspiritoIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path d="M16 4V7.5M10 6.5L12 9M22 6.5L20 9" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" opacity="0.55" />
    {/* Descending dove */}
    <path
      d="M16 25.5C16 25.5 18.5 20.5 25.5 18C22 14.5 18.5 15.5 16 18.5C13.5 15.5 10 14.5 6.5 18C13.5 20.5 16 25.5 16 25.5Z"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinejoin="round"
    />
    <path
      d="M16 18.5V12.5C16 11 17 10 18.2 10.5L19.5 11"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const SarcaArdenteIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    {/* Classic burning bush flame halo */}
    <path
      d="M16 4.5C17.8 7 18.5 9.2 17 11.2C19.2 9.5 22 10.2 21.8 13C24 12.6 25.8 14.5 24.4 17C26 18.5 25 21 22.8 21.5H9.2C7 21 6 18.5 7.6 17C6.2 14.5 8 12.6 10.2 13C10 10.2 12.8 9.5 15 11.2C13.5 9.2 14.2 7 16 4.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    {/* Renovação PR1 — chama interna dourada, destaque da sarça */}
    <path
      d="M16 8.5c1.2 1.7 1.6 3.2.7 4.6 1.4-.9 3-.3 3 1.3 1.3.2 1.9 1.5 1.1 2.6H10.6c-.8-1.1-.2-2.4 1.1-2.6 0-1.6 1.6-2.2 3-1.3-.9-1.4-.5-2.9 1.3-4.6Z"
      stroke="#C9A227"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    {/* Bush trunk and branches inside flame */}
    <path
      d="M16 27.5V14M16 21.5L11.5 17M16 19.5L20.5 15.5M12.5 27.5H19.5"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
    />
  </svg>
);

export const BibliaAbertaIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M5 23.5C9.2 21.8 13 22.2 16 24.5C19 22.2 22.8 21.8 27 23.5V8.5C22.8 6.8 19 7.2 16 9.5C13 7.2 9.2 6.8 5 8.5V23.5Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path d="M16 9.5V24.5" stroke="currentColor" strokeWidth="1.5" />
    <path
      d="M8.5 12.5H12.8M8.5 16H12.8M19.2 12.5H23.5M19.2 16H23.5"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      opacity="0.65"
    />
  </svg>
);

export const AlphaOmegaIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    {/* Alpha */}
    <path
      d="M5.5 22.5L10.2 9.5L14.8 22.5M7 18.2H13.3"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Omega */}
    <path
      d="M17.5 22.5H20C18.5 20.8 17.8 18.8 17.8 16.5C17.8 13 20 10 23 10C26 10 28.2 13 28.2 16.5C28.2 18.8 27.5 20.8 26 22.5H28.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);


// Renovação PR1 — símbolos reformados em traço único (monoline),
// no mesmo espírito dos ícones acima: viewBox 32, currentColor.
const monoline = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.55,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export const CruzHuguenoteIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true" {...monoline}>
    {/* Cruz de Malta huguenote simplificada, com a pomba abaixo */}
    <path d="M13.5 3.5h5l-1.6 7.1 7.1-1.6v5l-7.1-1.6 1.6 7.1h-5l1.6-7.1-7.1 1.6v-5l7.1 1.6Z" />
    <circle cx="16" cy="11.5" r="1.6" />
    <path d="M16 22.5c-2.4.2-4 1.6-4.4 3.6 1.5-.5 2.6-.3 3.4.4-.3 1 0 1.9.9 2.5.9-.6 1.2-1.5.9-2.5.8-.7 1.9-.9 3.4-.4-.4-2-2-3.4-4.2-3.6Z" />
  </svg>
);

export const CalicePaoIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true" {...monoline}>
    <ellipse cx="16" cy="6" rx="6.5" ry="3" />
    <path d="M13 5.2l2 1.6M17 5.2l2 1.6" opacity="0.65" />
    <path d="M7 12.5h18c0 5-3.8 8.5-9 8.5s-9-3.5-9-8.5Z" />
    <path d="M16 21v4.5M10.5 28.5h11M13.5 25.5h5l1.2 3h-7.4Z" />
  </svg>
);

export const HarpaSalterioIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true" {...monoline}>
    <path d="M9 28V5.5C9 4.7 9.7 4 10.5 4h3c6 0 10 3.8 10 9 0 6.5-5.5 10-11 12.5L9 28Z" />
    <path d="M13.5 7v16.5M17.5 7.8v13M21 9.8v8.5" opacity="0.65" />
    <path d="M6.5 28h5" />
  </svg>
);

export const AncoraIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true" {...monoline}>
    <circle cx="16" cy="6" r="2.8" />
    <path d="M16 8.8V27M9.5 13h13" />
    <path d="M5.5 19.5c.8 5 5 8 10.5 8s9.7-3 10.5-8M5.5 19.5 4 23M5.5 19.5 9 20.5M26.5 19.5 28 23M26.5 19.5 23 20.5" />
  </svg>
);

export const CincoSolasIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true" {...monoline}>
    <circle cx="16" cy="16" r="12.5" />
    <circle cx="16" cy="16" r="9.5" opacity="0.5" />
    <path d="M16 10.5v11M11.5 14.5h9" />
    <circle cx="16" cy="6" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="25.5" cy="12.9" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="21.9" cy="24.1" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="10.1" cy="24.1" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="6.5" cy="12.9" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const RosaLuteroIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true" {...monoline}>
    <circle cx="16" cy="16" r="12.5" opacity="0.55" />
    <path d="M16 7.5c2.8 2 4.2 4.6 4.2 7.7M24.5 16c-2 2.8-4.6 4.2-7.7 4.2M16 24.5c-2.8-2-4.2-4.6-4.2-7.7M7.5 16c2-2.8 4.6-4.2 7.7-4.2" opacity="0.7" />
    <path d="M16 22.5c-3.4-2.6-5-4.7-5-7 0-1.9 1.4-3.2 3-3.2 0.9 0 1.6.4 2 1 .4-.6 1.1-1 2-1 1.6 0 3 1.3 3 3.2 0 2.3-1.6 4.4-5 7Z" />
    <path d="M16 14.8v4.4M14.2 16.4h3.6" />
  </svg>
);

export const LiturgicalSymbolIcon: React.FC<{
  symbol: LiturgicalSymbolId;
  className?: string;
}> = ({ symbol, className = 'w-5 h-5' }) => {
  switch (symbol) {
    case 'triqueta':
      return <TriquetaIcon className={className} />;
    case 'cruz-celta':
      return <CruzCeltaIcon className={className} />;
    case 'chi-rho':
      return <ChiRhoIcon className={className} />;
    case 'agnus-dei':
      return <AgnusDeiIcon className={className} />;
    case 'velas':
      return <VelasIcon className={className} />;
    case 'ramos-oliveira':
      return <RamosOliveiraIcon className={className} />;
    case 'coroa-espinhos':
      return <CoroaEspinhosIcon className={className} />;
    case 'tumulo-vazio':
      return <TumuloVazioIcon className={className} />;
    case 'pomba-espirito':
      return <PombaEspiritoIcon className={className} />;
    case 'sarca-ardente':
      return <SarcaArdenteIcon className={className} />;
    case 'biblia-aberta':
      return <BibliaAbertaIcon className={className} />;
    case 'alpha-omega':
      return <AlphaOmegaIcon className={className} />;
    case 'cruz-huguenote':
      return <CruzHuguenoteIcon className={className} />;
    case 'calice-pao':
      return <CalicePaoIcon className={className} />;
    case 'harpa-salterio':
      return <HarpaSalterioIcon className={className} />;
    case 'ancora':
      return <AncoraIcon className={className} />;
    case 'cinco-solas':
      return <CincoSolasIcon className={className} />;
    case 'rosa-lutero':
      return <RosaLuteroIcon className={className} />;
  }
};

// Renovação PR1 — mini trilha do fluxo do ofício, discreta, para a
// tela inicial (e ofícios longos, se um dia entrar lá).
const TRILHA_OFICIO: { label: string; symbol: LiturgicalSymbolId }[] = [
  { label: 'Acolhida', symbol: 'cruz-huguenote' },
  { label: 'Confissão', symbol: 'sarca-ardente' },
  { label: 'Palavra', symbol: 'biblia-aberta' },
  { label: 'Resposta', symbol: 'calice-pao' },
  { label: 'Envio', symbol: 'pomba-espirito' },
];

export const LiturgicalTrail: React.FC<{ className?: string }> = ({ className = '' }) => (
  <ol
    aria-label="Fluxo do ofício: Acolhida, Confissão, Palavra, Resposta e Envio"
    className={`flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11px] sm:text-xs font-bold text-stone-600 dark:text-[#BDB3A1] ${className}`}
  >
    {TRILHA_OFICIO.map((step, i) => (
      <li key={step.label} className="inline-flex items-center gap-1.5">
        {i > 0 && (
          <span aria-hidden="true" className="text-[#C9A227]">
            ›
          </span>
        )}
        <span className="inline-flex items-center gap-1">
          <span className="text-[#9A7B14] dark:text-[#C9A227]">
            <LiturgicalSymbolIcon symbol={step.symbol} className="w-3.5 h-3.5" />
          </span>
          {step.label}
        </span>
      </li>
    ))}
  </ol>
);

export function getSeasonSymbol(seasonId: SeasonId, seasonalOfficeId?: string): LiturgicalSymbolId {
  if (seasonalOfficeId) {
    if (seasonalOfficeId === 'pascoa-ramos') return 'ramos-oliveira';
    if (
      seasonalOfficeId === 'pascoa-segunda-santa' ||
      seasonalOfficeId === 'pascoa-terca-santa' ||
      seasonalOfficeId === 'pascoa-quarta-santa' ||
      seasonalOfficeId === 'pascoa-quinta-santa' ||
      seasonalOfficeId === 'pascoa-sexta-santa'
    ) {
      return 'coroa-espinhos';
    }
    if (seasonalOfficeId === 'pascoa-ressurreicao' || seasonalOfficeId === 'pascoa-2') {
      return 'tumulo-vazio';
    }
    if (seasonalOfficeId === 'pascoa-pentecostes') return 'pomba-espirito';
    if (seasonalOfficeId === 'pascoa-trindade') return 'triqueta';
    if (seasonalOfficeId === 'pascoa-ascensao') return 'agnus-dei';
    if (seasonalOfficeId === 'comum-proprio-29') return 'alpha-omega';
    if (seasonalOfficeId === 'comum-redencao') return 'cruz-celta';
  }

  switch (seasonId) {
    case 'advento':
      return 'velas';
    case 'natal':
    case 'epifania':
      return 'chi-rho';
    case 'quaresma':
      return 'coroa-espinhos';
    case 'pascoa':
      return 'tumulo-vazio';
    case 'comum':
    default:
      return 'triqueta';
  }
}

export function getOfficeSymbol(office: Office, dayInfo?: LiturgicalDayInfo): LiturgicalSymbolId {
  if (office.group === 'estacao' && office.season) {
    return getSeasonSymbol(office.season, office.id);
  }
  if (
    office.id.includes('noite') ||
    office.id.endsWith('-vespertino')
  ) {
    return 'velas';
  }
  if (office.group === 'familia') {
    return 'triqueta';
  }
  if (dayInfo) {
    return getSeasonSymbol(dayInfo.season, dayInfo.seasonalOfficeId);
  }
  return 'cruz-celta';
}
