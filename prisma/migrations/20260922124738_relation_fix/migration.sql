/*
  Warnings:

  - You are about to drop the `genreposterrel` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "genreposterrel";
PRAGMA foreign_keys=on;

-- CreateTable
CREATE TABLE "_GenreToPoster" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_GenreToPoster_A_fkey" FOREIGN KEY ("A") REFERENCES "genres" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_GenreToPoster_B_fkey" FOREIGN KEY ("B") REFERENCES "posters" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "_GenreToPoster_AB_unique" ON "_GenreToPoster"("A", "B");

-- CreateIndex
CREATE INDEX "_GenreToPoster_B_index" ON "_GenreToPoster"("B");
