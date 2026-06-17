const prisma = require('../prisma');

exports.create = async (req, res) => {
  try {
    const { nama_jabatan, gaji_pokok } = req.body;
    const jabatan = await prisma.jabatan.create({
      data: {
        nama_jabatan,
        gaji_pokok,
      },
    });
    return res.status(201).json({
      message: 'Berhasil membuat jabatan',
      data: jabatan,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

exports.findAll = async (req, res) => {
  try {
    const data = await prisma.jabatan.findMany({
      orderBy: {
        id_jabatan: 'asc',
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

exports.findOne = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const data = await prisma.jabatan.findUnique({
      where: {
        id_jabatan: id,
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

exports.update = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { nama_jabatan, gaji_pokok } = req.body;
    const data = await prisma.jabatan.update({
      where: {
        id_jabatan: id,
      },
      data: {
        nama_jabatan,
        gaji_pokok,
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
    await prisma.jabatan.delete({
      where: {
        id_jabatan: id,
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
