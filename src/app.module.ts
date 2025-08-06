import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { FreightTripsModule } from './freight-trips/freight-trips.module';

@Module({
  imports: [PrismaModule, FreightTripsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
