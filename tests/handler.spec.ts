import { ConsultaService } from "../service/consulta.service.js";

jest.mock("../service/consulta.service.js");

const mockConsultarStatus = jest.fn();
const mockServiceInstance = {
  consultarStatus: mockConsultarStatus,
} as unknown as jest.Mocked<ConsultaService>;

(ConsultaService as jest.Mock).mockImplementation(() => mockServiceInstance);

import { handler } from "../handler.js";

describe("Lambda handler", () => {
  beforeEach(() => {
    mockConsultarStatus.mockClear();
  });

  it("deve retornar 400 se o pedidoId não for informado", async () => {
    const result = await handler({ pathParameters: null } as any);
    expect(result.statusCode).toBe(400);
  });

  it("deve chamar o service e retornar o resultado", async () => {
    const mockResponse = { statusCode: 200, body: '{"ok":true}' };
    mockConsultarStatus.mockResolvedValueOnce(mockResponse as any);

    const result = await handler({ pathParameters: { pedidoId: "abc" } } as any);
    expect(result).toEqual(mockResponse);
    expect(mockConsultarStatus).toHaveBeenCalledWith("abc");
  });

  it("deve retornar 500 se o service lançar erro", async () => {
    mockConsultarStatus.mockRejectedValueOnce(new Error("Falha inesperada"));

    const result = await handler({ pathParameters: { pedidoId: "abc" } } as any);
    expect(result.statusCode).toBe(500);
  });
});