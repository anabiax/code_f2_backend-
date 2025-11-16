import { Pagamento } from '../Entidades/Pagamento';

/**
 * @interface IPagamentoRepository
 * Define o contrato para as operacoes de persistencia e busca da entidade
 */
export interface IPagamentoRepository {
    criar(dados: Pagamento);
}