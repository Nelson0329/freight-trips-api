import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  ValidationPipe,
  UsePipes,
} from '@nestjs/common';
import { FreightTripsService } from './freight-trips.service';
import { CreateFreightTripDto } from './dto/create-freight-trip.dto';
import { UpdateFreightTripDto } from './dto/update-freight-trip.dto';

@Controller('freight-trips')
export class FreightTripsController {
  constructor(private readonly freightTripsService: FreightTripsService) {}

  @Post()
  @UsePipes(new ValidationPipe())
  create(@Body() createFreightTripDto: CreateFreightTripDto) {
    return this.freightTripsService.create(createFreightTripDto);
  }

  @Get()
  findAll() {
    return this.freightTripsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.freightTripsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateFreightTripDto: UpdateFreightTripDto,
  ) {
    return this.freightTripsService.update(id, updateFreightTripDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.freightTripsService.delete(id);
  }
}
