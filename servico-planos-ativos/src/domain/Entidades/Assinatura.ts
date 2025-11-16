export interface Assinatura {
    codigo: number;
    inicioFidelidade: Date;
    fimFidelidade: Date;
    dataUltimoPagamento: Date;
    custoFinal: number;
    descricao: string;
    codPlano: number;
    codCli: number;
}