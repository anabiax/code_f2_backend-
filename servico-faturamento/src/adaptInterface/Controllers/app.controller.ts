import { ServicoFaturamento } from '../../application/Servicos/ServicoFaturamento';
import { RegistrarPagamentoDto } from '../../application/DTO/RegistrarPagamentoDto';
import { Controller, Post, Body, Param, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiParam, ApiBody } from '@nestjs/swagger';

@Controller()
export class AppController {
  constructor(private readonly servicofaturamento: ServicoFaturamento) {}

  // ----------------------------------------------------------------------
  // registro pagamento
  // ----------------------------------------------------------------------

  /*@Post('registrarpagamento')
  @HttpCode(HttpStatus.NO_CONTENT)
  async registrarPagamento(
        @Body() dadosEntrada: RegistrarPagamentoDto
    ): Promise<void> {
    return this.servicofaturamento.registrarPagamento();
  }*/

  @Post('registrarpagamento')
  async registrarPagamento(@Body() dadosEntrada: RegistrarPagamentoDto) {
    return this.servicofaturamento.registrarPagamento(dadosEntrada);
  }

  @Post('EventoPagamentoPlanoServicoGestao')
  @HttpCode(HttpStatus.CREATED)
  postEventoPagamentoPlanoServicoGestao(@Body() dadosPagamento: RegistrarPagamentoDto) {
    // dados passados dinamicamente via insomnia
    const { dia, mes, ano, codAss, valorPago } = dadosPagamento;

    this.servicofaturamento.enviarEventoPagamentoPlanoServicoGestao(dia, mes, ano, codAss, valorPago).subscribe();
  }

  @Post('EventoPagamentoPlanoServicoPlanosAtivos')
  @HttpCode(HttpStatus.CREATED)
  postEventoPagamentoPlanoServicoPlanosAtivos(@Body() dadosPagamento: RegistrarPagamentoDto) {
    // dados passados dinamicamente via insomnia
    const { dia, mes, ano, codAss, valorPago } = dadosPagamento;

    this.servicofaturamento.enviarEventoPagamentoPlanoServicoPlanosAtivos(dia, mes, ano, codAss, valorPago).subscribe();
  }
}
