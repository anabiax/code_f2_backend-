import { Injectable, Dependencies, Inject } from '@nestjs/common';
import { RegistrarPagamentoDto } from '../DTO/RegistrarPagamentoDto';
import { PagamentoPlanoServicoGestaoEvento } from '../Eventos/PagamentoPlanoServicoGestaoEvento'; 
import { ClientProxy } from '@nestjs/microservices';
import { Observable } from 'rxjs';
import type { IPagamentoRepository } from '../../domain/Interfaces/IPagamentoRepository';
import { IPagamentoRepositoryToken } from 'src/domain/Interfaces/pagamento-repository.token';
import { Pagamento } from 'src/domain/Entidades/Pagamento';

//import { PagamentoRepository } from 'src/adaptInterface/Persistencia/Repositorios/PagamentoRepository';

@Injectable()
@Dependencies('UMSERVICO') // ele possibilita a comunicacao com o broker
export class ServicoFaturamento {
    constructor(
        @Inject('UMSERVICO') private readonly clienteProxy: ClientProxy,
        @Inject(IPagamentoRepositoryToken) private readonly pagamentoRepository: IPagamentoRepository,
    ) {}

    async registrarPagamento(dadosEntrada: RegistrarPagamentoDto){
        const { dia, mes, ano, valorPago, codAss } = dadosEntrada;
        const dataPagamentoObj = new Date(ano, mes - 1, dia);

        const novoPagamento: Omit<Pagamento, 'codigo'> = {
            valorPago: valorPago,
            codAss: codAss,
            dataPagamento: dataPagamentoObj,
        };

        return await this.pagamentoRepository.criar(novoPagamento);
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

        return this.clienteProxy.emit(pattern, payload);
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

        return this.clienteProxy.emit(pattern, payload);
    }
}