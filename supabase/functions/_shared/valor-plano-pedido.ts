interface PedidoValorPlano {
  tipo_pedido?: string | null;
  valor_mensalidade_original?: number | null;
  acrescimo_mensalidade_tipo?: string | null;
  acrescimo_mensalidade_valor?: number | null;
  modulos_adicionais?: unknown;
}

// O original inclui adicionais; o acréscimo é aplicado sobre esse total.
// Descontos continuam sendo apresentados separadamente pelos consumidores.
export function valorBasePlanoPedido(pedido: PedidoValorPlano | null | undefined, precoTabela: number): number {
  // Upgrades armazenam a diferença entre planos, não o preço do novo plano.
  if (!pedido || pedido.valor_mensalidade_original == null || pedido.tipo_pedido === "Upgrade" || pedido.tipo_pedido === "Aditivo" || pedido.tipo_pedido === "Módulo Adicional" || pedido.tipo_pedido === "OA") return precoTabela;
  const original = Number(pedido.valor_mensalidade_original);
  const itens = typeof pedido.modulos_adicionais === "string"
    ? JSON.parse(pedido.modulos_adicionais)
    : pedido.modulos_adicionais;
  const adicionais = Array.isArray(itens)
    ? itens.reduce((total, item) => total + Number(item.valor_mensalidade_modulo || 0) * Number(item.quantidade ?? 1), 0)
    : 0;
  const valorAcrescimo = Number(pedido.acrescimo_mensalidade_valor ?? 0);
  const acrescimo = pedido.acrescimo_mensalidade_tipo === "%"
    ? original * valorAcrescimo / 100
    : valorAcrescimo;
  return Math.round((original - adicionais + acrescimo) * 100) / 100;
}