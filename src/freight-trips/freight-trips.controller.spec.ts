import { Test, TestingModule } from '@nestjs/testing';
import { FreightTripsController } from './freight-trips.controller';

describe('FreightTripsController', () => {
  let controller: FreightTripsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FreightTripsController],
    }).compile();

    controller = module.get<FreightTripsController>(FreightTripsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
