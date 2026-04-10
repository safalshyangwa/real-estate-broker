/*
  Warnings:

  - You are about to drop the column `description` on the `Property` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Property" DROP COLUMN "description",
ADD COLUMN     "images" TEXT[],
ADD COLUMN     "verified" BOOLEAN NOT NULL DEFAULT false;
