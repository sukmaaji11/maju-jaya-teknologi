const prisma = require('../prisma');

exports.dashboard = async (req, res) => {
  try {
    const bulan = Number(req.query.bulan);

    const tahun = Number(req.query.tahun);

    const startDate = new Date(tahun, bulan - 1, 1);

    const endDate = new Date(tahun, bulan, 1);

    const totalPegawai = await prisma.pegawai.count();

    const pegawai = await prisma.pegawai.findMany({
      include: {
        jabatan: true,

        presensi: {
          where: {
            tanggal: {
              gte: startDate,

              lt: endDate,
            },
          },
        },
      },
    });

    let totalLemburBulanIni = 0;

    let totalPotonganBulanIni = 0;

    let rekapGaji = [];

    for (const item of pegawai) {
      const jumlahAlpa = item.presensi.filter(
        (p) => p.status_hadir === 'alpa',
      ).length;

      const totalTerlambat = item.presensi.reduce(
        (sum, p) => sum + p.terlambat_menit,

        0,
      );

      const totalLemburMenit = item.presensi.reduce(
        (sum, p) => sum + p.lembur_menit,

        0,
      );

      const potonganAlpa = jumlahAlpa * 100000;

      const potonganTerlambat = totalTerlambat * 2000;

      const totalPotongan = potonganAlpa + potonganTerlambat;

      const totalLembur = totalLemburMenit * 1000;

      const gajiBersih =
        Number(item.jabatan.gaji_pokok) - totalPotongan + totalLembur;

      totalLemburBulanIni += totalLembur;

      totalPotonganBulanIni += totalPotongan;

      rekapGaji.push({
        pegawai: item.nama,

        jabatan: item.jabatan.nama_jabatan,

        gaji_pokok: Number(item.jabatan.gaji_pokok),

        total_potongan: totalPotongan,

        total_lembur: totalLembur,

        gaji_bersih: gajiBersih,
      });
    }

    return res.json({
      total_pegawai: totalPegawai,

      total_lembur_bulan_ini: totalLemburBulanIni,

      total_potongan_bulan_ini: totalPotonganBulanIni,

      rekap_gaji: rekapGaji,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};
