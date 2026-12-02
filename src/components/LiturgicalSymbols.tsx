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
  | 'alpha-omega';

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
  }
};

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
