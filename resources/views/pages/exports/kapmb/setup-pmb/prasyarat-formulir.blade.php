@extends('layouts.export')

@section('title', 'Daftar Presenter')
@section('content')
<table>
    <thead>
        <tr>
            <th style="width:55px">#</th>
            <th style="width:105px">Nama</th>
            <th>Script</th>
            <th>Keterangan</th>
            <th style="width:80px">Status</th>
        </tr>
    </thead>
    <tbody>
        @forelse ($prasyarat as $index => $item)
        @php $non = strtolower($item['Status']) !== 'aktif'; @endphp
        <tr>
            <td style="text-align: center;">{{ $index + 1 }}</td>
            <td>{{ $item->nama }}</td>
            <td>{{ $item->script }}</td>
            <td>{{ $item->keterangan }}</td>
            <td>
                @if ($item->status)
                <span class="print-badge" style="border-color: #10b981; color: #10b981;">Aktif</span>
                @else
                <span class="print-badge" style="border-color: #6b7280; color: #6b7280;">Nonaktif</span>
                @endif
            </td>
        </tr>
        @endforeach
    </tbody>
</table>
@endsection