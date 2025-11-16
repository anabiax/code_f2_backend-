import { Injectable } from '@nestjs/common';
import { query } from '../../../../../servico-planos-ativos/src/adaptInterface/Persistencia/Repositorios/BancoDeDadosGestao';
import { IPagamentoRepository } from 'src/domain/Interfaces/IPagamentoRepository';
import { Pagamento } from 'src/domain/Entidades/Pagamento';
import { OkPacket } from 'mysql2/promise';

@Injectable()
export class PagamentoRepository implements IPagamentoRepository {
    /**
     * cria um novo registro de pagamento na base de dados do ServicoFaturamento
     * @param dados dados do pagamento (valorPago, dataPagamento, codAss).
     * @returns O codigo (ID) do novo registro criado.
     */
    async criar(dados: Omit<Pagamento, 'codigo'>): Promise<number> {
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

        // O OkPacket contem a prop 'insertId' que e o código gerado pelo AUTO_INCREMENT
        return resultado.insertId;
    }  
}