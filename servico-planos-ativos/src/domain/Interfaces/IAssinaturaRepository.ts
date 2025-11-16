import { Assinatura } from "../Entidades/Assinatura";

export interface IAssinaturaRepository {
    /**
     * Busca uma Assinatura específica pelo seu codigo (codAss).
     * * @param codigo O codigo da assinatura a ser buscada.
     * @returns a entidade Assinatura (incluindo fimFidelidade) ou undefined/null se nao encontrada.
     */
    buscarPorCodigo(codigo: number): Promise<Assinatura | undefined>;
}