'use client';

import { useEffect, useState } from 'react';

import api from '@/lib/axios';

export default function PresensiModal({
  selected,

  refresh,

  onClose,
}) {
  const [pegawai, setPegawai] = useState([]);

  const [id_pegawai, setIdPegawai] = useState(selected?.id_pegawai || '');

  const [tanggal, setTanggal] = useState(
    selected?.tanggal?.split('T')[0] || '',
  );

  const [status_hadir, setStatus] = useState(selected?.status_hadir || 'hadir');

  const [jam_masuk, setJamMasuk] = useState(selected?.jam_masuk || '');

  const [jam_keluar, setJamKeluar] = useState(selected?.jam_keluar || '');

  useEffect(() => {
    getPegawai();
  }, []);

  const getPegawai = async () => {
    const res = await api.get('/pegawai');

    setPegawai(res.data.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      id_pegawai: Number(id_pegawai),

      tanggal,

      status_hadir,

      jam_masuk,

      jam_keluar,
    };

    if (selected) {
      await api.put(
        `/presensi/${selected.id_presensi}`,

        payload,
      );
    } else {
      await api.post(
        '/presensi',

        payload,
      );
    }

    refresh();

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/20 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl w-[450px] space-y-4"
      >
        <h1 className="text-2xl font-bold">
          {selected ? 'Edit Presensi' : 'Tambah Presensi'}
        </h1>

        <select
          className="w-full border p-3 rounded-lg"
          value={id_pegawai}
          onChange={(e) => setIdPegawai(e.target.value)}
        >
          <option>Pilih Pegawai</option>

          {pegawai.map((item) => (
            <option key={item.id_pegawai} value={item.id_pegawai}>
              {item.nama}
            </option>
          ))}
        </select>

        <input
          type="date"
          className="w-full border p-3 rounded-lg"
          value={tanggal}
          onChange={(e) => setTanggal(e.target.value)}
        />

        <select
          className="w-full border p-3 rounded-lg"
          value={status_hadir}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="hadir">Hadir</option>

          <option value="alpa">Alpa</option>
        </select>

        <input
          type="time"
          className="w-full border p-3 rounded-lg"
          value={jam_masuk}
          onChange={(e) => setJamMasuk(e.target.value)}
        />

        <input
          type="time"
          className="w-full border p-3 rounded-lg"
          value={jam_keluar}
          onChange={(e) => setJamKeluar(e.target.value)}
        />

        <div className="flex justify-end gap-3">
          <button type="button" onClick={onClose}>
            Batal
          </button>

          <button className="bg-black text-white px-4 py-2 rounded-lg">
            Simpan
          </button>
        </div>
      </form>
    </div>
  );
}
