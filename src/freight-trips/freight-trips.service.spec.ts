import { Test, TestingModule } from '@nestjs/testing';
import { FreightTripsService } from './freight-trips.service';

describe('FreightTripsService', () => {
  let service: FreightTripsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [FreightTripsService],
    }).compile();

    service = module.get<FreightTripsService>(FreightTripsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
