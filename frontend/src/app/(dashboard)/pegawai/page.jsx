'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/axios';
import PegawaiModal from '@/components/PegawaiModal';

export default function PegawaiPage() {
  const [data, setData] = useState([]);

  const [selected, setSelected] = useState(null);

  const [open, setOpen] = useState(false);

  const getData = async () => {
    const res = await api.get('/pegawai');

    setData(res.data.data);
  };

  useEffect(() => {
    getData();
  }, []);

  const handleDelete = async (id) => {
    const ok = confirm('Hapus pegawai?');

    if (!ok) return;

    await api.delete(`/pegawai/${id}`);

    getData();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Pegawai</h1>

        <button
          onClick={() => {
            setSelected(null);

            setOpen(true);
          }}
          className="bg-black text-white px-4 py-2 rounded-lg"
        >
          Tambah Pegawai
        </button>
      </div>

      <div className="bg-white rounded-xl border overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="text-left p-4">Nama</th>

              <th className="text-left p-4">Email</th>

              <th className="text-left p-4">Role</th>

              <th className="text-left p-4">Gelar</th>

              <th className="text-left p-4">Jabatan</th>

              <th className="text-left p-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr key={item.id_pegawai} className="border-t">
                <td className="p-4">{item.nama}</td>

                <td className="p-4">{item.email}</td>

                <td className="p-4">{item.role}</td>

                <td className="p-4">{item.gelar}</td>

                <td className="p-4">{item.jabatan.nama_jabatan}</td>

                <td className="p-4 flex gap-2">
                  <button
                    onClick={() => {
                      setSelected(item);

                      setOpen(true);
                    }}
                    className="px-3 py-1 rounded bg-yellow-100"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(item.id_pegawai)}
                    className="px-3 py-1 rounded bg-red-100 text-red-500"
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
        <PegawaiModal
          selected={selected}
          refresh={getData}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
}
