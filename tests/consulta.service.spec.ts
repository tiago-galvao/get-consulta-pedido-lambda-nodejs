import { ConsultaService } from "../service/consulta.service.js";
import { ConsultaRepository } from "../repository/consulta.repository.js";

jest.mock("../repository/consulta.repository.js");

const mockGetById = jest.fn();
const mockRepoInstance = {
  getById: mockGetById,
} as unknown as jest.Mocked<ConsultaRepository>;

(ConsultaRepository as jest.Mock).mockImplementation(() => mockRepoInstance);

describe("ConsultaService", () => {
  let service: ConsultaService;
  let repoInstance: jest.Mocked<ConsultaRepository>;

  beforeEach(() => {
    repoInstance = mockRepoInstance;
    mockGetById.mockClear();
    service = new ConsultaService();
  });

  it("deve retornar 404 quando o pedido não for encontrado", async () => {
    mockGetById.mockResolvedValueOnce(null);

    const result = await service.consultarStatus("123");
    expect(result.statusCode).toBe(404);
    expect(JSON.parse(result.body)).toHaveProperty("message", "Pedido não encontrado");
  });

  it("deve retornar 202 quando o status for EM_ANALISE", async () => {
    mockGetById.mockResolvedValueOnce({
      PedidoId: "123",
      Status: "EM_ANALISE"
    });

    const result = await service.consultarStatus("123");
    expect(result.statusCode).toBe(202);
    expect(JSON.parse(result.body).status).toBe("EM_ANALISE");
  });

  it("deve retornar 200 quando o status for SUCESSO", async () => {
    mockGetById.mockResolvedValueOnce({
      PedidoId: "123",
      Status: "SUCESSO",
      ResponsePayload: { nome: "João" }
    });

    const result = await service.consultarStatus("123");
    expect(result.statusCode).toBe(200);
    expect(JSON.parse(result.body).responsePayload.nome).toBe("João");
  });

  it("deve retornar 500 quando o status for ERRO", async () => {
    mockGetById.mockResolvedValueOnce({
      PedidoId: "123",
      Status: "ERRO",
      ErrorMessage: "Erro no cliente"
    });

    const result = await service.consultarStatus("123");
    expect(result.statusCode).toBe(500);
    expect(JSON.parse(result.body).errorMessage).toBe("Erro no cliente");
  });
});
