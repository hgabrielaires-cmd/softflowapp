import { describe, expect, it } from "vitest";
import { valorBasePlanoPedido } from "../../supabase/functions/_shared/valor-plano-pedido";
import { emptyForm } from "../pages/pedidos/constants";
import { applyAcrescimo, buildPedidoPayload, type PedidoComputedValues } from "../pages/pedidos/helpers";

describe("Valor do plano contratado", () => {
  it("novos pedidos preservam o preço negociado desde o salvamento até a base do contrato", () => {
    const mensalidade = applyAcrescimo(459.90, "R$", 41);
    const computed: PedidoComputedValues = {
      valorImplantacaoOriginal: 4500,
      valorImplantacaoFinal: 900,
      valorMensalidadeOriginal: 459.90,
      valorMensalidadeFinal: mensalidade,
      valorTotal: 900 + mensalidade,
      comissaoPercentualLegado: 0,
      comissaoValorTotal: 0,
      comissaoImpPerc: 0,
      comissaoImpValor: 0,
      comissaoMensPerc: 0,
      comissaoMensValor: 0,
      comissaoServPerc: 0,
      comissaoServValor: 0,
    };
    const pedido = buildPedidoPayload({
      ...emptyForm,
      acrescimo_mensalidade_tipo: "R$",
      acrescimo_mensalidade_valor: "41",
      modulos_adicionais: [],
    }, computed, "vendedor-teste", "filial-teste");

    expect(pedido.acrescimo_mensalidade_valor).toBe(41);
    expect(pedido.valor_mensalidade_final).toBe(500.90);
    expect(pedido.valor_total).toBe(1400.90);
    expect(valorBasePlanoPedido(pedido, 459.90)).toBe(500.90);
    expect(valorBasePlanoPedido(pedido, 600)).toBe(500.90);
  });

  it("PED-2026-0276: soma os R$ 41,00 vendidos à base MASTER de R$ 459,90", () => {
    expect(valorBasePlanoPedido({
      valor_mensalidade_original: 459.90,
      acrescimo_mensalidade_tipo: "R$",
      acrescimo_mensalidade_valor: 41,
      modulos_adicionais: [],
    }, 459.90)).toBe(500.90);
  });

  it("não inclui módulos adicionais no valor base nem usa alterações posteriores de tabela", () => {
    expect(valorBasePlanoPedido({
      valor_mensalidade_original: 559.90,
      acrescimo_mensalidade_valor: 41,
      modulos_adicionais: [{ valor_mensalidade_modulo: 50, quantidade: 2 }],
    }, 600)).toBe(500.90);
  });

  it("aplica acréscimo percentual sobre a mensalidade original", () => {
    expect(valorBasePlanoPedido({ valor_mensalidade_original: 500, acrescimo_mensalidade_tipo: "%", acrescimo_mensalidade_valor: 10 }, 500)).toBe(550);
  });

  it("preserva a base sem acréscimo e usa a tabela apenas sem valor original", () => {
    expect(valorBasePlanoPedido({ valor_mensalidade_original: 459.90 }, 600)).toBe(459.90);
    expect(valorBasePlanoPedido(null, 459.90)).toBe(459.90);
  });

  it("não confunde a diferença de preço de upgrade com a base do novo plano", () => {
    expect(valorBasePlanoPedido({ tipo_pedido: "Upgrade", valor_mensalidade_original: 100 }, 459.90)).toBe(459.90);
  });
});