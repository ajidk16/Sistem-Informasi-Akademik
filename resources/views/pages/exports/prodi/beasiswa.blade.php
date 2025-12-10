@extends('layouts.export')

@section('title', 'Beasiswa Mahasiswa')
@section('content')
    <table>
        <thead>
            <tr>
                <th style="width:55px">#</th>
                <th style="width:105px">Pembiayaan</th>
                <th>NIK</th>
                <th>NIM</th>
                <th>Nama Lengkap</th>
                <th>TTL</th>
                <th>NISN</th>
                <th>NPSN</th>
                <th>Program Studi</th>
            </tr>
        </thead>
        <tbody>
            @forelse ($beasiswa as $index => $item)
                <tr>
                    <td>{{ $index + 1 }}</td>
                    <td>{{ $item->nim }}</td>
                    <td>{{ $item->biodata->nik }}</td>
                    <td>{{ $item->nim }}</td>
                    <td>{{ $item->biodata->nama }}</td>
                    <td>{{ $item->biodata->tempat_lahir }}, {{ $item->biodata->tanggal_lahir }}</td>
                    <td>{{$item->nisn}}</td>
                    <td>{{$item->nisn}}</td>
                    <td>{{$item->prodi->nama_prodi}}</td>

                </tr>
            @endforeach
        </tbody>
    </table>
@endsection
