import { EventPattern, Payload } from '@nestjs/microservices';
import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ServicoPlanosAtivos } from '../../application/Servicos/ServicoPlanosAtivos';
import { PagamentoPlanoDto } from 'src/application/DTO/PagamentoPlanoDto';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

@Controller()
export class AppController {
  constructor(private readonly servicoPlanosAtivos: ServicoPlanosAtivos) {}

  @EventPattern('PagamentoPlanoServicoPlanosAtivos')
  observaEventoPlanoPagamento(@Payload() dadosPagamento: PagamentoPlanoDto) {
      return this.servicoPlanosAtivos.handlePagamentoPlanoServicoPlanosAtivos(dadosPagamento);
  }

  // ----------------------------------------------------------------------
  // retorna se plano questionado permanece ativo
  // ----------------------------------------------------------------------
  @Get('planosativos/:codass')
    @ApiOperation({ summary: 'Retorna se plano questionado permanece ativo' }) 
    @ApiResponse({ 
      status: 200, 
      description: 'Retorna true se sim, false se nao (booleano)',
      type: Boolean
    })
  async verificarPlanoAtivo(
      @Param('codass', ParseIntPipe) codAssinatura: number, 
  ): Promise<boolean> {
    return this.servicoPlanosAtivos.verificarPlanoAtivo(codAssinatura);
  }
}
