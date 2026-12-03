-- CreateTable
CREATE TABLE "tb_barang" (
    "id" SERIAL NOT NULL,
    "kode" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "harga" INTEGER NOT NULL,
    "stok" INTEGER NOT NULL,
    "keterangan" TEXT,

    CONSTRAINT "tb_barang_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "tb_barang_kode_key" ON "tb_barang"("kode");
