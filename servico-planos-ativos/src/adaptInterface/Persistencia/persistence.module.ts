import { Module } from '@nestjs/common';

// tokens de interface (abstracao)
import { IAssinaturaRepositoryToken } from 'src/domain/Interfaces/assinatura-repository.token';

// classes concretas
import { AssinaturaRepository } from './Repositorios/AssinaturaRepository';

@Module({
  providers: [
    {
      provide: IAssinaturaRepositoryToken,
      useClass: AssinaturaRepository,
    },
  ],
  exports: [
    IAssinaturaRepositoryToken,
  ],
})
export class PersistenceModule {}