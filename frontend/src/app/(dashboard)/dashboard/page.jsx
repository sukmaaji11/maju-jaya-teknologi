'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/axios';
import DashboardCard from '@/components/DashboardCard';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';

export default function DashboardPage() {
  const now = new Date();
  const [bulan, setBulan] = useState(now.getMonth() + 1);
  const [tahun, setTahun] = useState(now.getFullYear());
  const [data, setData] = useState({
    total_pegawai: 0,
    total_lembur_bulan_ini: 0,
    total_potongan_bulan_ini: 0,
    rekap_gaji: [],
  });
  const getDashboard = async () => {
    const res = await api.get(`/dashboard?bulan=${bulan}&tahun=${tahun}`);
    console.log(res.data);
    setData(res.data);
  };

  const exportPDF = () => {
    console.log(data);
    console.log(data?.rekap_gaji);
    if (!data || !data.rekap_gaji) {
      alert('Data belum tersedia');
      return;
    }
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('Laporan Gaji Bulanan', 14, 15);
    doc.setFontSize(11);
    doc.text(`Bulan : ${bulan}`, 14, 25);
    doc.text(`Tahun : ${tahun}`, 14, 32);
    doc.text(`Total Pegawai : ${data.total_pegawai}`, 14, 42);
    doc.text(
      `Total Lembur : Rp ${data.total_lembur_bulan_ini.toLocaleString()}`,
      14,
      49,
    );
    doc.text(
      `Total Potongan : Rp ${data.total_potongan_bulan_ini.toLocaleString()}`,
      14,
      56,
    );

    autoTable(doc, {
      startY: 65,
      head: [
        [
          'Pegawai',
          'Jabatan',
          'Gaji Pokok',
          'Potongan',
          'Lembur',
          'Gaji Bersih',
        ],
      ],

      body: data.rekap_gaji.map((item) => [
        item.pegawai,
        item.jabatan,
        item.gaji_pokok.toLocaleString(),
        item.total_potongan.toLocaleString(),
        item.total_lembur.toLocaleString(),
        item.gaji_bersih.toLocaleString(),
      ]),
    });

    doc.save(`laporan-gaji-${bulan}-${tahun}.pdf`);
  };

  const exportExcel = () => {
    const rows = data.rekap_gaji.map((item) => ({
      Pegawai: item.pegawai,
      Jabatan: item.jabatan,
      'Gaji Pokok': item.gaji_pokok,
      Potongan: item.total_potongan,
      Lembur: item.total_lembur,
      'Gaji Bersih': item.gaji_bersih,
    }));

    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, 'Laporan');

    XLSX.writeFile(workbook, `laporan-gaji-${bulan}-${tahun}.xlsx`);
  };

  useEffect(() => {
    getDashboard();
  }, []);

  if (!data) {
    return <>Loading...</>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>

        <div className="flex gap-3">
          <select
            className="border rounded-lg px-4"
            value={bulan}
            onChange={(e) => setBulan(e.target.value)}
          >
            {Array.from({
              length: 12,
            }).map((_, i) => (
              <option key={i} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>

          <input
            type="number"
            className="border rounded-lg px-4"
            value={tahun}
            onChange={(e) => setTahun(e.target.value)}
          />

          <button
            onClick={getDashboard}
            className="bg-black text-white px-4 rounded-lg"
          >
            Filter
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <DashboardCard title="Total Pegawai" value={data.total_pegawai} />

        <DashboardCard
          title="Total Lembur"
          value={`Rp ${data.total_lembur_bulan_ini.toLocaleString()}`}
        />

        <DashboardCard
          title="Total Potongan"
          value={`Rp ${data.total_potongan_bulan_ini.toLocaleString()}`}
        />
      </div>

      <div className="flex justify-end gap-3 mb-4">
        <button
          onClick={exportPDF}
          className="bg-red-500 text-white px-4 py-2 rounded-lg"
        >
          Export PDF
        </button>

        <button
          onClick={exportExcel}
          className="bg-green-600 text-white px-4 py-2 rounded-lg"
        >
          Export Excel
        </button>
      </div>
      <div className="bg-white rounded-xl border overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4 text-left">Pegawai</th>
              <th className="p-4 text-left">Jabatan</th>
              <th className="p-4 text-left">Gaji Pokok</th>
              <th className="p-4 text-left">Potongan</th>
              <th className="p-4 text-left">Lembur</th>
              <th className="p-4 text-left">Gaji Bersih</th>
            </tr>
          </thead>

          <tbody>
            {data?.rekap_gaji?.length > 0 ? (
              data.rekap_gaji.map((item, index) => (
                <tr key={index} className="border-t">
                  <td className="p-4">{item.pegawai}</td>

                  <td className="p-4">{item.jabatan}</td>

                  <td className="p-4">Rp {item.gaji_pokok.toLocaleString()}</td>

                  <td className="p-4">
                    Rp {item.total_potongan.toLocaleString()}
                  </td>

                  <td className="p-4">
                    Rp {item.total_lembur.toLocaleString()}
                  </td>

                  <td className="p-4 font-bold">
                    Rp {item.gaji_bersih.toLocaleString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="text-center p-8">
                  Tidak ada data
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
