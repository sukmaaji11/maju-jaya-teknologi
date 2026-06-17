const prisma = require('../prisma');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.pegawai.findUnique({
      where: {
        email,
      },

      include: {
        jabatan: true,
      },
    });

    if (!user) {
      return res.status(404).json({
        message: 'User tidak ditemukan',
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: 'Password salah',
      });
    }

    const token = jwt.sign(
      {
        id: user.id_pegawai,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '1d',
      },
    );

    return res.json({
      token,
      user: {
        id: user.id_pegawai,

        nama: user.nama,

        role: user.role,

        jabatan: user.jabatan.nama_jabatan,
      },
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};
