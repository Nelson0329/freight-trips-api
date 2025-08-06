import { PartialType } from '@nestjs/mapped-types';
import { CreateFreightTripDto } from './create-freight-trip.dto';

export class UpdateFreightTripDto extends PartialType(CreateFreightTripDto) {}
