import { Module } from '@nestjs/common';
import { ServicoFaturamento } from 'src/application/Servicos/ServicoFaturamento';
import { AppController } from '../app.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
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
  providers: [ServicoFaturamento],
})
export class AppModule {}