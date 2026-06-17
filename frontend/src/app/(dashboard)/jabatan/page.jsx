'use client';

import { useEffect, useState } from 'react';

import api from '@/lib/axios';

import JabatanModal from '@/components/JabatanModal.jsx';

export default function JabatanPage() {
  const [data, setData] = useState([]);

  const [selected, setSelected] = useState(null);

  const [open, setOpen] = useState(false);

  const getData = async () => {
    const res = await api.get('/jabatan');

    setData(res.data.data);
  };

  useEffect(() => {
    getData();
  }, []);

  const handleDelete = async (id) => {
    const ok = confirm('Hapus data?');

    if (!ok) return;

    await api.delete(`/jabatan/${id}`);

    getData();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Jabatan</h1>

        <button
          onClick={() => {
            setSelected(null);

            setOpen(true);
          }}
          className="bg-black text-white px-4 py-2 rounded-lg"
        >
          Tambah Jabatan
        </button>
      </div>

      <div className="bg-white rounded-xl border overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="text-left p-4">Nama Jabatan</th>

              <th className="text-left p-4">Gaji Pokok</th>

              <th className="text-left p-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr key={item.id_jabatan} className="border-t">
                <td className="p-4">{item.nama_jabatan}</td>

                <td className="p-4">
                  Rp {Number(item.gaji_pokok).toLocaleString()}
                </td>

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
                    onClick={() => handleDelete(item.id_jabatan)}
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
        <JabatanModal
          selected={selected}
          onClose={() => {
            setOpen(false);
          }}
          refresh={getData}
        />
      )}
    </div>
  );
}
