import mysql, { ConnectionOptions, RowDataPacket, OkPacket } from 'mysql2/promise';

interface QueryParams {
    query: string;
    values?: (string | number | Date | Buffer | boolean | null)[]; 
}

// tipo de retorno da funcao
type DbResult = RowDataPacket[] | OkPacket | any; 

/**
 * Executa uma consulta SQL com parametros opcionais.
 * @param params Objeto contendo a query SQL e os valores.
 * @returns O resultado da consulta (linhas, metadados, etc.).
 */
export async function query({ query, values = [] }: QueryParams): Promise<DbResult> {
    const connectionConfig: ConnectionOptions = {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        database: process.env.DB_DATABASE,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
    };

    const connection = await mysql.createConnection(connectionConfig);

    try {
        //  metodo retorna uma tupla [results, fields].
        const [results] = await connection.execute<RowDataPacket[]>(query, values);
        
        // encerra a conexao apos a execucao
        connection.end();
        
        return results;
    } catch (error) {
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error('Erro desconhecido na execucao da query.');
    }
}