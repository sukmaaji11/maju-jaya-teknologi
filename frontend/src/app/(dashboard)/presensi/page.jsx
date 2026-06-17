'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/axios';

import PresensiModal from '@/components/PresensiModal';

export default function PresensiPage() {
  const [data, setData] = useState([]);

  const [selected, setSelected] = useState(null);

  const [open, setOpen] = useState(false);

  const getData = async () => {
    const res = await api.get('/presensi');

    setData(res.data.data);
  };

  useEffect(() => {
    getData();
  }, []);

  const handleDelete = async (id) => {
    const ok = confirm('Hapus data?');

    if (!ok) return;

    await api.delete(`/presensi/${id}`);

    getData();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Presensi</h1>

        <button
          onClick={() => {
            setSelected(null);

            setOpen(true);
          }}
          className="bg-black text-white px-4 py-2 rounded-lg"
        >
          Tambah Presensi
        </button>
      </div>

      <div className="bg-white rounded-xl border overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4 text-left">Pegawai</th>

              <th className="p-4 text-left">Tanggal</th>

              <th className="p-4 text-left">Status</th>

              <th className="p-4 text-left">Jam Masuk</th>

              <th className="p-4 text-left">Jam Keluar</th>

              <th className="p-4 text-left">Telat</th>

              <th className="p-4 text-left">Lembur</th>

              <th className="p-4 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr key={item.id_presensi} className="border-t">
                <td className="p-4">{item.pegawai.nama}</td>

                <td className="p-4">
                  {new Date(item.tanggal).toLocaleDateString()}
                </td>

                <td className="p-4">{item.status_hadir}</td>

                <td className="p-4">{item.jam_masuk || '-'}</td>

                <td className="p-4">{item.jam_keluar || '-'}</td>

                <td className="p-4">
                  {item.terlambat_menit}
                  menit
                </td>

                <td className="p-4">
                  {item.lembur_menit}
                  menit
                </td>

                <td className="p-4 flex gap-2">
                  <button
                    onClick={() => {
                      setSelected(item);

                      setOpen(true);
                    }}
                    className="bg-yellow-100 px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(item.id_presensi)}
                    className="bg-red-100 text-red-500 px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <PresensiModal
          selected={selected}
          refresh={getData}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
}
