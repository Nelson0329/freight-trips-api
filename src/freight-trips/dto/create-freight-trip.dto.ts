import { TripStatus } from '@prisma/client';

export class CreateFreightTripDto {
  origin: string;
  destination: string;
  driverName: string;
  vehiclePlate: string;
  freightCost: number;
  details?: string;
  status?: TripStatus;
}
