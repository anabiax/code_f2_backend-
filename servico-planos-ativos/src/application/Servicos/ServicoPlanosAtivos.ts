import { Injectable, Inject } from '@nestjs/common';
import { PagamentoPlanoDto } from '../DTO/PagamentoPlanoDto';
import { IAssinaturaRepositoryToken } from 'src/domain/Interfaces/assinatura-repository.token';
import type { IAssinaturaRepository } from 'src/domain/Interfaces/IAssinaturaRepository';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';

@Injectable()
export class ServicoPlanosAtivos {
    constructor(
        @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
        @Inject(IAssinaturaRepositoryToken) private readonly assinaturaRepository: IAssinaturaRepository) 
        {}
    
    /**
     * recebe e processa o evento de pagamento de plano disparado pelo microservico servico-faturamento
     * @param dados obj tipado contendo as informacoes do pagamento
     */
    handlePagamentoPlanoServicoPlanosAtivos(dados: PagamentoPlanoDto) {
        const { codAss, valorPago } = dados;
        const chave = `assinatura:${codAss}`;
        const novoStatusAtivo = true; // pagamento efetuado geralmente significa que o plano esta ativo

        // escreve o novo status de ativo no cache
        this.cacheManager.set(chave, novoStatusAtivo);

        console.log(`[EVENTO RECEBIDO]: ${codAss}. Cache atualizado.`);
    }

    /**
     * verifica se uma assinatura de plano esta ativa consultando primeiramente o cache
     * * responde de forma sincrona lendo o estado armazenado em memoria (cache hit)
     * em caso de cache miss, consulta a base de dados principal, calcula o status 
     * e atualiza o cache antes de retornar.
     * * @param codigoAssinatura o codigo da assinatura (codAss) a ser verificado.
     * @returns true se o plano estiver ativo (fimFidelidade >= data atual) ou se estiver no cache; false caso contrario
     */
    async verificarPlanoAtivo(codigoAssinatura: number): Promise<boolean> {
        const chave = `assinatura:${codigoAssinatura}`;
        
        // tenta ler do cache
        const statusCache = await this.cacheManager.get<boolean>(chave); 

        if (statusCache !== undefined) {
            // resposta sincrona do cache
            return statusCache; 
        }
        
        // se nao estiver no cache, consulte o DB   
        const assinatura = await this.assinaturaRepository.buscarPorCodigo(codigoAssinatura);
        
        if (!assinatura) {
            this.cacheManager.set(chave, false); // salva 'false'
            return false;
        }

        const dataFimFidelidade = new Date(assinatura.fimFidelidade);
        const dataAtual = new Date();
        dataAtual.setHours(0, 0, 0, 0);

        const isAtivo = dataFimFidelidade >= dataAtual;
        
        // atualiza cache antes de retornar
        this.cacheManager.set(chave, isAtivo);
        
        return isAtivo;
    }
}