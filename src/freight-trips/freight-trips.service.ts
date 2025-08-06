import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { TripStatus } from '@prisma/client';

@Injectable()
export class FreightTripsService {
  constructor(private prisma: PrismaService) {}

  create(data: any) {
    return this.prisma.freightTrip.create({ data });
  }

  findAll() {
    return this.prisma.freightTrip.findMany();
  }

  findOne(id: number) {
    return this.prisma.freightTrip.findUnique({ where: { id } });
  }

  update(id: number, data: any) {
    return this.prisma.freightTrip.update({ where: { id }, data });
  }

  delete(id: number) {
    return this.prisma.freightTrip.delete({ where: { id } });
  }
}
