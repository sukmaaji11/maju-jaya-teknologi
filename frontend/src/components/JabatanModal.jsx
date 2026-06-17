'use client';

import { useState } from 'react';

import api from '@/lib/axios';

export default function JabatanModal({
  selected,

  onClose,

  refresh,
}) {
  const [nama_jabatan, setNamaJabatan] = useState(selected?.nama_jabatan || '');

  const [gaji_pokok, setGajiPokok] = useState(selected?.gaji_pokok || '');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      nama_jabatan,

      gaji_pokok: Number(gaji_pokok),
    };

    if (selected) {
      await api.put(
        `/jabatan/${selected.id_jabatan}`,

        payload,
      );
    } else {
      await api.post(
        '/jabatan',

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
        className="bg-white w-[400px] rounded-xl p-6 space-y-4"
      >
        <h1 className="text-2xl font-bold">
          {selected ? 'Edit Jabatan' : 'Tambah Jabatan'}
        </h1>

        <input
          className="w-full border rounded-lg p-3"
          placeholder="Nama Jabatan"
          value={nama_jabatan}
          onChange={(e) => setNamaJabatan(e.target.value)}
        />

        <input
          type="number"
          className="w-full border rounded-lg p-3"
          placeholder="Gaji Pokok"
          value={gaji_pokok}
          onChange={(e) => setGajiPokok(e.target.value)}
        />

        <div className="flex justify-end gap-3">
          <button type="button" onClick={onClose} className="px-4 py-2">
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
