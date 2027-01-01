import type { TurnoOficioAnual } from '../data/cicloOficioAnual';

// Fase 4 do Lecionário Reformado Anual — pedido de abertura do ofício
// anual vindo de outra página (Hoje, Mais, calendário). A página de
// Ofícios remonta a cada troca de aba (App.tsx usa key={activeTab}),
// por isso a página de origem regista aqui o turno desejado antes de
// navegar; ao montar, OficiosPage lê e limpa o pedido, no mesmo
// padrão de abrirOficiosTab.
let pendingTurno: TurnoOficioAnual | null = null;

export const pedirOficioAnual = (turno: TurnoOficioAnual) => {
  pendingTurno = turno;
};

export const consumirPedidoOficioAnual = (): TurnoOficioAnual | null => {
  const turno = pendingTurno;
  pendingTurno = null;
  return turno;
};
