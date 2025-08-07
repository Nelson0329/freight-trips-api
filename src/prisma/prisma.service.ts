import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  async onModuleInit() { // inicializar del modulo cuando haga falta
    await this.$connect();
  }

  async onModuleDestroy() { // destruir el modulo cuando ya no haga falta
    await this.$disconnect();
  }
}
