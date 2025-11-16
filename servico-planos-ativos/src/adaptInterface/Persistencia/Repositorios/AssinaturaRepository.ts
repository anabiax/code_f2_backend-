import { Injectable } from '@nestjs/common';
import { query } from './BancoDeDadosGestao';
import { IAssinaturaRepository } from 'src/domain/Interfaces/IAssinaturaRepository';
import { Assinatura } from 'src/domain/Entidades/Assinatura';
import { RowDataPacket } from 'mysql2/promise';

@Injectable()
export class AssinaturaRepository implements IAssinaturaRepository {

    async buscarPorCodigo(codigo: number): Promise<Assinatura | undefined> {
        const selectQuery = 'SELECT codigo, inicioFidelidade, fimFidelidade, dataUltimoPagamento, custoFinal, descricao, codPlano, codCli FROM Assinatura WHERE codigo = ?';
        
        const resultados = await query({ 
            query: selectQuery, 
            values: [codigo] 
        }) as RowDataPacket[]; 

        if (!resultados || resultados.length === 0) {
            return undefined;
        }

        return resultados[0] as Assinatura;
    }
}