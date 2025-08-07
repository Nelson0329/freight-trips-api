import { TripStatus } from '@prisma/client';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsNumber,
  IsPositive,
  Matches,
  IsEnum,
} from 'class-validator';

export class CreateFreightTripDto {
  @IsString()
  @IsNotEmpty()
  origin: string;

  @IsString()
  @IsNotEmpty()
  destination: string;

  @IsString()
  @IsNotEmpty()
  driverName: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/^[A-Z]{3}[0-9]{3}$/i, {
    message: 'vehiclePlate must be in format ABC123',
  })
  vehiclePlate: string;

  @IsNumber()
  @IsPositive()
  freightCost: number;

  @IsOptional()
  @IsString()
  details?: string;

  @IsOptional()
  @IsEnum(TripStatus)
  status?: TripStatus;
}
