@extends('layouts.export')

@section('title', 'Data Gelombang PMB')
@section('content')
    <table>
        <thead>
            <tr>
                <th style="width:55px">#</th>
                <th style="width:105px">Gelombang</th>
                <th>Nama</th>
                <th>Periode</th>
                <th>Ujian</th>
                <th>Bayar</th>
                <th style="width:80px">Status</th>
            </tr>
        </thead>
        <tbody>
            @forelse ($gelombangs as $index => $gelombang)
                @php $non = strtolower($gelombang['Status']) !== 'aktif'; @endphp
                <tr>
                    <td>{{ $gelombang['#'] }}</td>
                    <td>{{ $gelombang->kode }}</td>
                    <td>{{ $gelombang->nama }}</td>
                    <td>{{ $gelombang->tgl_pmb_from }} - {{ $gelombang->tgl_pmb_to }}</td>
                    <td>{{ $gelombang->tgl_krs }}</td>
                    <td>{{ $gelombang->tgl_bimbingan_akademik }}</td>
                    <td>
                        @if ($gelombang->is_active)
                            <span class="print-badge" style="border-color: #10b981; color: #10b981;">Aktif</span>
                        @else
                            <span class="print-badge" style="border-color: #6b7280; color: #6b7280;">Nonaktif</span>
                        @endif
                    </td>
                    {{-- <td><span class="status {{ $non ? 'muted' : '' }}">{{ $gelombang->is_active }}</span></td> --}}
                </tr>
            @endforeach
        </tbody>
    </table>
@endsection
