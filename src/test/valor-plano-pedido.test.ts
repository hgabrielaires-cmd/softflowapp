import { describe, expect, it } from "vitest";
import { valorBasePlanoPedido } from "../../supabase/functions/_shared/valor-plano-pedido";

describe("Valor do plano contratado", () => {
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