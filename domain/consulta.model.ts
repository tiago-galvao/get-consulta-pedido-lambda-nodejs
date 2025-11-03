export interface ConsultaItem {
  PedidoId: string;
  Status: "EM_ANALISE" | "SUCESSO" | "ERRO";
  RequestPayload?: Record<string, any>;
  ResponsePayload?: Record<string, any>;
  ErrorMessage?: string;
  CreatedAt?: string;
  UpdatedAt?: string;
}