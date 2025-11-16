import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from '../app.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ServicoFaturamento } from '../../../application/Servicos/ServicoFaturamento';
import { PagamentoRepository } from 'src/adaptInterface/Persistencia/Repositorios/PagamentoRepository';
import { IPagamentoRepositoryToken } from '../../../domain/Interfaces/pagamento-repository.token';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ClientsModule.register([
      {
        name: 'UMSERVICO',
        transport: Transport.RMQ,
        options: {
          urls: ['amqps://lufceaok:RVjk5cGK9_NQuXCKPGt-W0QzvOpsZsZk@jackal.rmq.cloudamqp.com/lufceaok'],
          queue: 'umafila',
        },
      },
    ]),
  ],
  controllers: [AppController],
  providers: [
    {
      // O que o construtor do ServicoFaturamento pede: IPagamentoRepositoryToken
      provide: IPagamentoRepositoryToken,
      // O que o NestJS deve fornecer: uma instância de PagamentoRepository
      useClass: PagamentoRepository,
    },
    ServicoFaturamento,
  ],})
export class AppModule {}