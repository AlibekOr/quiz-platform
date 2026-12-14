-- AlterTable
ALTER TABLE "Option" ADD COLUMN     "textRu" TEXT;

-- AlterTable
ALTER TABLE "Question" ADD COLUMN     "textRu" TEXT;

-- AlterTable
ALTER TABLE "Test" ADD COLUMN     "descriptionRu" TEXT,
ADD COLUMN     "titleRu" TEXT;
