const prisma = require('../prisma');
const bcrypt = require('bcryptjs');

// CREATE

exports.create = async (req, res) => {
  try {
    const { nama, email, password, role, gelar, id_jabatan } = req.body;
    const existingUser = await prisma.pegawai.findUnique({
      where: {
        email,
      },
    });

    if (existingUser) {
      return res.status(400).json({
        message: 'Email sudah digunakan',
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const data = await prisma.pegawai.create({
      data: {
        nama,
        email,
        password: hashedPassword,
        role,
        gelar,
        id_jabatan,
      },
    });

    return res.status(201).json({
      message: 'Berhasil membuat pegawai',

      data,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

// FIND ALL

exports.findAll = async (req, res) => {
  try {
    if (req.user.role === 'admin') {
      const data = await prisma.pegawai.findMany({
        include: {
          jabatan: true,
        },

        orderBy: {
          id_pegawai: 'asc',
        },
      });

      return res.json({
        data,
      });
    }

    const data = await prisma.pegawai.findUnique({
      where: {
        id_pegawai: req.user.id,
      },

      include: {
        jabatan: true,
      },
    });

    return res.json({
      data,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

// FIND ONE

exports.findOne = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (req.user.role !== 'admin' && req.user.id !== id) {
      return res.status(403).json({
        message: 'Forbidden',
      });
    }

    const data = await prisma.pegawai.findUnique({
      where: {
        id_pegawai: id,
      },

      include: {
        jabatan: true,
      },
    });

    if (!data) {
      return res.status(404).json({
        message: 'Data tidak ditemukan',
      });
    }

    return res.json({
      data,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

// UPDATE

exports.update = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { nama, email, role, gelar, id_jabatan } = req.body;
    const data = await prisma.pegawai.update({
      where: {
        id_pegawai: id,
      },

      data: {
        nama,
        email,
        role,
        gelar,
        id_jabatan,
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

// DELETE

exports.remove = async (req, res) => {
  try {
    const id = Number(req.params.id);

    await prisma.pegawai.delete({
      where: {
        id_pegawai: id,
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

exports.gaji = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const bulan = Number(req.query.bulan);
    const tahun = Number(req.query.tahun);

    if (req.user.role === 'user' && req.user.id !== id) {
      return res.status(403).json({
        message: 'Forbidden',
      });
    }

    const pegawai = await prisma.pegawai.findUnique({
      where: {
        id_pegawai: id,
      },
      include: {
        jabatan: true,
      },
    });

    if (!pegawai) {
      return res.status(404).json({
        message: 'Pegawai tidak ditemukan',
      });
    }

    const startDate = new Date(tahun, bulan - 1, 1);
    const endDate = new Date(tahun, bulan, 1);

    const presensi = await prisma.presensi.findMany({
      where: {
        id_pegawai: id,

        tanggal: {
          gte: startDate,

          lt: endDate,
        },
      },
    });

    const jumlahAlpa = presensi.filter(
      (item) => item.status_hadir === 'alpa',
    ).length;

    const totalTerlambat = presensi.reduce(
      (sum, item) => sum + item.terlambat_menit,
      0,
    );

    const totalLemburMenit = presensi.reduce(
      (sum, item) => sum + item.lembur_menit,
      0,
    );

    const potonganAlpa = jumlahAlpa * 100000;
    const potonganTerlambat = totalTerlambat * 2000;
    const totalPotongan = potonganAlpa + potonganTerlambat;
    const totalLembur = totalLemburMenit * 1000;

    const gajiBersih =
      Number(pegawai.jabatan.gaji_pokok) - totalPotongan + totalLembur;

    return res.json({
      pegawai: pegawai.nama,
      jabatan: pegawai.jabatan.nama_jabatan,
      gaji_pokok: Number(pegawai.jabatan.gaji_pokok),
      potongan_alpa: potonganAlpa,
      potongan_terlambat: potonganTerlambat,
      total_potongan: totalPotongan,
      total_lembur: totalLembur,
      gaji_bersih: gajiBersih,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};
