import { Assinatura } from "../Entidades/Assinatura";

export interface IAssinaturaRepository {
    /**
     * busca uma assinatura especifica pelo codAss
     * * @param codigo o codigo da assinatura a ser buscada.
     * @returns a entidade assinatura ou undefined/null se nao encontrada
     */
    buscarPorCodigo(codigo: number): Promise<Assinatura | undefined>;
}