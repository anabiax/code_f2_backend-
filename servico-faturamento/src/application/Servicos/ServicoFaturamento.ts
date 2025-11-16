import type { IPagamentoRepository } from '../../domain/Interfaces/IPagamentoRepository';
import { IPagamentoRepositoryToken } from '../../domain/Interfaces/pagamento-repository.token';
import { Injectable, Dependencies, Inject } from '@nestjs/common';
import { RegistrarPagamentoDto } from '../DTO/RegistrarPagamentoDto';
import { PagamentoPlanoServicoGestaoEvento } from '../Eventos/PagamentoPlanoServicoGestaoEvento'; 
import { ClientProxy } from '@nestjs/microservices';
import { Observable } from 'rxjs';

@Injectable()
@Dependencies('UMSERVICO') // ele possibilita a comunicacao com o broker
export class ServicoFaturamento {
    #cliente: ClientProxy;

    constructor(
        cliente,
        @Inject(IPagamentoRepositoryToken) private readonly pagamentoRepository: IPagamentoRepository,
    ) {
        this.#cliente = cliente;
    }

    /**
     * cria um novo registro de pagamento e persiste no banco de dados do ServicoFaturamento.
     */
    async registrarPagamento(dadosEntrada: RegistrarPagamentoDto): Promise<void> {
        
        const { dia, mes, ano, codAss, valorPago } = dadosEntrada;
        const dataPagamento = new Date(ano, mes - 1, dia);

        await this.pagamentoRepository.criar({
            valorPago: valorPago,
            dataPagamento: dataPagamento,
            codAss: codAss,
        });

        // emissao de evento de notificacao para outros servicos
        // this.enviarEventoPagamentoRegistrado(dadosEntrada);
    }

    /*
    evento de notificacao de um pagamento efetuado para o ServicoGestao 
    */
    enviarEventoPagamentoPlanoServicoGestao(
        dia: number,
        mes: number,
        ano: number,
        codAss: number,
        valorPago: number
    ): Observable<any> {
        
        const pattern = 'PagamentoPlanoServicoGestao'; 
        const payload = new PagamentoPlanoServicoGestaoEvento(dia, mes, ano, codAss, valorPago); 

        return this.#cliente.emit(pattern, payload);
    }

    /*
    evento de notificacao de um pagamento efetuado para o ServicoPlanosAtivos
    */
    enviarEventoPagamentoPlanoServicoPlanosAtivos(
      dia: number,
      mes: number,
      ano: number,
      codAss: number,
      valorPago: number
    ): Observable<any> {
        
        const pattern = 'PagamentoPlanoServicoPlanosAtivos'; 
        const payload = new PagamentoPlanoServicoGestaoEvento(dia, mes, ano, codAss, valorPago); 

        return this.#cliente.emit(pattern, payload);
    }
}