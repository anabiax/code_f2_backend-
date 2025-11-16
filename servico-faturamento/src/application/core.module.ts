import { Module } from '@nestjs/common';
import { ServicoFaturamento } from './Servicos/ServicoFaturamento';

import { PersistenceModule } from '../adaptInterface/Persistencia/persistence.module';

@Module({
  // provedores precisam usar os tokes exportados pelo persistence.module
  imports: [PersistenceModule],
  providers: [ServicoFaturamento],
  exports: [
    PersistenceModule,
    ServicoFaturamento,
  ],
})
export class CoreModule {}