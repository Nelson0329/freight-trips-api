import { Module } from '@nestjs/common';
import { FreightTripsService } from './freight-trips.service';
import { FreightTripsController } from './freight-trips.controller';

@Module({
  providers: [FreightTripsService],
  controllers: [FreightTripsController]
})
export class FreightTripsModule {}
