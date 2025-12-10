'use client';

import React from 'react';
import { Head, usePage } from '@inertiajs/react';
import { Table, TableBody, TableCard, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { PageProps } from '@/types';

interface RekapProps extends PageProps {
  mahasiswa: any[];
  filters?: { kampus_id?: string; prodi_id?: string; tahun_akademik_id?: string };
}

const Rekap = () => {
  const { mahasiswa } = usePage<RekapProps>().props;

  return (
    <div className="bg-white p-6 print:p-0">
      <Head title="Rekap Status Semester" />
      <div className="flex items-center justify-between mb-4 print:mb-2">
        <div>
          <h1 className="text-xl font-semibold">Rekap Status Semester</h1>
          <p className="text-sm text-gray-500">Cetak daftar status mahasiswa sesuai filter</p>
        </div>
        <button className="print:hidden px-3 py-2 border rounded" onClick={() => window.print()}>Cetak</button>
      </div>

      <TableCard>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-8">No</TableHead>
              <TableHead>NPM/NIM</TableHead>
              <TableHead>Mahasiswa</TableHead>
              <TableHead>Status Awal</TableHead>
              <TableHead>Status Mhs</TableHead>
              <TableHead>Batas Studi</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Sesi</TableHead>
              <TableHead>SKS</TableHead>
              <TableHead>Total SKS</TableHead>
              <TableHead>IPS</TableHead>
              <TableHead>IPK</TableHead>
              <TableHead>Biaya</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mahasiswa?.map((m: any, idx: number) => (
              <TableRow key={m.id || idx}>
                <TableCell>{idx + 1}</TableCell>
                <TableCell>{m.nim}</TableCell>
                <TableCell className="font-medium">{m?.biodata?.nama}</TableCell>
                <TableCell>{m?.prodi?.nama_prodi || '-'}</TableCell>
                <TableCell>{m?.stt || '-'}</TableCell>
                <TableCell>{m?.batas_studi || '-'}</TableCell>
                <TableCell>{m?.stt || '-'}</TableCell>
                <TableCell>{m?.sesi || '-'}</TableCell>
                <TableCell>{m?.sks || '-'}</TableCell>
                <TableCell>{m?.total_sks || '-'}</TableCell>
                <TableCell>{m?.ips || '-'}</TableCell>
                <TableCell>{m?.ipk || '-'}</TableCell>
                <TableCell>{m?.biaya || '-'}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableCard>

      <style>
        {`@media print {
          .print\\:mb-2 { margin-bottom: 0.5rem; }
          body { background: white; }
        }
        @page { margin: 12mm; }`}
      </style>
    </div>
  );
};

export default Rekap;

Rekap.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
