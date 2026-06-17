-- CreateEnum
CREATE TYPE "Role" AS ENUM ('admin', 'user');

-- CreateEnum
CREATE TYPE "Gelar" AS ENUM ('D3', 'S1', 'S2');

-- CreateEnum
CREATE TYPE "StatusHadir" AS ENUM ('hadir', 'alpa');

-- CreateTable
CREATE TABLE "Jabatan" (
    "id_jabatan" SERIAL NOT NULL,
    "nama_jabatan" TEXT NOT NULL,
    "gaji_pokok" DECIMAL(12,2) NOT NULL,

    CONSTRAINT "Jabatan_pkey" PRIMARY KEY ("id_jabatan")
);

-- CreateTable
CREATE TABLE "Pegawai" (
    "id_pegawai" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" "Role" NOT NULL,
    "gelar" "Gelar" NOT NULL,
    "id_jabatan" INTEGER NOT NULL,

    CONSTRAINT "Pegawai_pkey" PRIMARY KEY ("id_pegawai")
);

-- CreateTable
CREATE TABLE "Presensi" (
    "id_presensi" SERIAL NOT NULL,
    "id_pegawai" INTEGER NOT NULL,
    "tanggal" TIMESTAMP(3) NOT NULL,
    "status_hadir" "StatusHadir" NOT NULL,
    "jam_masuk" TEXT,
    "jam_keluar" TEXT,
    "jam_masuk_normal" TEXT NOT NULL DEFAULT '09:00:00',
    "jam_keluar_normal" TEXT NOT NULL DEFAULT '17:00:00',
    "terlambat_menit" INTEGER NOT NULL DEFAULT 0,
    "lembur_menit" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "Presensi_pkey" PRIMARY KEY ("id_presensi")
);

-- CreateIndex
CREATE UNIQUE INDEX "Pegawai_email_key" ON "Pegawai"("email");

-- AddForeignKey
ALTER TABLE "Pegawai" ADD CONSTRAINT "Pegawai_id_jabatan_fkey" FOREIGN KEY ("id_jabatan") REFERENCES "Jabatan"("id_jabatan") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Presensi" ADD CONSTRAINT "Presensi_id_pegawai_fkey" FOREIGN KEY ("id_pegawai") REFERENCES "Pegawai"("id_pegawai") ON DELETE RESTRICT ON UPDATE CASCADE;
