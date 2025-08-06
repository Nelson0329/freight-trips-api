-- CreateEnum
CREATE TYPE "public"."TripStatus" AS ENUM ('PENDING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED');

-- CreateTable
CREATE TABLE "public"."FreightTrip" (
    "id" SERIAL NOT NULL,
    "origin" TEXT NOT NULL,
    "destination" TEXT NOT NULL,
    "driverName" TEXT NOT NULL,
    "vehiclePlate" TEXT NOT NULL,
    "freightCost" DOUBLE PRECISION NOT NULL,
    "details" TEXT,
    "status" "public"."TripStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FreightTrip_pkey" PRIMARY KEY ("id")
);
