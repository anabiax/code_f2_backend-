import { Pagamento } from "../Entidades/Pagamento";

export interface IPagamentoRepository {
/**
     * Cria um novo registro de Pagamento na base de dados do ServicoFaturamento.
     * @param dados Dados do pagamento a ser registrado, excluindo o código auto-incrementável.
     * @returns O código (ID) do novo registro criado.
     */
    criar(dados: Omit<Pagamento, 'codigo'>): Promise<number>;
}