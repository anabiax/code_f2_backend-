import { IsInt, IsNumber, IsNotEmpty, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegistrarPagamentoDto {
    @IsNotEmpty()
    @IsInt()
    @Min(1)
    dia: number;

    @IsNotEmpty()
    @IsInt()
    @Min(1)
    @Max(12)
    mes: number;

    @IsNotEmpty()
    @IsInt()
    @Min(2000)
    ano: number;

    @IsNotEmpty()
    @IsNumber()
    valorPago: number;

    @IsNotEmpty()
    @IsInt()
    codAss: number;
}