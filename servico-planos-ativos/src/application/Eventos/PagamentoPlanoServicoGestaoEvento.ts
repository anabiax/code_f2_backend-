/**
 * Entidade de evento: PagamentoPlanoServicoPlanosAtivos
 * * Representa o corpo da mensagem (payload) de notificacao de um pagamento efetuado.
 */
export class PagamentoPlanoServicoGestaoEvento {
    
    /**
     * @param dia 
     */
    readonly dia: number;
    
    /**
     * @param mes 
     */
    readonly mes: number;
    
    /**
     * @param ano 
     */
    readonly ano: number;

    /**
     * @param codigoAssinatura 
     */
    readonly codAss: number;

    /**
     * @param valorPago 
     */
    readonly valorPago: number;

    constructor(
        dia: number,
        mes: number,
        ano: number,
        codAss: number,
        valorPago: number,
    ) {
        this.dia = dia;
        this.mes = mes;
        this.ano = ano;
        this.codAss = codAss;
        this.valorPago = valorPago;
    }
}