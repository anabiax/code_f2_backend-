import { Module } from '@nestjs/common';

// classes concretas
import { IPagamentoRepositoryToken } from 'src/domain/Interfaces/pagamento-repository.token';
import { PagamentoRepository } from './Repositorios/PagamentoRepository';

@Module({
  providers: [
    {
      provide: IPagamentoRepositoryToken,
      useClass: PagamentoRepository,
    },
  ],
  exports: [
    IPagamentoRepositoryToken,
  ],
})
export class PersistenceModule {}