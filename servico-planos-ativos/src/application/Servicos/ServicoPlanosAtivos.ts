import { Injectable, Inject } from '@nestjs/common';
import { PagamentoPlanoDto } from '../DTO/PagamentoPlanoDto';
import { IAssinaturaRepositoryToken } from 'src/domain/Interfaces/assinatura-repository.token';
import type { IAssinaturaRepository } from 'src/domain/Interfaces/IAssinaturaRepository';

@Injectable()
export class ServicoPlanosAtivos {

    constructor(
        @Inject(IAssinaturaRepositoryToken) private readonly assinaturaRepository: IAssinaturaRepository) 
        {}
    
    /**
     * Recebe e processa o evento de pagamento de plano disparado pelo microservico servico-faturamento
     * @param dados obj tipado contendo as informacoes do pagamento
     */
    handlePagamentoPlanoServicoPlanosAtivos(dados: PagamentoPlanoDto) {
        const { dia, mes, ano, codAss, valorPago } = dados; 
        console.log(`[EVENTO RECEBIDO]: ${codAss}, Valor: ${valorPago}`);
        return true;
    }

    /**
     * Verifica se um plano permanece ativo com base na data de fim da fidelidade da assinatura.
     * @param codigoAssinatura O código da assinatura (codAss) a ser verificado.
     * @returns True se o plano estiver ativo (fimFidelidade >= data atual), false caso contrário.
     */
    async verificarPlanoAtivo(codigoAssinatura: number): Promise<boolean> {
        
        // 1. Buscar a ASSINATURA pelo código.
        // Assumindo que o Repositório de Assinatura possui este método:
        const assinatura = await this.assinaturaRepository.buscarPorCodigo(codigoAssinatura);
        
        if (!assinatura) {
            return false;
        }

        // comparar a data de fim da fidelidade
        const dataFimFidelidade = new Date(assinatura.fimFidelidade);
        const dataAtual = new Date();

        dataAtual.setHours(0, 0, 0, 0);

        // o plano e considerado ativo se a data de fim de fidelidade for HOJE ou FUTURA.
        // a entidade assinatura deve ser buscada com base no codAss.
        return dataFimFidelidade >= dataAtual;
    }
}