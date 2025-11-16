import { NestFactory } from '@nestjs/core';
import { AppModule } from './adaptInterface/Controller/modules/app.module';
import { Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const HTTP_PORT = 3002;

  app.connectMicroservice({
    transport: Transport.RMQ,
    options: {
      urls: ['amqps://lufceaok:RVjk5cGK9_NQuXCKPGt-W0QzvOpsZsZk@jackal.rmq.cloudamqp.com/lufceaok'], 
      queue: 'umafila',
      queueOptions: {
        durable: true
      },
    },
  });

  await app.startAllMicroservices();
  await app.listen(HTTP_PORT);
}
bootstrap();