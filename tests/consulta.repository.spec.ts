import { ConsultaRepository } from "../repository/consulta.repository.js";
import { DynamoDBDocumentClient, GetCommand } from "@aws-sdk/lib-dynamodb";

// Mock do DynamoDB Document Client e do GetCommand
jest.mock("@aws-sdk/lib-dynamodb", () => {
  return {
    DynamoDBDocumentClient: {
      from: jest.fn().mockReturnValue({
        send: jest.fn(),
      }),
    },
    GetCommand: jest.fn(),
  };
});

describe("ConsultaRepository", () => {
  let repository: ConsultaRepository;
  let mockSend: jest.Mock;

  beforeEach(() => {
    // Recupera o mock de send() configurado pelo DynamoDBDocumentClient.from
    const mockFrom = jest.mocked(DynamoDBDocumentClient.from);
    const mockClient = mockFrom({} as any);
    mockSend = mockClient.send as jest.Mock;
    repository = new ConsultaRepository();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("deve chamar o DynamoDB com a chave correta", async () => {
    mockSend.mockResolvedValueOnce({ Item: { PedidoId: "123", Status: "SUCESSO" } });

    const result = await repository.getById("123");

    expect(GetCommand).toHaveBeenCalledWith({
      TableName: expect.any(String),
      Key: { PedidoId: "123" },
    });
    expect(result).toEqual({ PedidoId: "123", Status: "SUCESSO" });
  });

  it("deve retornar null se nenhum item for encontrado", async () => {
    mockSend.mockResolvedValueOnce({});

    const result = await repository.getById("999");
    expect(result).toBeNull();
  });

  it("deve lançar erro se o DynamoDB falhar", async () => {
    mockSend.mockRejectedValueOnce(new Error("Erro no DynamoDB"));

    await expect(repository.getById("123")).rejects.toThrow("Erro no DynamoDB");
  });
});