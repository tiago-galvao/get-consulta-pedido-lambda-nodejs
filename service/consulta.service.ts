import { ConsultaItem } from "../domain/consulta.model.js";
import { ConsultaRepository } from "../repository/consulta.repository.js";
import { httpResponse } from "../utils/response.util.js";

export class ConsultaService {
  private repository: ConsultaRepository;

  constructor() {
    this.repository = new ConsultaRepository();
  }

  async consultarStatus(pedidoId: string) {
    const item = await this.repository.getById(pedidoId);

    if (!item) {
      return httpResponse(404, { message: "Pedido não encontrado" });
    }

    switch (item.Status) {
      case "EM_ANALISE":
        return httpResponse(202, {
          status: item.Status,
          message: "Consulta em análise, tente novamente em alguns segundos",
        }, {
          "Retry-After": "3"
        });

      case "SUCESSO":
        return httpResponse(200, {
          status: item.Status,
          responsePayload: item.ResponsePayload || {},
        });

      case "ERRO":
        return httpResponse(500, {
          status: item.Status,
          errorMessage: item.ErrorMessage || "Erro não especificado",
          responsePayload: item.ResponsePayload || {},
        });

      default:
        return httpResponse(500, { message: `Status desconhecido: ${item.Status}` });
    }
  }
}