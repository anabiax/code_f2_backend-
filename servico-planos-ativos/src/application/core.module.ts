import { Module } from '@nestjs/common';
import { ServicoPlanosAtivos } from './Servicos/ServicoPlanosAtivos';

import { PersistenceModule } from '../adaptInterface/Persistencia/persistence.module';

@Module({
  // provedores precisam usar os tokes exportados pelo persistence.module
  imports: [PersistenceModule],
  providers: [ServicoPlanosAtivos],
  exports: [
    PersistenceModule,
    ServicoPlanosAtivos,
  ],
})
export class CoreModule {}