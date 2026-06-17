'use client';

import { useEffect, useState } from 'react';

import api from '@/lib/axios';

export default function PegawaiModal({
  selected,

  onClose,

  refresh,
}) {
  const [jabatan, setJabatan] = useState([]);

  const [nama, setNama] = useState(selected?.nama || '');

  const [email, setEmail] = useState(selected?.email || '');

  const [password, setPassword] = useState('');

  const [role, setRole] = useState(selected?.role || 'user');

  const [gelar, setGelar] = useState(selected?.gelar || 'D3');

  const [id_jabatan, setIdJabatan] = useState(selected?.id_jabatan || '');

  useEffect(() => {
    getJabatan();
  }, []);

  const getJabatan = async () => {
    const res = await api.get('/jabatan');

    setJabatan(res.data.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      nama,

      email,

      role,

      gelar,

      id_jabatan: Number(id_jabatan),
    };

    if (!selected) {
      payload.password = password;
    }

    if (selected) {
      await api.put(
        `/pegawai/${selected.id_pegawai}`,

        payload,
      );
    } else {
      await api.post(
        '/pegawai',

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
        className="bg-white rounded-xl p-6 w-[450px] space-y-4"
      >
        <h1 className="text-2xl font-bold">
          {selected ? 'Edit Pegawai' : 'Tambah Pegawai'}
        </h1>

        <input
          className="w-full border rounded-lg p-3"
          placeholder="Nama"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />

        <input
          className="w-full border rounded-lg p-3"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {!selected && (
          <input
            type="password"
            className="w-full border rounded-lg p-3"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        )}

        <select
          className="w-full border rounded-lg p-3"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="admin">Admin</option>

          <option value="user">User</option>
        </select>

        <select
          className="w-full border rounded-lg p-3"
          value={gelar}
          onChange={(e) => setGelar(e.target.value)}
        >
          <option>D3</option>

          <option>S1</option>

          <option>S2</option>
        </select>

        <select
          className="w-full border rounded-lg p-3"
          value={id_jabatan}
          onChange={(e) => setIdJabatan(e.target.value)}
        >
          <option>Pilih Jabatan</option>

          {jabatan.map((item) => (
            <option key={item.id_jabatan} value={item.id_jabatan}>
              {item.nama_jabatan}
            </option>
          ))}
        </select>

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
