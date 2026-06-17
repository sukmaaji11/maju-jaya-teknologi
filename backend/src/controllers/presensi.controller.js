const prisma = require('../prisma');

const hitungSelisihMenit = (jam1, jam2) => {
  const [h1, m1] = jam1.split(':').map(Number);
  const [h2, m2] = jam2.split(':').map(Number);
  return h1 * 60 + m1 - (h2 * 60 + m2);
};

exports.create = async (req, res) => {
  try {
    const { id_pegawai, tanggal, status_hadir, jam_masuk, jam_keluar } =
      req.body;

    let terlambat_menit = 0;
    let lembur_menit = 0;

    if (status_hadir === 'hadir') {
      if (jam_masuk > '09:00:00') {
        terlambat_menit = hitungSelisihMenit(jam_masuk, '09:00:00');
      }

      if (jam_keluar > '17:00:00') {
        lembur_menit = hitungSelisihMenit(jam_keluar, '17:00:00');
      }
    }

    const data = await prisma.presensi.create({
      data: {
        id_pegawai,
        tanggal: new Date(tanggal),
        status_hadir,
        jam_masuk: status_hadir === 'alpa' ? null : jam_masuk,
        jam_keluar: status_hadir === 'alpa' ? null : jam_keluar,
        terlambat_menit,
        lembur_menit,
      },
    });

    return res.status(201).json({
      message: 'Berhasil membuat presensi',
      data,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

exports.findAll = async (req, res) => {
  try {
    let data;

    if (req.user.role === 'admin') {
      data = await prisma.presensi.findMany({
        include: {
          pegawai: {
            include: {
              jabatan: true,
            },
          },
        },
        orderBy: {
          tanggal: 'desc',
        },
      });
    } else {
      data = await prisma.presensi.findMany({
        where: {
          id_pegawai: req.user.id,
        },
        include: {
          pegawai: {
            include: {
              jabatan: true,
            },
          },
        },
        orderBy: {
          tanggal: 'desc',
        },
      });
    }

    return res.json({ data });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

exports.findOne = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const data = await prisma.presensi.findUnique({
      where: {
        id_presensi: id,
      },
      include: {
        pegawai: {
          include: {
            jabatan: true,
          },
        },
      },
    });

    if (!data) {
      return res.status(404).json({
        message: 'Data tidak ditemukan',
      });
    }

    if (req.user.role === 'user' && req.user.id !== data.id_pegawai) {
      return res.status(403).json({
        message: 'Forbidden',
      });
    }

    return res.json({ data });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

exports.update = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const { id_pegawai, tanggal, status_hadir, jam_masuk, jam_keluar } =
      req.body;

    let terlambat_menit = 0;
    let lembur_menit = 0;

    if (status_hadir === 'hadir') {
      if (jam_masuk > '09:00:00') {
        terlambat_menit = hitungSelisihMenit(jam_masuk, '09:00:00');
      }

      if (jam_keluar > '17:00:00') {
        lembur_menit = hitungSelisihMenit(jam_keluar, '17:00:00');
      }
    }

    const data = await prisma.presensi.update({
      where: {
        id_presensi: id,
      },
      data: {
        id_pegawai,
        tanggal: new Date(tanggal),
        status_hadir,
        jam_masuk: status_hadir === 'alpa' ? null : jam_masuk,
        jam_keluar: status_hadir === 'alpa' ? null : jam_keluar,
        terlambat_menit,
        lembur_menit,
      },
    });

    return res.json({
      message: 'Berhasil update',
      data,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

exports.remove = async (req, res) => {
  try {
    const id = Number(req.params.id);

    await prisma.presensi.delete({
      where: {
        id_presensi: id,
      },
    });

    return res.json({
      message: 'Berhasil delete',
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};
