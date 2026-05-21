/*
  Warnings:

  - You are about to drop the column `codigoPatrimonio` on the `Ativo` table. All the data in the column will be lost.
  - You are about to drop the column `dataAquisicao` on the `Ativo` table. All the data in the column will be lost.
  - Added the required column `updatedAt` to the `Ativo` table without a default value. This is not possible if the table is not empty.
  - Made the column `valor` on table `Ativo` required. This step will fail if there are existing NULL values in that column.

*/
-- DropIndex
DROP INDEX "Ativo_codigoPatrimonio_key";

-- AlterTable
ALTER TABLE "Ativo" DROP COLUMN "codigoPatrimonio",
DROP COLUMN "dataAquisicao",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "descricao" TEXT,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ALTER COLUMN "valor" SET NOT NULL;
