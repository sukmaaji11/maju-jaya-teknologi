require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { swaggerUi, specs } = require('./swagger');
const app = express();

app.use(cors());
app.use(express.json());
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'API PT Maju Jaya Teknologi',
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});

const authRoute = require('./routes/auth.route');
app.use('/auth', authRoute);

const jabatanRoute = require('./routes/jabatan.route');
app.use('/jabatan', jabatanRoute);

const pegawaiRoute = require('./routes/pegawai.route');
app.use('/pegawai', pegawaiRoute);

const presensiRoute = require('./routes/presensi.route');
app.use('/presensi', presensiRoute);

const dashboardRoute = require('./routes/dashboard.route');
app.use('/dashboard', dashboardRoute);
