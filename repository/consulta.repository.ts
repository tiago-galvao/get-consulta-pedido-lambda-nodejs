import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, GetCommand } from "@aws-sdk/lib-dynamodb";
import { ConsultaItem } from "../domain/consulta.model.js";

const TABLE_NAME = process.env.TABLE_NAME || "ConsultaPedido";
const REGION = process.env.AWS_REGION || "us-east-1";

const client = new DynamoDBClient({ region: REGION });
const ddb = DynamoDBDocumentClient.from(client);

export class ConsultaRepository {
  async getById(pedidoId: string): Promise<ConsultaItem | null> {
    const result = await ddb.send(
      new GetCommand({
        TableName: TABLE_NAME,
        Key: { PedidoId: pedidoId },
      })
    );
    return result.Item as ConsultaItem || null;
  }
}