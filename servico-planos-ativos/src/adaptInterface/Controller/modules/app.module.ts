import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from '../app.controller';
import { ServicoPlanosAtivos } from '../../../application/Servicos/ServicoPlanosAtivos';
import { CoreModule } from 'src/application/core.module';
import { CacheModule } from '@nestjs/cache-manager';

@Module({
  imports: [
    CacheModule.register({
        isGlobal: true,
    }),
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    CoreModule,
  ],
  controllers: [AppController],
  providers: [ServicoPlanosAtivos],
})
export class AppModule {}