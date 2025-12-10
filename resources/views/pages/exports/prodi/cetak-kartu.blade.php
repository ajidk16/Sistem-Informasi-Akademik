@extends('layouts.export')

@section('title', 'SIAP-Sistem Informasi Akademik Pranata Indonesia (SIAP)')
@section('content')
    <table>
        <thead>
            <tr>
                <th style="width:55px">#</th>
                <th style="width:105px">NPM</th>
                <th>Nama</th>
                <th>Prodi</th>
                <th>Cetak Kartu</th>
            </tr>
        </thead>
        <tbody>
            @forelse ($cetakKartu as $index => $item)
                <tr>
                    <td>{{ $index + 1 }}</td>
                    <td>{{ $item->nim }}</td>
                    <td>{{ $item->mahasiswa->biodata->nama }}</td>
                    <td>{{ $item->mahasiswa?->prodi?->nama_prodi . ' - ' . $item->mahasiswa?->prodi?->kode_prodi }}</td>
                    <td> {{$item->cetak_kartu}}x</td>
                </tr>
            @endforeach
        </tbody>
    </table>
@endsection
