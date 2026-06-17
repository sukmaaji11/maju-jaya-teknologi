const prisma = require('./prisma');

const bcrypt = require('bcryptjs');

async function main() {
  await prisma.jabatan.createMany({
    data: [
      {
        nama_jabatan: 'Administrator',
        gaji_pokok: 10000000,
      },
      {
        nama_jabatan: 'Staff IT',
        gaji_pokok: 5000000,
      },
    ],
  });

  const adminPassword = await bcrypt.hash('admin123', 10);

  const userPassword = await bcrypt.hash('user123', 10);

  await prisma.pegawai.createMany({
    data: [
      {
        nama: 'Admin Sistem',
        email: 'admin@mail.com',
        password: adminPassword,
        role: 'admin',
        gelar: 'S1',
        id_jabatan: 1,
      },

      {
        nama: 'Andi Pratama',
        email: 'user@mail.com',
        password: userPassword,
        role: 'user',
        gelar: 'D3',
        id_jabatan: 2,
      },
    ],
  });

  console.log('Seed success');
}

main()
  .catch(console.error)

  .finally(async () => {
    await prisma.$disconnect();
  });
