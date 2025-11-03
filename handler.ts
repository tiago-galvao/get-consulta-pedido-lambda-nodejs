import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { ConsultaService } from "./service/consulta.service.js";

const service = new ConsultaService();

export const handler = async (
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
  console.log("Evento recebido:", JSON.stringify(event));

  const pedidoId = event.pathParameters?.pedidoId;
  if (!pedidoId) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: "pedidoId é obrigatório" }),
    };
  }

  try {
    return await service.consultarStatus(pedidoId);
  } catch (err) {
    console.error("Erro inesperado:", err);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Erro interno do servidor" }),
    };
  }
};