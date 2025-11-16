import { Injectable } from '@nestjs/common';
import { query } from './BancoDeDadosGestao';
import { IPagamentoRepository } from 'src/domain/Interfaces/IPagamentoRepository';
import { Pagamento } from 'src/domain/Entidades/Pagamento';
import { OkPacket } from 'mysql2/promise';
type PagamentoInput = Omit<Pagamento, 'codigo'>;

@Injectable()
export class PagamentoRepository implements IPagamentoRepository {
    /**
     * Cria um novo registro de Pagamento na base de dados do ServicoFaturamento.
     * @param dados Dados do pagamento (valorPago, dataPagamento, codAss).
     * @returns O código (ID) do novo registro criado.
     */
    async criar(dados: PagamentoInput) {
        const insertQuery = `
            INSERT INTO Pagamento (valorPago, dataPagamento, codAss) 
            VALUES (?, ?, ?)
        `;

        const values = [
            dados.valorPago, 
            dados.dataPagamento, 
            dados.codAss
        ];
        
        const resultado = await query({ 
            query: insertQuery, 
            values: values 
        }) as OkPacket;

        return resultado.insertId;
    }
}